// Channel 17 (projectPartitions) 独立通道编译器：编译期作用域提升 + 统一字符串池化，关闭态严格 0 B
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { getFileSig, computeHash, sha256Text, serializeJsonForEval } = require('../utils/fs-safe.cjs');
const { PARTITIONS_BINDING, reconcileConfigAliases } = require('../config/schema.cjs');
const { resolveBundleCachePathOption } = require('../compiler/cache-validate.cjs');
const { tokenizeJs } = require('../compiler/js-tokenizer.cjs');
const { mangleSafeLocals } = require('../compiler/js-mangler.cjs');
const { packTextJsExpr } = require('../compiler/js-serializer.cjs');
const { desugarInterpolatedTemplateTokens, foldStaticCssConstTokens } = require('../compiler/part-preprocess.cjs');
const {
  minifySingleSource,
  scanModulePoolCandidates,
  applyModulePoolReplacements,
} = require('../compiler/js-string-pool.cjs');
const { packDeflateBase91Expr } = require('../compiler/pack-deflate-b91.cjs');
const { CHANNEL_MAIN_FRAME_HOST_GUARD } = require('./host-guard.cjs');
const { tagChannelExpressionHash } = require('./channel-spec.cjs');

const PROJECT_PARTITIONS_FILES = Object.freeze([
  'vendor/project-partitions/partitions-ui.js',
  'vendor/project-partitions/partitions-widgets.js',
  'vendor/project-partitions/partitions-host.js',
  'vendor/project-partitions/partitions-client.js',
]);

const BODY_START_MARK = '/* @bundle-body-start */';
const BODY_END_MARK = '/* @bundle-body-end */';

function extractMarkedBundleBody(src) {
  const s = src.indexOf(BODY_START_MARK);
  const e = src.indexOf(BODY_END_MARK);
  if (s < 0 || e <= s) return null;
  return src.slice(s + BODY_START_MARK.length, e).trim();
}

function buildScopeHoistedRuntimeBody(sources) {
  const bodies = sources.map(extractMarkedBundleBody);
  if (bodies.some((b) => !b)) return null;
  return `'use strict';if(!G)return null;${bodies.join(';\n')};return mountProjectPartitions;`;
}

function packHoistedBodyWithPool(source, filename) {
  const tokens = desugarInterpolatedTemplateTokens(mangleSafeLocals(foldStaticCssConstTokens(tokenizeJs(source))));
  const occurrences = scanModulePoolCandidates(tokens, false);
  const selected = [];
  for (const [strVal, list] of occurrences.entries()) {
    const valBytes = Buffer.byteLength(strVal, 'utf8');
    const totalOrig = list.reduce((sum, x) => sum + x.origBytes, 0);
    const hasStrLit = list.some((x) => x.kind === 'str');
    if ((list.length >= 2 && totalOrig > valBytes * 0.25 + 4 + list.length * 2) || (hasStrLit && valBytes >= 10)) {
      selected.push({ strVal, list, totalOrig });
    }
  }
  if (!selected.length) return null;
  selected.sort((a, b) => b.list.length - a.list.length || b.totalOrig - a.totalOrig);
  const packed = applyModulePoolReplacements(tokens, selected, (activeItems, bodyCode) => {
    const varNames = activeItems.map((x) => x.varName);
    const joined = activeItems.map((x) => x.strVal).join('\x7f');
    const lzExpr = packTextJsExpr(joined, 760);
    const b91Expr = packDeflateBase91Expr(joined, { lzThreshold: 760, lzExpr, assumeSharedGlobal: true });
    const useB91 = Buffer.byteLength(b91Expr, 'utf8') + 64 < Buffer.byteLength(lzExpr, 'utf8');
    const poolExpr = useB91 ? b91Expr : lzExpr;
    const guard = useB91 ? 'if(typeof __agB91!=="function")return 0;' : '';
    return `${guard}const[${varNames.join(',')}]=${poolExpr}.split("\\x7f");${bodyCode}`;
  });
  if (!packed) return null;
  new vm.Script(`((G)=>{${packed}})`, { filename });
  return packed;
}

function createProjectPartitionsBuilder({ rootDir, readConfig, readProjectPartitionsData = null, bundleCache }) {
  function shouldEnableProjectPartitions(config = null) {
    const cfg = config && typeof config === 'object' ? reconcileConfigAliases(config) : readConfig();
    return cfg.projectPartitions === 'on' || cfg.projectPartitions === true;
  }

  function readCompiledProjectPartitionsAssets(opts = null) {
    const absPaths = PROJECT_PARTITIONS_FILES.map((rel) => path.join(rootDir, ...rel.split('/')));
    if (absPaths.some((p) => !fs.existsSync(p))) return { sig: '', minRuntime: '', codeHash: '' };
    const sig = absPaths.map((p) => getFileSig(p)).join('|');
    const cachePath = resolveBundleCachePathOption(opts);
    const curMem = bundleCache.getChannelMemCache('projectPartitions');
    if (!cachePath && curMem && curMem.sig === sig && curMem.codeHash) return curMem;
    const fileEntries = PROJECT_PARTITIONS_FILES.map((rel, i) => ({ rel, fullPath: absPaths[i] }));
    return bundleCache.resolveChannelAssetsWithDiskCache({
      channelName: 'projectPartitions',
      sig,
      fileEntries,
      opts,
      compileFn: () => {
        const sources = absPaths.map((p) => fs.readFileSync(p, 'utf8'));
        const hoisted = buildScopeHoistedRuntimeBody(sources);
        const bodyInvoke = hoisted
          ? `const fa=((G)=>{__RAW_BODY__})(W);if(fa===0)return{ok:false,status:'deferred-no-b91'};let md=typeof fa==='function'?fa({root:W,doc:D,config:ec,initialState:bp,hasPersistedState:bpe,persistBinding:pb}):null;`
          : `__RAW_BODY__;const fa=gP(P+'Factory');let md=fa&&typeof fa.mountProjectPartitions==='function'?fa.mountProjectPartitions({root:W,doc:D,config:ec,initialState:bp,hasPersistedState:bpe,persistBinding:pb}):null;`;
        const wTpl = `(() => {try{${CHANNEL_MAIN_FRAME_HOST_GUARD}
const D=document,W=window,T=(f)=>{try{return f();}catch{}},gP=(k)=>W[k]||globalThis[k],P='__agPrismProjectPartitions';
const clr=()=>{T(()=>gP(P)?.destroy?.());T(()=>D.documentElement?.removeAttribute?.('data-ag-prism-project-partitions'));for(const id of['ag-prism-project-partitions-css','ag-prism-part-hide-css'])T(()=>D.getElementById?.(id)?.remove?.());for(const s of['','Factory','Ui','Host']){const k=P+s;T(()=>{delete W[k];});T(()=>{delete globalThis[k];});}};
const bootCfg=__BC__,th=__TH__,bp=__BP__,bpe=__BPE__,pb=__PB__;
const mnt=()=>{if(needDomMarkerOnReady&&!hasDomMarker()&&(isPlainHttpLocalhost||!/\\bantigravity\\b/i.test(String(D.title||''))))return{ok:false,status:'skipped-non-host'};const bx={liveCfg:null};T(()=>{const st=gP('__agPrism')?.getState?.()||gP('__agClaudeStyle')?.getState?.();if(st&&st.cfg&&typeof st.cfg==='object')bx.liveCfg=st.cfg;});if(bx.liveCfg&&bx.liveCfg.projectPartitions!==undefined&&bx.liveCfg.projectPartitions!=='on'&&bx.liveCfg.projectPartitions!=='true'&&bx.liveCfg.projectPartitions!==true){clr();return{ok:true,status:'off',skippedByLiveCfg:true};}const ec=bx.liveCfg||bootCfg,ex=gP(P);if(ex&&ex.__prismCodeHash===th&&ex.getStatus?.()?.status!=='destroyed'){T(()=>ex.sync?.(ec));return{ok:true,reused:true,codeHash:th};}clr();
${bodyInvoke}if(md&&typeof md==='object'){md.__prismCodeHash=th;T(()=>{W[P]=md;});T(()=>{globalThis[P]=md;});}return{ok:true,status:'mounted',codeHash:th};};
if((needDomMarkerOnReady||!D.documentElement)&&typeof D.addEventListener==='function'){D.addEventListener('DOMContentLoaded',()=>T(mnt),{once:true});return{ok:true,status:'deferred',codeHash:th};}return mnt();}catch(err){return __ERR_BND__(err);}})()`;
        const rawBody = hoisted || sources.join(';\n');
        let minBody = '';
        try {
          minBody = packHoistedBodyWithPool(rawBody, 'project-partitions-body.js') || '';
        } catch {}
        if (!minBody) minBody = minifySingleSource(rawBody, { allowMemberProps: false });
        const minWrap = minifySingleSource(wTpl, { allowMemberProps: false })
          .replace(/liveCfg\.projectPartitions!==void 0/g, 'liveCfg.projectPartitions!==undefined')
          .replace(/__ERR_BND__\(([^)]+)\)/, (_, v) => `{ ok: false, status: 'error', channel: 'projectPartitions', error: String(${v} && ${v}.message || ${v}).slice(0, 300), stack: String(${v} && ${v}.stack || '').slice(0, 600) }`);
        const minRuntime = minWrap.replace('__RAW_BODY__', () => minBody);
        return { minRuntime, codeHash: computeHash(minRuntime) };
      },
      toCacheEntry: (assets, sourceHash) => ({
        sourceHash,
        codeHash: assets.codeHash,
        minRuntime: assets.minRuntime,
        payloadSha256: sha256Text(`${assets.codeHash}\0${assets.minRuntime}`),
        updatedAt: Date.now(),
      }),
      fromCacheEntry: (entry) => ({ minRuntime: entry.minRuntime, codeHash: entry.codeHash }),
    });
  }

  function buildProjectPartitionsExpression(config = null, opts = null) {
    let resolvedCfg = config;
    let resolvedOpts = opts;
    if (
      !resolvedOpts &&
      config &&
      typeof config === 'object' &&
      ('cachePath' in config || 'noDiskCache' in config || 'deferCacheWrite' in config) &&
      !('projectPartitions' in config)
    ) {
      resolvedOpts = config;
      resolvedCfg = null;
    }
    const cfg = resolvedCfg && typeof resolvedCfg === 'object' ? reconcileConfigAliases(resolvedCfg) : readConfig();
    if (!shouldEnableProjectPartitions(cfg)) return '';
    const { minRuntime, codeHash } = readCompiledProjectPartitionsAssets(resolvedOpts);
    if (!minRuntime || !codeHash) return '';

    const bootCfgJson = serializeJsonForEval({ projectPartitions: cfg.projectPartitions, language: cfg.language || cfg.lang || 'auto' });
    const hashJson = serializeJsonForEval(codeHash);
    const persisted = typeof readProjectPartitionsData === 'function' ? readProjectPartitionsData() : { exists: false, data: null };
    const bootPartitionsJson = serializeJsonForEval(persisted && persisted.exists ? persisted.data : null);
    const bootPartitionsExists = Boolean(persisted && persisted.exists);
    const persistBindingJson = serializeJsonForEval(PARTITIONS_BINDING);

    return tagChannelExpressionHash(
      minRuntime
        .replace('__BC__', () => bootCfgJson)
        .replace('__TH__', () => hashJson)
        .replace('__BP__', () => bootPartitionsJson)
        .replace('__BPE__', () => (bootPartitionsExists ? 'true' : 'false'))
        .replace('__PB__', () => persistBindingJson),
      codeHash
    );
  }

  return {
    shouldEnableProjectPartitions,
    buildProjectPartitionsExpression,
  };
}

module.exports = {
  createProjectPartitionsBuilder,
};
