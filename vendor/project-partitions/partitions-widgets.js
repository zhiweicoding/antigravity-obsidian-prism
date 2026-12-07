// Obsidian Prism - Project Partitions Popup, Dialog, Color Picker & Project Git Row Widgets
(function (root) {
  'use strict';
  const G = root || (typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null);
  if (!G) return;

  const UI =
    G.__agPrismProjectPartitionsUi ||
    (typeof window !== 'undefined' && window.__agPrismProjectPartitionsUi) ||
    (typeof require === 'function' ? require('./partitions-ui.js') : null);
  if (!UI) return;

  const {
    MAX_VISIBLE_CONVS, safe, ga, sat, rat, rectOf, on, stopProp, stopEv, onClk, ap, replaceKids,
    markOwned, el, makeIcon, makeIconBtn, formatRelativeTime, buildRunningDots,
  } = UI;

  /* @bundle-body-start */
  const PARTITION_COLORS = Object.freeze([
    '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899',
    '#EF4444', '#F59E0B', '#10B981', '#06B6D4',
  ]);

  function positionPopup(win, node, anchorRect, mode = 'below') {
    if (!node || !anchorRect || !win) return;
    const st = node.style;
    st.visibility = 'hidden'; st.left = '0px'; st.top = '0px';
    const r = rectOf(node, { width: 180, height: 140 }), vw = win.innerWidth || 1280, vh = win.innerHeight || 800;
    const max = Math.max, min = Math.min;
    let left, top;
    if (mode === 'beside') {
      left = anchorRect.right + 6;
      if (left + r.width > vw - 8) { const alt = anchorRect.left - r.width - 6; left = alt >= 8 ? alt : max(8, vw - r.width - 8); }
      left = max(8, left);
      top = max(8, min(anchorRect.top - 5, vh - r.height - 8));
    } else {
      left = anchorRect.left + r.width > vw - 8 ? max(8, anchorRect.right - r.width) : max(8, anchorRect.left);
      top = max(8, anchorRect.bottom + 5);
      if (top + r.height > vh - 8) top = max(8, anchorRect.top - r.height - 5);
    }
    st.left = Math.round(left) + 'px'; st.top = Math.round(top) + 'px'; st.visibility = '';
  }

  function buildPopupMenu(doc, className = 'ag-prism-part-popup', items = [], attrs = null, onPointerEnter = null, onPointerLeave = null) {
    const menu = markOwned(el(doc, 'div', className, null, Object.assign({ role: 'menu' }, attrs || {})));
    for (const it of items) {
      if (!it) continue;
      if (it === '-') { ap(menu, el(doc, 'div', 'ag-prism-part-popup-sep', null, { role: 'separator' })); continue; }
      if (it.empty) { ap(menu, el(doc, 'div', 'ag-prism-part-popup-empty', it.empty)); continue; }
      if (it.node) { ap(menu, it.node); continue; }
      const btn = el(doc, 'button', 'ag-prism-part-popup-item' + (it.checked ? ' is-selected' : '') + (it.danger ? ' is-danger' : ''), null, { role: 'menuitem' }, [
        el(doc, 'span', 'ag-prism-part-popup-icon', null, null, [makeIcon(doc, it.icon, it.iconSize || 14)]),
        el(doc, 'span', 'ag-prism-part-popup-label', it.label),
        it.checked ? el(doc, 'span', 'ag-prism-part-popup-check', null, null, [makeIcon(doc, 'check', 14)]) : null,
      ]);
      if (it.disabled) btn.disabled = true;
      on(btn, 'pointerdown', stopProp);
      if (it.onPointerEnter) on(btn, 'pointerenter', it.onPointerEnter);
      onClk(btn, () => it.onClick?.());
      ap(menu, btn);
    }
    if (onPointerEnter) on(menu, 'pointerenter', onPointerEnter);
    if (onPointerLeave) on(menu, 'pointerleave', onPointerLeave);
    on(menu, 'pointerdown', stopProp);
    return menu;
  }

  function openDialog(doc, mode, title, initialValue, message, labels, cancelLabel, confirmLabel, danger, onSubmit, onConfirm, onClose) {
    const cancelBtn = el(doc, 'button', 'ag-prism-part-btn', cancelLabel || labels?.cancel);
    const okBtn = el(doc, 'button', 'ag-prism-part-btn ' + (danger ? 'ag-prism-part-btn-danger' : 'ag-prism-part-btn-primary'), confirmLabel || labels?.confirm);
    let input = null, errEl = null;
    const submit = () => {
      if (mode === 'confirm') { okBtn.disabled = true; onClose(); onConfirm?.(); return; }
      const res = onSubmit ? onSubmit(input.value) : { ok: true };
      if (res && res.ok === false) { errEl.textContent = res.error || ''; safe(() => input.focus()); return; }
      onClose();
    };
    on(cancelBtn, 'click', onClose);
    on(okBtn, 'click', submit);
    const kids = [el(doc, 'div', 'ag-prism-part-dialog-title', title)];
    if (mode === 'confirm') {
      kids.push(el(doc, 'div', 'ag-prism-part-dialog-msg', message));
    } else {
      input = el(doc, 'input', 'ag-prism-part-dialog-input');
      input.type = 'text'; input.placeholder = labels?.inputPlaceholder || ''; input.maxLength = 60; input.value = initialValue || '';
      errEl = el(doc, 'div', 'ag-prism-part-dialog-err');
      on(input, 'keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') { e.preventDefault(); submit(); }
        else if (e.key === 'Escape') { e.preventDefault(); onClose(); }
      });
      on(input, 'input', () => { errEl.textContent = ''; });
      kids.push(input, errEl);
    }
    kids.push(el(doc, 'div', 'ag-prism-part-dialog-actions', null, null, [cancelBtn, okBtn]));
    const overlay = markOwned(el(doc, 'div', 'ag-prism-part-dialog-backdrop', null, { role: 'dialog', 'aria-modal': 'true' }, [
      markOwned(el(doc, 'div', 'ag-prism-part-dialog', null, null, kids)),
    ]));
    on(overlay, 'pointerdown', (e) => { if (e.target === overlay) onClose(); });
    ap(doc.body, overlay);
    setTimeout(() => safe(() => { if (input) { input.focus(); input.select(); } else cancelBtn.focus(); }), 16);
    return overlay;
  }
  const openNameDialog = (doc, title, initialValue, labels, onSubmit, onClose) =>
    openDialog(doc, 'input', title, initialValue, '', labels, '', '', false, onSubmit, null, onClose);
  const openConfirmDialog = (doc, title, message, confirmLabel, cancelLabel, onConfirm, onClose) =>
    openDialog(doc, 'confirm', title, '', message, null, cancelLabel, confirmLabel, true, null, onConfirm, onClose);

  function buildColorPickerRow(doc, currentColor, labels, onSelectColor) {
    let active = String(currentColor || '').toUpperCase();
    const resetBtn = el(doc, 'button', 'ag-pp-color-reset', labels.resetColor, { 'data-has-color': active ? '1' : '0' });
    const inp = el(doc, 'input', 'ag-pp-color-input', null, { type: 'color', 'aria-label': labels.customColor });
    const customWrap = el(doc, 'label', 'ag-pp-swatch ag-pp-swatch-custom', null, { title: labels.customColor, 'data-custom': '1' }, [inp]);
    const btns = PARTITION_COLORS.map((hex) => {
      const sw = el(doc, 'button', 'ag-pp-swatch', null, { 'data-color': hex, 'aria-label': hex, title: hex });
      sw.style.backgroundColor = hex;
      onClk(sw, () => { const next = active === hex ? '' : hex; sync(next); onSelectColor(next); });
      return sw;
    });
    const sync = (next) => {
      active = String(next || '').toUpperCase();
      sat(resetBtn, 'data-has-color', active ? '1' : '0');
      let hitPreset = false;
      for (const b of btns) {
        const hit = ga(b, 'data-color') === active;
        if (hit) hitPreset = true;
        b.classList?.toggle?.('is-active', hit);
      }
      customWrap.classList?.toggle?.('is-active', Boolean(active && !hitPreset));
      inp.value = /^#[0-9A-F]{6}$/.test(active) ? active : PARTITION_COLORS[0];
    };
    onClk(resetBtn, () => { sync(''); onSelectColor(''); });
    on(inp, 'click', stopProp);
    const onPick = () => { const v = String(inp.value || '').trim().toUpperCase(); if (/^#[0-9A-F]{6}$/.test(v)) { sync(v); onSelectColor(v); } };
    on(inp, 'input', onPick);
    on(inp, 'change', onPick);
    sync(active);
    const bar = el(doc, 'div', 'ag-pp-color-bar', null, null, [
      el(doc, 'div', 'ag-pp-color-head', null, null, [el(doc, 'span', 'ag-pp-color-label', labels.partColor), resetBtn]),
      el(doc, 'div', 'ag-pp-swatches', null, null, [...btns, customWrap]),
    ]);
    on(bar, 'pointerdown', stopProp);
    return bar;
  }

  function buildProjectGitRow(doc, gitInfo, labels, onCopyGitUrl) {
    if (!gitInfo || (!gitInfo.displayUrl && !gitInfo.branch)) return null;
    const copyVal = gitInfo.webUrl || gitInfo.remoteUrl || gitInfo.displayUrl || '';
    const urlText = gitInfo.displayUrl ? (gitInfo.repoCount > 1 ? `${gitInfo.displayUrl} (+${gitInfo.repoCount - 1})` : gitInfo.displayUrl) : '';
    const tip = `${gitInfo.remoteUrl || gitInfo.displayUrl || ''}${gitInfo.branch ? ` (${gitInfo.branch})` : ''}${copyVal ? ` - ${labels.copyGitUrl}` : ''}`.trim();
    const row = el(doc, 'button', 'ag-prism-part-proj-git', null, { title: tip, 'aria-label': tip }, [
      el(doc, 'span', 'ag-pp-git-ic', null, null, [makeIcon(doc, 'gitBranch', 11)]),
      gitInfo.branch ? el(doc, 'span', 'ag-pp-git-br', gitInfo.branch) : null,
      urlText ? el(doc, 'span', 'ag-pp-git-url', urlText) : null,
    ]);
    onClk(row, () => { if (copyVal && onCopyGitUrl) onCopyGitUrl(gitInfo); });
    return row;
  }

  function buildProjectBranch(doc, proj, convs, expanded, activeCid, showAll, gitInfo, labels, handlers) {
    const [toggleExpand, projectOptions, newConv, openConv, toggleShowAll, convMenu, dblClickConv, archiveConv, copyGitUrl] = handlers;
    const btn = el(doc, 'button', 'ag-prism-part-proj-btn', null, { 'aria-expanded': expanded ? 'true' : 'false' }, [
      el(doc, 'span', 'ag-prism-part-proj-icon', null, null, [makeIcon(doc, expanded ? 'folderOpen' : 'folder', 15)]),
      el(doc, 'span', 'ag-prism-part-proj-name', proj.name),
    ]);
    onClk(btn, () => toggleExpand(proj.id));
    let projStatus = null;
    if (!expanded && convs.length > 0) {
      const hasRun = convs.some((c) => c.running);
      const hasUnr = !hasRun && convs.some((c) => c.unread);
      if (hasRun || hasUnr) {
        projStatus = el(doc, 'span', 'ag-prism-part-proj-status', null, { 'aria-hidden': 'true' }, [
          hasRun ? buildRunningDots(doc) : el(doc, 'span', 'ag-pp-ud'),
        ]);
      }
    }
    const acts = el(doc, 'div', 'ag-prism-part-proj-actions', null, null, [
      makeIconBtn(doc, 'moreVert', 14, labels.projectOptions, (b) => projectOptions(proj, b)),
      makeIconBtn(doc, 'plus', 14, labels.newConvInProject, () => newConv(proj.id)),
    ]);
    const gitRow = buildProjectGitRow(doc, gitInfo, labels, copyGitUrl);
    const convInner = el(doc, 'div', 'ag-prism-part-grid-inner ag-prism-part-conv-list');
    if (expanded) {
      if (convs.length === 0) {
        ap(convInner, el(doc, 'div', 'ag-prism-part-empty ag-prism-part-empty-conv', labels.emptyConvs));
      } else {
        const limit = showAll ? convs.length : Math.min(convs.length, MAX_VISIBLE_CONVS);
        for (let i = 0; i < limit; i++) {
          const c = convs[i], sel = activeCid && c.cascadeId === activeCid ? 'true' : null;
          const timeStr = !c.running && !c.unread ? formatRelativeTime(c.updatedAt, labels.now) : '';
          const meta = el(doc, 'span', 'ag-prism-part-conv-meta', null, null, c.running
            ? [buildRunningDots(doc)]
            : [
                c.pinned ? el(doc, 'span', 'ag-prism-part-pin', null, null, [makeIcon(doc, 'pin', 11)]) : null,
                c.unread ? el(doc, 'span', 'ag-pp-ud', null, { 'aria-hidden': 'true' }) : null,
                timeStr ? el(doc, 'span', 'ag-prism-part-conv-time', timeStr) : null,
              ]);
          const cBtn = el(doc, 'button', 'ag-prism-part-conv-row agy-sidebar-row', null, { 'data-cascade-id': c.cascadeId, 'data-selected': sel, 'data-ag-cs-row-running': c.running ? '1' : null }, [
            el(doc, 'span', 'ag-prism-part-conv-title truncate', c.title, { title: c.title }),
            meta,
          ]);
          const cWrap = el(doc, 'div', 'ag-pp-cw', null, { 'data-cascade-id': c.cascadeId, 'data-selected': sel, 'data-pinned': c.pinned ? 'true' : 'false', 'data-unread': c.unread ? '1' : null }, [cBtn]);
          const actKids = [];
          if (archiveConv) {
            const archBtn = makeIconBtn(doc, 'archive', 14, labels.archiveConv, () => archiveConv(c), 'ag-prism-part-icon-btn ag-pp-arch');
            on(archBtn, 'dblclick', stopEv);
            actKids.push(archBtn);
          }
          if (convMenu) {
            const moreBtn = makeIconBtn(doc, 'moreVert', 14, labels.convOptions, (b) => convMenu(c, proj, cWrap, null, b), 'ag-prism-part-icon-btn ag-pp-more');
            on(moreBtn, 'dblclick', stopEv);
            on(moreBtn, 'pointerdown', stopProp);
            actKids.push(moreBtn);
          }
          if (actKids.length) ap(cWrap, el(doc, 'div', 'ag-pp-acts', null, null, actKids));
          onClk(cBtn, () => openConv(c.cascadeId));
          if (dblClickConv) on(cBtn, 'dblclick', (e) => { stopEv(e); dblClickConv(c, cWrap); });
          if (convMenu) on(cWrap, 'contextmenu', (e) => { if (ga(cWrap, 'data-editing') === '1') return; stopEv(e); convMenu(c, proj, cWrap, e); });
          ap(convInner, cWrap);
        }
        if (convs.length > MAX_VISIBLE_CONVS) {
          const moreBtn = el(doc, 'button', 'ag-prism-part-more-convs', showAll ? labels.showLess : `${labels.showMore} (${convs.length - MAX_VISIBLE_CONVS})`);
          onClk(moreBtn, () => toggleShowAll(proj.id, showAll));
          ap(convInner, moreBtn);
        }
      }
    }
    return el(doc, 'div', 'ag-prism-part-project', null, { 'data-project-id': proj.id, 'data-expanded': expanded ? '1' : '0' }, [
      el(doc, 'div', 'ag-prism-part-proj-row', null, null, [btn, projStatus, acts]),
      gitRow,
      el(doc, 'div', 'ag-prism-part-grid', null, { 'data-collapsed': expanded ? '0' : '1' }, [convInner]),
    ]);
  }

  function mountInlineRename(doc, conv, wrap, onCommit, onCancel) {
    const titleEl = wrap?.querySelector?.('.ag-prism-part-conv-title');
    if (!doc || !wrap || !titleEl) return false;
    sat(wrap, 'data-editing', '1');
    const inp = el(doc, 'input', 'ag-pp-ci');
    inp.type = 'text'; inp.maxLength = 200; inp.value = conv.title || '';
    const box = el(doc, 'div', 'ag-pp-ce', null, null, [inp]);
    ap(wrap, box);
    let done = false;
    const onBlur = () => finish(true);
    const finish = (commit) => {
      if (done) return;
      done = true; inp.removeEventListener('blur', onBlur);
      const next = String(inp.value || '').trim().slice(0, 200);
      safe(() => box.remove?.());
      rat(wrap, 'data-editing');
      if (commit && next && next !== conv.title) {
        titleEl.textContent = next; sat(titleEl, 'title', next);
        onCommit(next);
      } else {
        onCancel();
      }
    };
    for (const ev of ['click', 'dblclick', 'pointerdown']) on(inp, ev, stopProp);
    on(inp, 'keydown', (e) => {
      stopProp(e);
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') { e.preventDefault(); finish(true); }
      else if (e.key === 'Escape') { e.preventDefault(); finish(false); }
    });
    on(inp, 'blur', onBlur);
    setTimeout(() => { if (!done) safe(() => { inp.focus?.(); inp.select?.(); }); }, 0);
    return true;
  }

  function buildConvMenuItems(conv, proj, labels, mi, onRun, onRename, onArchive, onCopy, onSplit, onDelete, host) {
    const items = [
      mi(conv.pinned ? 'unpin' : 'pin', conv.pinned ? labels.unpinConv : labels.pinConv, onRun(() => host.togglePinConversation(conv.cascadeId, !conv.pinned, conv.conversationGroupId))),
      mi('unread', conv.unread ? labels.markRead : labels.markUnread, onRun(() => host.setConversationUnread(conv.cascadeId, !conv.unread))),
      mi('edit', labels.renameConv, onRename),
      mi('archive', labels.archiveConv, onArchive),
      '-',
      mi('copy', labels.copyTitle, () => onCopy(conv.title || '', labels.copiedTitle)),
      mi('copy', labels.copyId, () => onCopy(conv.cascadeId, labels.copiedId)),
      mi('split', labels.splitRight, () => onSplit('right', proj?.id)),
      mi('splitDown', labels.splitDown, () => onSplit('down', proj?.id)),
    ];
    if (conv.running) items.push(mi('stop', labels.stopConv, onRun(() => host.stopConversation(conv.cascadeId))));
    items.push('-', mi('trash', labels.deleteConv, onDelete, { danger: true }));
    return items;
  }

  function buildToastEl(doc, msg, actionLabel, onAction) {
    const node = markOwned(el(doc, 'div', 'ag-prism-part-toast', null, { role: 'status', 'aria-live': 'polite' }, [
      el(doc, 'span', 'ag-prism-part-toast-msg', msg),
    ]));
    if (actionLabel && typeof onAction === 'function') {
      const b = el(doc, 'button', 'ag-prism-part-toast-act', actionLabel);
      onClk(b, () => { b.disabled = true; onAction(); });
      ap(node, b);
    }
    return node;
  }

  function buildPartitionSection(doc, part, pi, partProjects, convsByProject, gitInfoByProject, isProjExpanded, activeCid, showAllConvsFor, labels, handlers, summarizeConvFlags, onTogglePart, onPartOptions) {
    const collapsed = Boolean(part.collapsed), partColor = part.color || '';
    let partStatus = null;
    if (collapsed) {
      let pRun = 0, pUnr = 0;
      for (const proj of partProjects) {
        const fl = summarizeConvFlags(convsByProject.get(proj.id));
        pRun |= fl.running; pUnr |= fl.unread;
      }
      if (pRun || pUnr) partStatus = pRun ? buildRunningDots(doc) : el(doc, 'span', 'ag-pp-ud', null, { 'aria-hidden': 'true' });
    }
    const toggleBtn = el(doc, 'button', 'ag-prism-part-sec-toggle', null, { 'aria-expanded': collapsed ? 'false' : 'true' }, [
      partColor ? el(doc, 'span', 'ag-prism-part-sec-dot', null, { 'aria-hidden': 'true' }) : null,
      el(doc, 'span', 'ag-prism-part-sec-title', part.name),
      el(doc, 'span', 'ag-prism-part-sec-chev', null, null, [makeIcon(doc, 'chevronRight', 13)]),
      partStatus,
    ]);
    onClk(toggleBtn, () => onTogglePart(part.id));
    const headRow = el(doc, 'div', 'ag-prism-part-sec-head bg-sidebar', null, { 'data-ag-part-header': '1' }, [
      toggleBtn,
      el(doc, 'div', 'ag-prism-part-sec-actions', null, null, [makeIconBtn(doc, 'moreVert', 14, labels.partitionOptions, (b) => onPartOptions(part, pi, b))]),
    ]);
    const bodyInner = el(doc, 'div', 'ag-prism-part-grid-inner');
    if (partProjects.length === 0) ap(bodyInner, el(doc, 'div', 'ag-prism-part-empty', labels.emptyProjects));
    else {
      for (const proj of partProjects) {
        ap(bodyInner, buildProjectBranch(
          doc, proj, convsByProject.get(proj.id) || [], isProjExpanded(proj.id), activeCid,
          showAllConvsFor.has(proj.id), gitInfoByProject[proj.id] || null, labels, handlers
        ));
      }
    }
    const secEl = el(doc, 'div', 'ag-prism-part-section', null, { 'data-part-id': part.id, 'data-collapsed': collapsed ? 'true' : 'false', 'data-has-color': partColor ? '1' : null }, [
      headRow,
      el(doc, 'div', 'ag-prism-part-grid', null, { 'data-collapsed': collapsed ? '1' : '0' }, [bodyInner]),
    ]);
    if (partColor) secEl.style.setProperty?.('--ag-part-color', partColor);
    return secEl;
  }

  function buildArchivedBar(doc, count, isOpen, labels, onOpen) {
    const bar = el(doc, 'button', 'ag-pp-ab', null, { 'data-open': isOpen ? '1' : '0', 'aria-expanded': isOpen ? 'true' : 'false', title: labels.archivedList }, [
      el(doc, 'span', 'ag-pp-ab-ic', null, null, [makeIcon(doc, 'archive', 13)]),
      el(doc, 'span', 'ag-pp-ab-lbl', labels.archivedList),
      el(doc, 'span', 'ag-pp-ab-cnt', String(count)),
      el(doc, 'span', 'ag-prism-part-menu-chev', null, null, [makeIcon(doc, 'chevronRight', 12)]),
    ]);
    on(bar, 'pointerdown', stopProp);
    onClk(bar, () => onOpen(bar));
    return bar;
  }

  function buildArchivedPopover(doc, items, labels, onRestore, onClose) {
    let cur = Array.isArray(items) ? items.slice() : [], query = '', limit = 40;
    const cntEl = el(doc, 'span', 'ag-pp-ab-cnt', String(cur.length));
    const searchInp = el(doc, 'input', 'ag-pp-aps', null, { type: 'text', placeholder: labels.searchArchived, 'aria-label': labels.searchArchived });
    const listEl = el(doc, 'div', 'ag-pp-apl');
    const render = () => {
      cntEl.textContent = String(cur.length);
      const q = query.trim().toLowerCase();
      const filtered = q ? cur.filter((it) => it.title.toLowerCase().includes(q) || (it.projectName || '').toLowerCase().includes(q)) : cur;
      const rows = [];
      if (!filtered.length) {
        rows.push(el(doc, 'div', 'ag-prism-part-popup-empty', labels.emptyArchived));
      } else {
        const cap = Math.min(filtered.length, limit);
        for (let i = 0; i < cap; i++) {
          const it = filtered[i], sub = [it.projectName, formatRelativeTime(it.archivedAt, labels.now)].filter(Boolean).join(' · ');
          const uBtn = el(doc, 'button', 'ag-pp-apu', labels.undo, { 'data-cascade-id': it.cascadeId });
          onClk(uBtn, () => {
            uBtn.disabled = true;
            Promise.resolve(onRestore(it)).then((r) => {
              if (r?.ok !== false) { cur = cur.filter((x) => x.cascadeId !== it.cascadeId); render(); }
              else uBtn.disabled = false;
            });
          });
          rows.push(el(doc, 'div', 'ag-pp-apr', null, { 'data-cascade-id': it.cascadeId }, [
            el(doc, 'div', 'ag-pp-apm', null, null, [
              el(doc, 'div', 'ag-pp-apt', it.title, { title: it.title }),
              sub ? el(doc, 'div', 'ag-pp-apd', sub, { title: sub }) : null,
            ]),
            uBtn,
          ]));
        }
        if (filtered.length > cap) {
          const more = el(doc, 'button', 'ag-prism-part-more-convs', `${labels.showMore} (${filtered.length - cap})`);
          onClk(more, () => { limit += 40; render(); });
          rows.push(more);
        }
      }
      replaceKids(listEl, rows);
    };
    on(searchInp, 'input', () => { query = searchInp.value || ''; limit = 40; render(); });
    on(searchInp, 'keydown', (e) => { stopProp(e); if (e.key === 'Escape') { e.preventDefault(); onClose(); } });
    const pop = markOwned(el(doc, 'div', 'ag-prism-part-popup ag-pp-ap', null, { role: 'dialog', 'aria-label': labels.archivedList }, [
      el(doc, 'div', 'ag-pp-aph', null, null, [
        el(doc, 'span', 'ag-pp-ab-ic', null, null, [makeIcon(doc, 'archive', 14)]),
        el(doc, 'span', 'ag-pp-ab-lbl', labels.archivedList),
        cntEl,
        makeIconBtn(doc, 'close', 13, labels.cancel, onClose),
      ]),
      searchInp,
      listEl,
    ]));
    on(pop, 'pointerdown', stopProp);
    pop.updateItems = (next) => { cur = Array.isArray(next) ? next.slice() : []; render(); };
    render();
    return pop;
  }
  /* @bundle-body-end */

  const widgetsApi = {
    PARTITION_COLORS,
    positionPopup,
    buildPopupMenu,
    openNameDialog,
    openConfirmDialog,
    buildColorPickerRow,
    buildProjectGitRow,
    buildProjectBranch,
    buildPartitionSection,
    buildArchivedBar,
    buildArchivedPopover,
    mountInlineRename,
    buildConvMenuItems,
    buildToastEl,
  };
  Object.assign(UI, widgetsApi);
  if (typeof module === 'object' && module.exports) module.exports = widgetsApi;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : null);
