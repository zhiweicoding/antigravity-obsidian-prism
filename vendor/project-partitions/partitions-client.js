// Obsidian Prism - Project Partitions Channel (vendor/project-partitions/partitions-client.js)
// Opt-in 3-level project partitioning in Antigravity sidebar (Partition -> Project -> Conversations).
(function (root) {
  'use strict';
  const G = root || (typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null);
  if (!G) return;

  const UI =
    G.__agPrismProjectPartitionsUi ||
    (typeof window !== 'undefined' && window.__agPrismProjectPartitionsUi) ||
    (typeof require === 'function' ? require('./partitions-ui.js') : null);
  if (UI && !UI.buildPopupMenu && typeof require === 'function') require('./partitions-widgets.js');
  const HOST =
    G.__agPrismProjectPartitionsHost ||
    (typeof window !== 'undefined' && window.__agPrismProjectPartitionsHost) ||
    (typeof require === 'function' ? require('./partitions-host.js') : null);
  if (!UI || !UI.buildPopupMenu || !HOST) return;

  const {
    STORAGE_KEY, STYLE_ID, HIDE_STYLE_ID, ROOT_ATTR, MAX_VISIBLE_CONVS,
    PARTITIONS_CSS, I18N, safe, fmt, cssEsc, isFn, isObj, isStr,
    qs, ga, sat, rat, byId, docEl, rectOf, on, stopProp, stopEv, onClk, ap, normKey, replaceKids,
    resolveLang, markOwned, el, makeIcon, makeIconBtn, formatRelativeTime,
    positionPopup, buildPopupMenu, openNameDialog, openConfirmDialog, buildColorPickerRow,
    buildPartitionSection, buildArchivedBar, buildArchivedPopover, mountInlineRename, buildConvMenuItems, buildToastEl,
  } = UI;
  const { normalizeUriKey, parseTsMs, normalizePartitionsState, summarizeConvFlags, buildPartitionsRenderSig, createHostBridge } = HOST;

  /* @bundle-body-start */
  const makeId = () => 'part-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  const clrTm = (id) => { if (id) clearTimeout(id); return 0; };

  function createProjectPartitionsController(opts = {}) {
    const win = opts.root || opts.win || G.window || G;
    const doc = opts.doc || win?.document || G.document || null;
    const ls = opts.storage || safe(() => win?.localStorage || G.localStorage) || null;
    let cfgLang = opts.config?.language && opts.config.language !== 'auto' ? opts.config.language : '';
    const getLangFn = isFn(opts.getLang)
      ? opts.getLang
      : () => cfgLang || ga(docEl(doc), 'data-ag-cs-lang') || safe(() => win?.__agPrism?.getState?.()?.cfg?.language) || docEl(doc)?.lang || 'en';

    let enabled = opts.enabled !== false && opts.mode !== 'off' && opts.config?.projectPartitions !== 'off';
    let destroyed = false;
    let state = { version: 1, partitions: [], projectToPartition: Object.create(null), expandedProjects: Object.create(null) };
    const getPartId = (pid) => { const k = normKey(pid); return (k && state.projectToPartition[k]) || ''; };
    const isProjExpanded = (pid) => { const k = normKey(pid); return Boolean(k && state.expandedProjects[k]); };
    const showAllConvsFor = new Set();
    const knownProjectIds = new Set();
    const host = createHostBridge(Object.assign({}, opts, { win, doc, onHostChange: () => scheduleRender() }));
    const {
      readProjects, readConversationsByProject, readArchivedConversations, getActiveCascadeId,
      navigateToConversation, navigateToNewConversation, captureAllNativeProjectCallbacks,
      captureCallbacksFromRow, getNativeProjectCallbacks, archiveConversation, unarchiveConversation,
      renameConversation, deleteConversation, splitConversation, copyText, syncScrollMargin,
    } = host;

    let bodyMo = null, domBusUnsub = null, obsList = null, renderRaf = 0, pollTm = 0, toastEl = null, toastTm = 0, toastOutTm = 0;
    let trig = null, natEl = null, subEl = null, menuEl = null, wrapEl = null, dlgEl = null, archPopEl = null, archBtnEl = null, subTm = 0, editingCid = '';
    let diskTm = 0, diskTries = 0, diskDone = false, lastSig = '', lastHideSig = '', lastGitReqSig = '';
    let gitInfoByProject = Object.create(null);
    const cleanups = [], PB = opts.persistBinding || '__agPrismPartitionsCall';
    const curLang = () => resolveLang(getLangFn()), L = () => I18N[curLang()] || I18N.en;
    const rmNode = (n) => safe(() => n?.remove?.());
    const saveLs = () => ls && safe(() => ls.setItem(STORAGE_KEY, JSON.stringify(state)));

    function ensureStyleSheet() {
      const de = docEl(doc), head = !destroyed && enabled && doc && (doc.head || de);
      if (!head) return;
      if (!byId(doc, STYLE_ID)) { const s = markOwned(el(doc, 'style', null, PARTITIONS_CSS)); s.id = STYLE_ID; ap(head, s); }
      if (ga(de, ROOT_ATTR) !== '1') sat(de, ROOT_ATTR, '1');
    }

    function syncHideStyleSheet() {
      const head = doc && (doc.head || docEl(doc));
      if (!head) return;
      const p2p = state.projectToPartition;
      const ids = enabled ? Object.keys(p2p).filter((k) => Boolean(normKey(k) && p2p[k])).sort() : [];
      const sig = ids.join('\x1f');
      let st = byId(doc, HIDE_STYLE_ID);
      if (sig === lastHideSig && ((ids.length === 0 && !st) || (ids.length > 0 && st?.isConnected))) return;
      lastHideSig = sig;
      if (ids.length === 0) { rmNode(st); return; }
      const sels = [];
      for (const id of ids) { const esc = cssEsc(id); sels.push(`[data-testid="conversation-list-sidebar"] [data-sidebar-section-drop-id="${esc}"]`, `[data-testid="conversation-list-sidebar"] [data-sidebar-section-id="${esc}"]`); }
      const cssText = sels.join(',') + '{height:0!important;min-height:0!important;max-height:0!important;padding:0!important;margin:0!important;border:0!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;visibility:hidden!important;}';
      if (!st) { st = markOwned(el(doc, 'style')); st.id = HIDE_STYLE_ID; ap(head, st); }
      if (st.textContent !== cssText) st.textContent = cssText;
    }

    const loadState = () => normalizePartitionsState(ls ? safe(() => JSON.parse(ls.getItem(STORAGE_KEY) || '')) : null);
    function callPersist(obj) {
      const fn = win?.[PB] || G?.[PB];
      if (!isFn(fn)) return false;
      safe(() => fn(JSON.stringify(obj)));
      return true;
    }
    const persistDisk = () => callPersist({ action: 'save', data: state });

    function requestDiskLoad() {
      if (destroyed) return;
      if (callPersist({ action: 'load' })) { diskTm = clrTm(diskTm); return; }
      if (!diskDone && diskTries < 8) {
        diskTries += 1;
        clrTm(diskTm);
        diskTm = setTimeout(() => { diskTm = 0; if (!destroyed && !diskDone) requestDiskLoad(); }, 450);
        diskTm?.unref?.();
      }
    }

    function applyPersistedState(rawData, exists = true) {
      if (destroyed) return;
      diskDone = true;
      diskTm = clrTm(diskTm);
      if (exists) {
        const next = normalizePartitionsState(rawData), same = JSON.stringify(next) === JSON.stringify(state);
        state = next;
        saveLs();
        if (!same || !qs(doc, '.ag-prism-partitions-root')) scheduleRender(true);
      } else if (state.partitions.length > 0) { persistDisk(); }
    }

    const saveState = () => { saveLs(); persistDisk(); };
    const clrToastTms = () => { toastTm = clrTm(toastTm); toastOutTm = clrTm(toastOutTm); };

    function showToast(msg, o = null) {
      if (destroyed || !doc?.body || !msg) return;
      clrToastTms(); rmNode(toastEl);
      let node = null;
      const dismiss = (imm = false) => {
        clrToastTms();
        if (toastEl !== node) { rmNode(node); return; }
        if (imm) { rmNode(node); toastEl = null; return; }
        node.classList?.add('is-leaving');
        toastOutTm = setTimeout(() => { toastOutTm = 0; if (toastEl === node) { rmNode(node); toastEl = null; } }, 220);
        toastOutTm?.unref?.();
      };
      node = buildToastEl(doc, msg, o?.actionLabel, o?.onAction ? () => { dismiss(true); o.onAction(); } : null);
      ap(doc.body, node); toastEl = node;
      toastTm = setTimeout(() => { toastTm = 0; dismiss(false); }, o?.durationMs || (o?.actionLabel ? 4800 : 2200));
      toastTm?.unref?.();
    }

    function copyProjectName(project) {
      const name = String(project?.name || '').trim();
      if (!name) return;
      const cbs = getNativeProjectCallbacks(project.id);
      if (cbs?.onCopyClick) { safe(() => cbs.onCopyClick()); return; }
      if (copyText(name)) showToast(L().copied);
    }

    const commitState = (imm = true, toast = '') => { saveState(); scheduleRender(imm); if (toast) showToast(toast); };
    function validPartName(raw, skipId) {
      const l = L(), name = String(raw || '').trim().slice(0, 60);
      if (!name) return { err: l.emptyName };
      if (state.partitions.some((p) => p.id !== skipId && p.name.toLowerCase() === name.toLowerCase())) return { err: l.duplicateName };
      return { name };
    }

    function applyGitInfo(rawMap) {
      if (destroyed || !isObj(rawMap) || Array.isArray(rawMap)) return;
      const s = (v) => String(v || '');
      let changed = false;
      for (const k of Object.keys(rawMap)) {
        const pid = normKey(k), v = pid ? rawMap[k] : null;
        if (!pid || !isObj(v)) continue;
        const next = { branch: s(v.branch), remoteUrl: s(v.remoteUrl), webUrl: s(v.webUrl), displayUrl: s(v.displayUrl), repoCount: Number(v.repoCount) > 1 ? Math.floor(Number(v.repoCount)) : 1 };
        const prev = gitInfoByProject[pid];
        if (!prev || prev.branch !== next.branch || prev.remoteUrl !== next.remoteUrl || prev.displayUrl !== next.displayUrl || prev.repoCount !== next.repoCount) {
          gitInfoByProject[pid] = next; changed = true;
        }
      }
      if (changed) scheduleRender(false);
    }

    function requestGitInfoForProjects(projects) {
      if (destroyed || !enabled || !Array.isArray(projects)) return;
      const targets = projects.filter((p) => getPartId(p.id) && p.pathKeys?.length).map((p) => ({ id: p.id, pathKeys: p.pathKeys.slice(0, 5) }));
      if (!targets.length) return;
      const sig = targets.map((t) => `${t.id}:${t.pathKeys.join(',')}`).join('|');
      if (sig !== lastGitReqSig && callPersist({ action: 'gitInfo', projects: targets })) lastGitReqSig = sig;
    }

    const copyGitUrl = (g) => { const u = String(g?.webUrl || g?.remoteUrl || g?.displayUrl || '').trim(); if (u && copyText(u)) showToast(L().copiedGitUrl); };

    function setPartitionColor(partId, rawColor) {
      const part = state.partitions.find((p) => p.id === partId);
      if (!part) return { ok: false, error: 'not-found' };
      const c = isStr(rawColor) ? rawColor.trim() : '';
      if (!c) { delete part.color; commitState(true); return { ok: true, color: '' }; }
      if (!/^#[0-9a-fA-F]{6}$/.test(c)) return { ok: false, error: 'invalid-color' };
      part.color = c.toUpperCase();
      commitState(true);
      return { ok: true, color: part.color };
    }

    function createPartition(rawName, assignPid = null) {
      const v = validPartName(rawName, '');
      if (v.err) return { ok: false, error: v.err };
      const part = { id: makeId(), name: v.name, collapsed: false };
      state.partitions.push(part);
      const ak = normKey(assignPid);
      if (ak) state.projectToPartition[ak] = part.id;
      commitState(true, ak ? fmt(L().movedTo, v.name) : fmt(L().createdToast, v.name));
      return { ok: true, partition: part };
    }

    function renamePartition(partId, rawName) {
      const v = validPartName(rawName, partId);
      if (v.err) return { ok: false, error: v.err };
      const part = state.partitions.find((p) => p.id === partId);
      if (!part) return { ok: false, error: 'not-found' };
      part.name = v.name;
      commitState(true, fmt(L().renamedToast, v.name));
      return { ok: true };
    }

    function deletePartition(partId) {
      const idx = state.partitions.findIndex((p) => p.id === partId);
      if (idx < 0) return;
      state.partitions.splice(idx, 1);
      const p2p = state.projectToPartition;
      for (const pid of Object.keys(p2p)) { if (p2p[pid] === partId) delete p2p[pid]; }
      commitState(true, L().deletedToast);
    }

    function movePartition(partId, delta) {
      const idx = state.partitions.findIndex((p) => p.id === partId), next = idx + delta;
      if (idx < 0 || next < 0 || next >= state.partitions.length) return;
      const [item] = state.partitions.splice(idx, 1);
      state.partitions.splice(next, 0, item);
      commitState(true);
    }

    function assignProjectToPartition(projectId, partId) {
      const pid = normKey(projectId), p2p = state.projectToPartition;
      if (!pid) return;
      if (!partId) {
        if (p2p[pid]) { delete p2p[pid]; commitState(true, L().removedToast); }
        return;
      }
      const part = state.partitions.find((p) => p.id === partId);
      if (!part) return;
      const nh = qs(doc, `[data-sidebar-section-drop-id="${cssEsc(pid)}"] [data-testid="project-header"]`);
      if (ga(nh, 'aria-expanded') === 'true') state.expandedProjects[pid] = true;
      p2p[pid] = partId; part.collapsed = false;
      commitState(true, fmt(L().movedTo, part.name));
    }

    function togglePartitionCollapsed(partId) {
      const part = state.partitions.find((p) => p.id === partId);
      if (part) { part.collapsed = !part.collapsed; commitState(false); }
    }

    function toggleProjectExpanded(projectId, force) {
      const pid = normKey(projectId);
      if (!pid) return;
      const next = typeof force === 'boolean' ? force : !isProjExpanded(pid);
      if (next) state.expandedProjects[pid] = true; else delete state.expandedProjects[pid];
      commitState(false);
    }

    const cancelCloseSub = () => { subTm = clrTm(subTm); };
    function closeSubmenu() {
      cancelCloseSub();
      if (subEl) { rmNode(subEl); subEl = null; }
      rat(qs(natEl, '.ag-prism-part-menu-item[data-highlighted="1"]'), 'data-highlighted');
    }
    const schedCloseSub = () => { cancelCloseSub(); subTm = setTimeout(() => { subTm = 0; closeSubmenu(); }, 170); };
    const closeArchivedPopover = () => {
      if (archBtnEl) { sat(archBtnEl, 'data-open', '0'); sat(archBtnEl, 'aria-expanded', 'false'); archBtnEl = null; }
      if (archPopEl) { rmNode(archPopEl); archPopEl = null; }
    };
    const closeFloatingMenu = () => {
      closeSubmenu();
      closeArchivedPopover();
      if (wrapEl) { rat(wrapEl, 'data-menu-open'); wrapEl = null; }
      if (menuEl) { rmNode(menuEl); menuEl = null; }
    };
    const closeDialog = () => { if (dlgEl) { rmNode(dlgEl); dlgEl = null; } };
    function dismissNativeMenu() {
      closeSubmenu();
      if (!natEl) return;
      const ref = natEl; natEl = null;
      safe(() => {
        const Ev = win?.KeyboardEvent || G.KeyboardEvent;
        if (!Ev) return;
        const ev = new Ev('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true });
        ref.dispatchEvent?.(ev); doc.dispatchEvent?.(ev);
      });
    }
    const closeAllPopups = () => { closeFloatingMenu(); dismissNativeMenu(); };
    const mi = (icon, label, fn, extra) => Object.assign({ icon, label, onClick: () => { closeAllPopups(); fn(); } }, extra);

    function openPartNameDlg(title, initialValue, onSubmit) {
      closeDialog(); closeAllPopups();
      if (doc?.body) dlgEl = openNameDialog(doc, title, initialValue, L(), onSubmit, closeDialog);
    }

    function openPartitionSubmenu(projectId, anchorEl) {
      if (!doc?.body || !anchorEl || !projectId) return;
      cancelCloseSub(); closeSubmenu();
      const l = L(), ar = rectOf(anchorEl, { left: 100, right: 260, top: 100, bottom: 130 }), cur = getPartId(projectId);
      const items = state.partitions.length === 0
        ? [{ empty: l.noPartitions }]
        : state.partitions.map((p) => mi('partition', p.name, () => assignProjectToPartition(projectId, p.id === cur ? null : p.id), { checked: p.id === cur }));
      if (cur) items.push('-', mi('undo', l.removeFromPartition, () => assignProjectToPartition(projectId, null)));
      items.push('-', mi('plus', l.newPartition, () => openPartNameDlg(l.newPartition, '', (val) => createPartition(val, projectId))));
      const sub = buildPopupMenu(doc, 'ag-prism-part-submenu ag-prism-part-popup', items, { 'data-ag-part-submenu': '1' }, cancelCloseSub, schedCloseSub);
      ap(doc.body, sub); subEl = sub;
      sat(anchorEl, 'data-highlighted', '1');
      positionPopup(win, sub, ar, 'beside');
    }

    function createPartitionMenuTriggerRow(projectId, nativeStyle) {
      const cur = getPartId(projectId), cp = cur ? state.partitions.find((p) => p.id === cur) : null;
      const item = markOwned(el(doc, 'button', nativeStyle ? 'ag-prism-part-menu-item agy-overlay-item' : 'ag-prism-part-popup-item ag-prism-part-menu-item', null, { role: 'menuitem', 'aria-haspopup': 'menu' }, [
        el(doc, 'span', 'ag-prism-part-popup-icon', null, null, [makeIcon(doc, 'partition', 15)]),
        el(doc, 'span', 'ag-prism-part-popup-label', L().partition),
        cp ? el(doc, 'span', 'ag-prism-part-menu-badge', cp.name) : null,
        el(doc, 'span', 'ag-prism-part-menu-chev', null, null, [makeIcon(doc, 'chevronRight', 13)]),
      ]));
      const openSub = () => openPartitionSubmenu(projectId, item);
      on(item, 'pointerenter', openSub);
      on(item, 'pointerleave', schedCloseSub);
      on(item, 'pointerdown', stopEv);
      onClk(item, openSub);
      return item;
    }

    function isProjMenuEl(m) {
      if (!m || ga(m, 'data-ag-part-submenu') === '1' || ga(m, 'data-ag-owned') === '1') return false;
      if (trig && Date.now() - trig.ts < 1200 && trig.triggerId) {
        const lid = ga(m, 'aria-labelledby') || ga(qs(m, '[role="menu"]'), 'aria-labelledby') || '';
        if (lid && lid === trig.triggerId) return true;
      }
      return /(?:Copy Project Name|Project Settings|Delete Project|Show in File Explorer|Reveal in Finder|复制项目名称|项目配置|删除项目|在文件资源管理器中显示)/i.test(String(m.textContent || '')) && Boolean(trig && Date.now() - trig.ts < 2000);
    }

    function tryInjectIntoNativeMenu(rootNode) {
      if (!enabled || destroyed || !trig) return false;
      const cands = [];
      if (rootNode?.matches?.('[role="menu"], .agy-overlay')) cands.push(rootNode);
      if (rootNode?.querySelectorAll) cands.push(...rootNode.querySelectorAll('[role="menu"], .agy-overlay'));
      for (const cand of cands) {
        if (!isProjMenuEl(cand)) continue;
        const box = cand.matches?.('[role="menu"]') ? cand : qs(cand, '[role="menu"]') || cand;
        const pid = trig.projectId;
        if (!box || !pid || qs(box, '.ag-prism-part-menu-item')) continue;
        const sep = markOwned(el(doc, 'div', 'ag-prism-part-menu-sep', null, { role: 'separator' }));
        const row = createPartitionMenuTriggerRow(pid, true);
        const items = Array.from(box.children || []).filter((ch) => ga(ch, 'role') === 'menuitem' || ch.matches?.('.agy-overlay-item, button'));
        const del = items.find((n) => /(?:Delete Project|Remove Project|删除项目|刪除專案)/i.test(n.textContent || ''));
        if (del && del.parentElement === box) { box.insertBefore(row, del); box.insertBefore(sep, del); }
        else ap(box, sep, row);
        for (const sib of items) { if (!sib._agPartHoverBound) { sib._agPartHoverBound = true; on(sib, 'pointerenter', closeSubmenu); } }
        natEl = cand;
        return true;
      }
      return false;
    }

    function openFloatingPopup(anchorBtn, className, items) {
      if (!doc?.body || !anchorBtn) return;
      closeAllPopups();
      const ar = rectOf(anchorBtn, { left: 100, right: 120, top: 100, bottom: 120 });
      const menu = buildPopupMenu(doc, className, items);
      ap(doc.body, menu); menuEl = menu;
      positionPopup(win, menu, ar, 'below');
    }

    function openProjectOptionsMenu(project, anchorBtn) {
      if (!project) return;
      const l = L(), cbs = getNativeProjectCallbacks(project.id), po = { iconSize: 15, onPointerEnter: closeSubmenu }, gitInfo = gitInfoByProject[project.id] || null;
      const items = [mi('copy', l.copyProjectName, () => copyProjectName(project), po)];
      if (gitInfo && (gitInfo.webUrl || gitInfo.remoteUrl)) items.push(mi('gitBranch', l.copyGitUrl, () => copyGitUrl(gitInfo), po));
      if (cbs?.onSettingsClick) items.push(mi('settings', l.projectSettings, () => safe(() => cbs.onSettingsClick()), po));
      if (cbs?.onRevealClick) items.push(mi('external', l.revealInExplorer, () => safe(() => cbs.onRevealClick()), po));
      items.push('-', { node: createPartitionMenuTriggerRow(project.id, false) });
      if (cbs?.onDeleteClick) items.push('-', mi('trash', l.deleteProject, () => safe(() => cbs.onDeleteClick()), Object.assign({ danger: true }, po)));
      openFloatingPopup(anchorBtn, 'ag-prism-part-popup ag-prism-part-project-menu', items);
    }

    function openPartitionOptionsMenu(partition, partIndex, anchorBtn) {
      if (!partition) return;
      const l = L();
      const colorBar = buildColorPickerRow(doc, partition.color || '', l, (hex) => setPartitionColor(partition.id, hex));
      openFloatingPopup(anchorBtn, 'ag-prism-part-popup', [
        mi('edit', l.renamePartition, () => openPartNameDlg(l.renamePartition, partition.name, (val) => renamePartition(partition.id, val))),
        mi('arrowUp', l.moveUp, () => movePartition(partition.id, -1), { disabled: partIndex <= 0 }),
        mi('arrowDown', l.moveDown, () => movePartition(partition.id, 1), { disabled: partIndex >= state.partitions.length - 1 }),
        '-', { node: colorBar }, '-',
        mi('plus', l.newPartition, () => openPartNameDlg(l.newPartition, '', (val) => createPartition(val))),
        '-',
        mi('trash', l.deletePartition, () => deletePartition(partition.id), { danger: true }),
      ]);
    }

    function ensureProjectsHeaderAddBtn(listEl) {
      const sh = qs(listEl, '[data-testid="section-header"][data-title="Projects"]');
      const addBtn = qs(sh, '[data-testid="sidebar-add-project-button"]'), bar = addBtn?.parentElement;
      if (!bar) return;
      let btn = qs(bar, '.ag-prism-part-add-btn'), aBtn = qs(bar, '.ag-prism-part-arch-btn');
      if (!enabled) { rmNode(btn); rmNode(aBtn); return; }
      const l = L(), lbl = l.newPartition, aLbl = l.archivedList;
      if (!aBtn) {
        aBtn = markOwned(makeIconBtn(doc, 'archive', 14, aLbl, (b) => openArchivedPopover(b), 'ag-prism-part-arch-btn agy-button agy-button-icon-sm'));
        on(aBtn, 'pointerdown', stopProp);
        bar.insertBefore(aBtn, btn || addBtn);
      } else if (aBtn.title !== aLbl) { sat(aBtn, 'aria-label', aLbl); aBtn.title = aLbl; }
      if (!btn) {
        btn = markOwned(makeIconBtn(doc, 'partitionAdd', 15, lbl, () => openPartNameDlg(l.newPartition, '', (val) => createPartition(val)), 'ag-prism-part-add-btn agy-button agy-button-icon-sm'));
        bar.insertBefore(btn, addBtn);
      } else if (btn.title !== lbl) { sat(btn, 'aria-label', lbl); btn.title = lbl; }
    }

    const runConvAction = (promise, onOk) => Promise.resolve(promise).then((r) => {
      if (destroyed) return;
      if (r?.ok) { onOk?.(r); scheduleRender(false); }
      else showToast(L().actionFailed);
    });

    function startInlineRename(conv, wrap) {
      if (!doc || !wrap || ga(wrap, 'data-editing') === '1') return;
      editingCid = conv.cascadeId;
      const started = mountInlineRename(doc, conv, wrap, (next) => { editingCid = ''; runConvAction(renameConversation(conv.cascadeId, next)); }, () => { editingCid = ''; scheduleRender(false); });
      if (!started) editingCid = '';
    }

    function handleConvArchive(conv) {
      const l = L(), title = conv.title || l.untitled;
      return runConvAction(archiveConversation(conv.cascadeId), (r) => {
        if (!r.silent) showToast(fmt(l.archivedToast, title), { actionLabel: l.undo, onAction: () => runConvAction(unarchiveConversation(conv.cascadeId)) });
      });
    }

    const getArchivedConversations = () => readArchivedConversations(readProjects().projects, L().untitled).items;

    function openArchivedPopover(anchorBtn) {
      if (!doc?.body || !anchorBtn) return;
      if (archPopEl && archBtnEl === anchorBtn) { closeArchivedPopover(); return; }
      closeAllPopups();
      const l = L();
      const pop = buildArchivedPopover(doc, getArchivedConversations(), l, (it) => unarchiveConversation(it.cascadeId).then((r) => {
        if (!destroyed && r?.ok) { showToast(fmt(l.restoredToast, it.title || l.untitled)); scheduleRender(false); }
        else if (!destroyed) showToast(l.actionFailed);
        return r;
      }), closeArchivedPopover);
      ap(doc.body, pop);
      archPopEl = pop; archBtnEl = anchorBtn;
      sat(anchorBtn, 'data-open', '1');
      sat(anchorBtn, 'aria-expanded', 'true');
      positionPopup(win, pop, rectOf(anchorBtn, { left: 16, right: 320, top: 80, bottom: 108 }), 'beside');
    }

    function openConvDeleteConfirm(conv) {
      closeDialog(); closeAllPopups();
      if (!doc?.body) return;
      const l = L();
      dlgEl = openConfirmDialog(doc, l.delConvTitle, fmt(l.delConvMsg, conv.title || l.untitled), l.deleteConv, l.cancel, () => runConvAction(deleteConversation(conv.cascadeId)), closeDialog);
    }

    function openConvContextMenu(conv, proj, wrap, ev, anchorBtn = null) {
      if (!doc?.body || !conv) return;
      if (anchorBtn && menuEl && wrapEl === wrap) { closeFloatingMenu(); return; }
      closeAllPopups();
      const l = L();
      const items = buildConvMenuItems(
        conv, proj, l, mi, (fn) => () => runConvAction(fn()), () => startInlineRename(conv, wrap), () => handleConvArchive(conv),
        (t, msg) => { if (copyText(t)) showToast(msg); },
        (m, pid) => { const r = splitConversation(conv.cascadeId, m, pid); if (!r?.ok && r?.unsupported) showToast(l.splitErr); },
        () => openConvDeleteConfirm(conv), host
      );
      const menu = buildPopupMenu(doc, 'ag-prism-part-popup ag-pp-cm', items);
      ap(doc.body, menu);
      menuEl = menu; wrapEl = wrap;
      sat(wrap, 'data-menu-open', '1');
      const rect = anchorBtn
        ? rectOf(anchorBtn, { left: 120, right: 260, top: 120, bottom: 148 })
        : (ev?.clientX || ev?.clientY)
          ? { left: ev.clientX, right: ev.clientX, top: ev.clientY, bottom: ev.clientY }
          : rectOf(wrap, { left: 120, right: 260, top: 120, bottom: 148 });
      positionPopup(win, menu, rect, 'below');
    }

    function renderPartitions() {
      if (destroyed || !doc || editingCid) return;
      ensureStyleSheet();
      const listEl = qs(doc, '[data-testid="conversation-list-sidebar"]');
      if (!listEl) { lastSig = ''; syncScrollMargin(null, null); syncHideStyleSheet(); return; }
      const listChanged = obsList !== listEl; obsList = listEl;
      ensureProjectsHeaderAddBtn(listEl);

      const existingRoot = qs(listEl, '.ag-prism-partitions-root');
      if (!enabled || state.partitions.length === 0) {
        lastSig = ''; rmNode(existingRoot); syncScrollMargin(null, null); syncHideStyleSheet(); return;
      }

      const { projects } = readProjects(), prevKnown = knownProjectIds.size;
      for (const p of projects) knownProjectIds.add(p.id);
      if (listChanged || knownProjectIds.size > prevKnown) captureAllNativeProjectCallbacks();

      const lang = curLang(), labels = L(), convsByProject = readConversationsByProject(projects, labels.untitled), activeCid = getActiveCascadeId();
      const archived = readArchivedConversations(projects, labels.untitled);
      if (archPopEl) archPopEl.updateItems?.(archived.items);
      requestGitInfoForProjects(projects);
      const projectsByPart = new Map(state.partitions.map((p) => [p.id, []]));
      for (const p of projects) { const partId = getPartId(p.id); if (partId && projectsByPart.has(partId)) projectsByPart.get(partId).push(p); }

      const renderSig = buildPartitionsRenderSig(enabled, lang, labels.now, state, activeCid, projects, projectsByPart, convsByProject, gitInfoByProject, archived.total, showAllConvsFor, MAX_VISIBLE_CONVS, formatRelativeTime);
      if (existingRoot && existingRoot.isConnected && renderSig === lastSig) { syncScrollMargin(listEl, existingRoot); syncHideStyleSheet(); return; }

      const openConv = (cid) => { navigateToConversation(cid); setTimeout(() => scheduleRender(false), 60); };
      const toggleAll = (pid, cur) => { if (cur) showAllConvsFor.delete(pid); else showAllConvsFor.add(pid); scheduleRender(false); };
      const branchHandlers = [
        toggleProjectExpanded, openProjectOptionsMenu, navigateToNewConversation,
        openConv, toggleAll, openConvContextMenu, startInlineRename, handleConvArchive, copyGitUrl,
      ];
      const rootEl = existingRoot || markOwned(el(doc, 'div', 'ag-prism-partitions-root', null, { 'data-ag-prism-partitions': '1' }));
      const items = state.partitions.map((part, pi) => buildPartitionSection(
        doc, part, pi, projectsByPart.get(part.id) || [], convsByProject, gitInfoByProject, isProjExpanded,
        activeCid, showAllConvsFor, labels, branchHandlers, summarizeConvFlags, togglePartitionCollapsed, openPartitionOptionsMenu
      ));
      if (archived.total > 0) items.unshift(buildArchivedBar(doc, archived.total, Boolean(archPopEl), labels, openArchivedPopover));

      replaceKids(rootEl, items);
      if (!existingRoot) {
        if (listEl.firstChild && isFn(listEl.insertBefore)) listEl.insertBefore(rootEl, listEl.firstChild);
        else ap(listEl, rootEl);
      }
      lastSig = renderSig; syncScrollMargin(listEl, rootEl); syncHideStyleSheet();
    }

    function cancelPendingRaf() {
      if (!renderRaf) return;
      const id = renderRaf; renderRaf = 0;
      safe(() => (isFn(win?.cancelAnimationFrame) ? win.cancelAnimationFrame(id) : cancelAnimationFrame(id)));
    }

    function scheduleRender(immediate = false) {
      if (destroyed) return;
      if (immediate) { cancelPendingRaf(); safe(renderPartitions); return; }
      if (renderRaf) return;
      let ran = 0;
      const raf = win?.requestAnimationFrame || ((fn) => setTimeout(fn, 16));
      renderRaf = raf(() => { ran = 1; renderRaf = 0; if (!destroyed) safe(renderPartitions); });
      if (ran) renderRaf = 0;
    }

    function recordProjectTriggerFromEvent(target) {
      const btn = target?.closest?.('button[aria-haspopup="menu"]'), dropRow = btn?.closest?.('[data-sidebar-section-drop-id]');
      const projectId = ga(dropRow, 'data-sidebar-section-drop-id') || '';
      if (!projectId || projectId === 'main-section-header' || projectId === 'standalone') return;
      const ph = qs(dropRow, '[data-testid="project-header"]');
      if (!ph) return;
      captureCallbacksFromRow(projectId, dropRow);
      trig = { projectId, projectName: ga(ph, 'data-project-label') || ph.textContent?.trim() || '', triggerId: btn.id || '', ts: Date.now() };
    }

    const isWantMenu = () => Boolean(trig && Date.now() - trig.ts < 2000);
    function scanAddedNodes(added, wantMenu, inject) {
      let needSidebar = false;
      for (let i = 0; i < (added?.length || 0); i++) {
        const n = added[i];
        if (!n || n.nodeType !== 1 || ga(n, 'data-ag-owned') === '1') continue;
        if (wantMenu && (n.matches?.('[role="menu"], .agy-overlay') || qs(n, '[role="menu"], .agy-overlay'))) {
          if (!inject) return true;
          tryInjectIntoNativeMenu(n);
        }
        if (n.matches?.('[data-testid="conversation-list-sidebar"]') || qs(n, '[data-testid="conversation-list-sidebar"]')) {
          if (!inject) return true;
          needSidebar = true;
        }
      }
      return needSidebar;
    }

    function handleDomMutations(mutations) {
      if (destroyed || !enabled) return;
      if (natEl && natEl.isConnected === false) { natEl = null; closeSubmenu(); }
      let needSidebarCheck = false;
      const wantMenu = isWantMenu();
      for (const m of mutations || []) { if (m?.type === 'childList' && scanAddedNodes(m.addedNodes, wantMenu, true)) needSidebarCheck = true; }
      if (needSidebarCheck) scheduleRender(false);
    }

    const isPartitionPollPaused = () =>
      Boolean(destroyed || !enabled || doc?.hidden || ga(docEl(doc), 'data-ag-cs-win-blur') === '1');
    const clearPollInterval = (id) => {
      if (isFn(win?.clearInterval)) win.clearInterval(id);
      else clearInterval(id);
    };
    function stopPoll() {
      if (pollTm) { clearPollInterval(pollTm); pollTm = 0; }
    }
    function runPartitionPollTick() {
      if (isPartitionPollPaused()) { stopPoll(); return; }
      if (obsList?.isConnected && (state.partitions.length === 0 || qs(obsList, '.ag-prism-partitions-root'))) return;
      const listEl = qs(doc, '[data-testid="conversation-list-sidebar"]');
      if (listEl && (obsList !== listEl || (state.partitions.length > 0 && !qs(listEl, '.ag-prism-partitions-root')))) scheduleRender(false);
    }
    function startPoll() {
      if (isPartitionPollPaused()) { stopPoll(); return; }
      if (pollTm) return;
      pollTm = isFn(win?.setInterval) ? win.setInterval(runPartitionPollTick, 1500) : setInterval(runPartitionPollTick, 1500);
      pollTm?.unref?.();
    }

    function init() {
      if (!doc || !win) return;
      if (opts.hasPersistedState && isObj(opts.initialState)) {
        state = normalizePartitionsState(opts.initialState);
        saveLs();
      } else { state = loadState(); }
      if (!enabled) return;

      const onPointerDown = (e) => {
        if (destroyed || !enabled) return;
        const target = e.target;
        recordProjectTriggerFromEvent(target);
        if (menuEl && !menuEl.contains?.(target) && (!subEl || !subEl.contains?.(target))) closeFloatingMenu();
        if (archPopEl && !archPopEl.contains?.(target) && (!archBtnEl || !archBtnEl.contains?.(target))) closeArchivedPopover();
        if (subEl && !subEl.contains?.(target) && !target?.closest?.('.ag-prism-part-menu-item')) closeSubmenu();
      };
      const onKeyDown = (e) => {
        if (destroyed || e.key !== 'Escape') return;
        if (dlgEl) closeDialog(); else if (subEl) closeSubmenu(); else if (archPopEl) closeArchivedPopover(); else if (menuEl) closeFloatingMenu();
      };
      const onStorage = (e) => { if (!destroyed && e && e.key === STORAGE_KEY) { state = loadState(); scheduleRender(true); } };
      const onPopState = () => { if (!destroyed && enabled) scheduleRender(false); };
      const onVisOrFocus = (ev) => {
        if (isPartitionPollPaused() || ev?.type === 'blur') { stopPoll(); return; }
        if (!pollTm) { startPoll(); runPartitionPollTick(); }
      };

      for (const [t, ev, fn, cap] of [
        [doc, 'pointerdown', onPointerDown, true],
        [doc, 'keydown', onKeyDown, true],
        [doc, 'visibilitychange', onVisOrFocus],
        [win, 'storage', onStorage],
        [win, 'popstate', onPopState],
        [win, 'focus', onVisOrFocus],
        [win, 'blur', onVisOrFocus],
      ]) {
        on(t, ev, fn, cap);
        cleanups.push(() => t.removeEventListener?.(ev, fn, cap));
      }

      const domBus = win?.__agPrismDomBus || G.__agPrismDomBus || win?.__agDomBus || G.__agDomBus;
      if (domBus && isFn(domBus.subscribe)) {
        domBusUnsub = domBus.subscribe('project-partitions', handleDomMutations, {
          doc, win, priority: 'normal', observeOptions: { childList: true, subtree: true },
          filter: (m) => !destroyed && enabled && m?.type === 'childList' && ((natEl && natEl.isConnected === false) || scanAddedNodes(m.addedNodes, isWantMenu(), false)),
        });
      } else {
        const MO = win.MutationObserver || G.MutationObserver;
        if (isFn(MO) && doc.body) { bodyMo = new MO(handleDomMutations); bodyMo.observe(doc.body, { childList: true, subtree: true }); }
      }

      startPoll();

      scheduleRender(true);
      requestDiskLoad();
    }

    function sync(nextCfg) {
      if (destroyed) return;
      const cfgObj = isObj(nextCfg) ? nextCfg : {};
      if (isStr(cfgObj.language)) cfgLang = cfgObj.language !== 'auto' ? cfgObj.language : '';
      enabled = cfgObj.projectPartitions === 'on' || cfgObj.projectPartitions === true;
      if (!enabled) { destroy(); return; }
      startPoll();
      scheduleRender(true);
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true; enabled = false; editingCid = ''; lastSig = ''; lastHideSig = '';
      knownProjectIds.clear(); cancelPendingRaf();
      stopPoll();
      clrToastTms(); diskTm = clrTm(diskTm);
      cancelCloseSub(); closeAllPopups(); closeDialog();
      rmNode(toastEl);
      if (domBusUnsub) { safe(domBusUnsub); domBusUnsub = null; }
      if (bodyMo) { safe(() => bodyMo.disconnect()); bodyMo = null; }
      syncScrollMargin(null, null);
      host.dispose();
      while (cleanups.length) safe(cleanups.pop());
      safe(() => rat(docEl(doc), ROOT_ATTR));
      rmNode(byId(doc, STYLE_ID));
      rmNode(byId(doc, HIDE_STYLE_ID));
      doc?.querySelectorAll?.('.ag-prism-partitions-root,.ag-prism-part-add-btn,.ag-prism-part-arch-btn,.ag-prism-part-menu-item,.ag-prism-part-menu-sep,.ag-prism-part-popup,.ag-prism-part-dialog-backdrop,.ag-prism-part-toast').forEach((n) => rmNode(n));
    }

    init();

    return {
      sync, destroy, createPartition, renamePartition, setPartitionColor, deletePartition, movePartition, assignProjectToPartition,
      togglePartitionCollapsed, toggleProjectExpanded, tryInjectIntoNativeMenu, recordProjectTriggerFromEvent,
      renderPartitions, applyPersistedState, applyGitInfo, requestDiskLoad, openArchivedPopover, getArchivedConversations,
      getState: () => JSON.parse(JSON.stringify(state)),
      getStatus: () => ({ status: destroyed ? 'destroyed' : enabled ? 'active' : 'off', mode: enabled ? 'on' : 'off', partitionCount: state.partitions.length, assignedCount: Object.keys(state.projectToPartition).length }),
    };
  }

  function mountProjectPartitions(opts = {}) {
    const win = opts.root || G.window || G;
    if (isFn(win.__agPrismProjectPartitions?.destroy)) safe(() => win.__agPrismProjectPartitions.destroy());
    const inst = createProjectPartitionsController(opts);
    win.__agPrismProjectPartitions = inst;
    return inst;
  }
  /* @bundle-body-end */

  const factoryApi = {
    PARTITIONS_CSS, I18N, resolveLang, STORAGE_KEY, STYLE_ID, HIDE_STYLE_ID, ROOT_ATTR,
    normalizeUriKey, parseTsMs, createProjectPartitionsController, mountProjectPartitions,
  };
  G.__agPrismProjectPartitionsFactory = factoryApi;
  if (typeof window !== 'undefined') window.__agPrismProjectPartitionsFactory = factoryApi;
  if (typeof module === 'object' && module.exports) module.exports = factoryApi;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null);
