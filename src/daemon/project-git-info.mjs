// Ch17 项目分区只读 Git 仓库元数据解析器（纯 fs 只读 .git/HEAD 与 .git/config，零子进程、防符号链接/UNC 逃逸、凭据脱敏）
import fs from 'node:fs';
import path from 'node:path';

const MAX_PROJECTS = 100;
const MAX_PATHS_PER_PROJECT = 5;
const MAX_CONFIG_BYTES = 64 * 1024;
const MAX_HEAD_BYTES = 1024;
const CACHE_TTL_MS = 15000;

const gitCache = new Map();

function isBlockedPath(raw) {
  if (typeof raw !== 'string') return true;
  const s = raw.trim();
  if (!s || s.length > 512) return true;
  if (s.startsWith('\\\\') || s.startsWith('//') || /^\\\\[?.]\\/.test(s)) return true;
  if (s.includes('\0')) return true;
  return false;
}

function toFsPath(rawKey) {
  if (isBlockedPath(rawKey)) return '';
  let s = rawKey.trim();
  if (/^file:\/\//i.test(s)) {
    s = s.replace(/^file:\/\//i, '');
    try { s = decodeURIComponent(s); } catch { return ''; }
    if (/^\/[a-zA-Z]:/.test(s)) s = s.slice(1);
  }
  if (!path.isAbsolute(s)) return '';
  return path.resolve(s);
}

function readSmallFileSync(filePath, maxBytes) {
  try {
    const lst = fs.lstatSync(filePath);
    if (!lst.isFile() || lst.isSymbolicLink() || lst.size <= 0 || lst.size > maxBytes) return '';
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return '';
  }
}

function resolveGitDirs(projectDir) {
  const dotGit = path.join(projectDir, '.git');
  let lst;
  try {
    lst = fs.lstatSync(dotGit);
  } catch {
    return null;
  }
  if (lst.isSymbolicLink()) return null;
  if (lst.isDirectory()) {
    return { gitDir: dotGit, commonDir: dotGit };
  }
  if (lst.isFile() && lst.size > 0 && lst.size <= 2048) {
    const raw = readSmallFileSync(dotGit, 2048);
    const m = raw.match(/^\s*gitdir:\s*(.+?)\s*$/m);
    if (!m || !m[1] || isBlockedPath(m[1])) return null;
    const gitDir = path.resolve(projectDir, m[1]);
    try {
      const st = fs.lstatSync(gitDir);
      if (!st.isDirectory() || st.isSymbolicLink()) return null;
    } catch {
      return null;
    }
    let commonDir = gitDir;
    const commonRaw = readSmallFileSync(path.join(gitDir, 'commondir'), 1024).trim();
    if (commonRaw && !isBlockedPath(commonRaw)) {
      const cand = path.resolve(gitDir, commonRaw);
      try {
        const cst = fs.lstatSync(cand);
        if (cst.isDirectory() && !cst.isSymbolicLink()) commonDir = cand;
      } catch {}
    }
    return { gitDir, commonDir };
  }
  return null;
}

export function sanitizeGitRemoteUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return { remoteUrl: '', webUrl: '', displayUrl: '', slug: '' };

  // Strip embedded credentials from http(s)://user:pass@host/... or ssh://user:pass@host/...
  let clean = trimmed;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(clean)) {
    try {
      const u = new URL(clean);
      u.username = '';
      u.password = '';
      clean = u.toString().replace(/\/+$/, '');
    } catch {
      clean = clean.replace(/^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)[^/@\s]+@/, '$1').replace(/\/+$/, '');
    }
  }

  let host = '';
  let repoPath = '';
  let webUrl = '';

  const scpMatch = clean.match(/^(?:[a-zA-Z0-9._-]+@)?([a-zA-Z0-9.-]+):([^/\s][^\s]*)$/);
  if (scpMatch && scpMatch[1].length > 1 && !/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(clean)) {
    host = scpMatch[1];
    repoPath = scpMatch[2].replace(/^\/+|\/+$/g, '').replace(/\.git$/i, '');
    webUrl = `https://${host}/${repoPath}`;
  } else if (/^(https?|ssh|git):\/\//i.test(clean)) {
    try {
      const u = new URL(clean);
      host = /^ssh\.github\.com(?::\d+)?$/i.test(u.host) ? 'github.com' : u.host;
      repoPath = u.pathname.replace(/^\/+|\/+$/g, '').replace(/\.git$/i, '');
      const proto = u.protocol.toLowerCase() === 'http:' ? 'http:' : 'https:';
      webUrl = repoPath ? `${proto}//${host}/${repoPath}` : `${proto}//${host}`;
    } catch {}
  }

  const segs = repoPath ? repoPath.split('/').filter(Boolean) : [];
  const slug = segs.length >= 2 ? `${segs[segs.length - 2]}/${segs[segs.length - 1]}` : (segs[0] || '');
  const displayUrl = host && repoPath
    ? (host.toLowerCase() === 'github.com' ? repoPath : `${host}/${repoPath}`)
    : (repoPath || clean.replace(/\.git$/i, ''));

  return {
    remoteUrl: clean,
    webUrl: webUrl || (/^https?:\/\//i.test(clean) ? clean.replace(/\.git$/i, '') : ''),
    displayUrl: displayUrl.slice(0, 140),
    slug: slug.slice(0, 100),
  };
}

export function parseGitConfigRemote(configText) {
  if (typeof configText !== 'string' || !configText) return '';
  const lines = configText.split(/\r?\n/);
  let currentRemote = '';
  let firstUrl = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#') || line.startsWith(';')) continue;
    if (line.startsWith('[')) {
      const m = line.match(/^\[remote\s+"([^"]+)"\]$/i);
      currentRemote = m ? m[1] : '';
      continue;
    }
    if (!currentRemote) continue;
    const um = line.match(/^url\s*=\s*(.+)$/i);
    if (um && um[1]) {
      const url = um[1].trim();
      if (currentRemote === 'origin') return url;
      if (!firstUrl) firstUrl = url;
    }
  }
  return firstUrl;
}

export function parseGitHeadBranch(headText) {
  const s = String(headText || '').trim();
  if (!s) return '';
  const m = s.match(/^ref:\s*refs\/heads\/(.+)$/);
  if (m && m[1]) return m[1].trim().slice(0, 80);
  if (/^[0-9a-f]{7,40}$/i.test(s)) return s.slice(0, 7);
  return '';
}

export function inspectGitRepoSync(rawPathKey) {
  const fsPath = toFsPath(rawPathKey);
  if (!fsPath) return null;
  const now = Date.now();
  const cached = gitCache.get(fsPath);
  if (cached && now - cached.ts < CACHE_TTL_MS) return cached.info;

  const dirs = resolveGitDirs(fsPath);
  if (!dirs) {
    gitCache.set(fsPath, { ts: now, info: null });
    return null;
  }

  const headRaw = readSmallFileSync(path.join(dirs.gitDir, 'HEAD'), MAX_HEAD_BYTES);
  const cfgRaw = readSmallFileSync(path.join(dirs.commonDir, 'config'), MAX_CONFIG_BYTES);
  const branch = parseGitHeadBranch(headRaw);
  const rawRemote = parseGitConfigRemote(cfgRaw);
  const parsed = sanitizeGitRemoteUrl(rawRemote);

  const info = branch || parsed.remoteUrl
    ? {
        branch,
        remoteUrl: parsed.remoteUrl,
        webUrl: parsed.webUrl,
        displayUrl: parsed.displayUrl,
        slug: parsed.slug,
      }
    : null;
  gitCache.set(fsPath, { ts: now, info });
  if (gitCache.size > 400) {
    const oldestKey = gitCache.keys().next().value;
    if (oldestKey !== undefined) gitCache.delete(oldestKey);
  }
  return info;
}

export function resolveProjectsGitInfo(projectsList) {
  const result = Object.create(null);
  if (!Array.isArray(projectsList)) return result;
  const limit = Math.min(projectsList.length, MAX_PROJECTS);
  for (let i = 0; i < limit; i++) {
    const entry = projectsList[i];
    if (!entry || typeof entry !== 'object') continue;
    const pid = typeof entry.id === 'string' ? entry.id.trim().slice(0, 128) : '';
    if (!pid || pid === '__proto__' || pid === 'constructor' || pid === 'prototype') continue;
    const keys = Array.isArray(entry.pathKeys) ? entry.pathKeys.slice(0, MAX_PATHS_PER_PROJECT) : [];
    const found = [];
    for (let j = 0; j < keys.length; j++) {
      const info = inspectGitRepoSync(keys[j]);
      if (info) found.push(info);
    }
    if (found.length > 0) {
      const primary = found[0];
      result[pid] = found.length > 1
        ? { ...primary, repoCount: found.length }
        : primary;
    }
  }
  return result;
}
