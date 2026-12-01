---
title: 压抑史
date: 2026-11-10
tags: []
categories:
  - 随笔
draft: false
---
# 内嵌小组件 · 四个模板 + 一个彩蛋

看完删掉。以下内容与 `~/.agents/skills/note-diagrams/` 里的文件同一份。

> **格式铁律**：widget 内部**不能有空行**。Markdown 的 HTML 块到空行就结束，
> 空行之后凡是 4 空格缩进的行都会变成"缩进代码块"，JS 会被拆碎 → 博客里点了没反应。

## 一、树 / 思维导图

层级关系用它。点节点折叠；「全部收起」会变成「全部展开」；点「⤢ 放大」后按钮变成「⤡ 缩小」，Esc 退出。
<!-- embed h=360 -->
<div class="nd-widget nd-tree">
  <style>
    .nd-widget { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .nd-widget .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget .nd-close { display: none; }
    .nd-widget.is-expanded .nd-close { display: inline-block; }
    .nd-widget .nd-row { display: flex; align-items: baseline; gap: 8px; padding: 3px 6px; border-radius: 4px; cursor: pointer; }
    .nd-widget .nd-row:hover { background: rgba(255, 255, 255, .05); }
    .nd-widget .nd-dot { flex: 0 0 auto; width: 6px; height: 6px; border-radius: 50%; background: #6a6a6a; transform: translateY(-2px); }
    .nd-widget .nd-node.is-root > .nd-row .nd-dot { background: #e8b34b; }
    .nd-widget .nd-fold { flex: 0 0 auto; width: 12px; color: #6a6a6a; font-size: 11px; text-align: center; }
    .nd-widget .nd-node.is-collapsed > .nd-row .nd-fold::after { content: '＋'; }
    .nd-widget .nd-node:not(.is-collapsed) > .nd-row .nd-fold::after { content: '－'; }
    .nd-widget .nd-node:not(.nd-has-kids) > .nd-row .nd-fold::after { content: ''; }
    .nd-widget .nd-label { color: #e6e6e6; }
    .nd-widget .nd-node.is-root > .nd-row .nd-label { color: #f0c878; }
    .nd-widget .nd-note { color: #8a8a8a; font-size: 11.5px; }
    .nd-widget .nd-kids { margin-left: 10px; padding-left: 14px; border-left: 1px solid #333; }
    .nd-widget .nd-node.is-collapsed > .nd-kids { display: none; }
    .nd-widget.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
    <button class="nd-btn nd-close" data-act="close" type="button">关闭 · Esc</button>
    <button class="nd-btn" data-act="fold" type="button">全部收起</button>
  </div>
  <div class="nd-canvas"></div>
  <script>
  (function () {
    var DATA = {
      label: '双指针',
      note: 'O(n) 区间扫描',
      children: [
        { label: '有序数组', note: '单调性的来源' },
        { label: '左右边界', note: 'left=0 / right=n-1', children: [
          { label: '闭区间 [left, right]' }
        ] },
        { label: '移动条件', note: '和与目标比较后只动一个', children: [
          { label: '大了就右移 left' },
          { label: '小了就左移 right' }
        ] },
        { label: '终止条件', note: 'left < right' }
      ]
    };
    var root = document.querySelector('.nd-widget.nd-tree');
    var canvas = root.querySelector('.nd-canvas');
    var expandBtn = root.querySelector('[data-act="expand"]');
    var foldBtn = root.querySelector('[data-act="fold"]');
    var expanded = false;
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      var px = Math.ceil(document.body.scrollHeight) + 2;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: px }, '*');
    }
    function paintExpand() {
      expandBtn.textContent = expanded ? '⤡ 缩小' : '⤢ 放大';
      root.classList.toggle('is-expanded', expanded && !inFrame());
    }
    function closeSelf() {
      expanded = false;
      paintExpand();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) {
        window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*');
        return;
      }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
    }
    function build(node, isRoot) {
      var el = document.createElement('div');
      el.className = 'nd-node' + (isRoot ? ' is-root' : '');
      var row = document.createElement('div');
      row.className = 'nd-row';
      var dot = document.createElement('span');
      dot.className = 'nd-dot';
      row.appendChild(dot);
      var fold = document.createElement('span');
      fold.className = 'nd-fold';
      row.appendChild(fold);
      var label = document.createElement('span');
      label.className = 'nd-label';
      label.textContent = node.label;
      row.appendChild(label);
      if (node.note) {
        var note = document.createElement('span');
        note.className = 'nd-note';
        note.textContent = node.note;
        row.appendChild(note);
      }
      el.appendChild(row);
      var kids = node.children || [];
      if (kids.length) {
        el.classList.add('nd-has-kids');
        var box = document.createElement('div');
        box.className = 'nd-kids';
        kids.forEach(function (child) { box.appendChild(build(child, false)); });
        el.appendChild(box);
        row.addEventListener('click', function () {
          el.classList.toggle('is-collapsed');
          report();
        });
      }
      return el;
    }
    expandBtn.addEventListener('click', toggleExpand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    foldBtn.addEventListener('click', function () {
      var foldAll = canvas.getAttribute('data-folded') !== '1';
      canvas.setAttribute('data-folded', foldAll ? '1' : '0');
      foldBtn.textContent = foldAll ? '全部展开' : '全部收起';
      var nodes = canvas.querySelectorAll('.nd-node.nd-has-kids');
      for (var i = 0; i < nodes.length; i += 1) {
        if (foldAll && i === 0) continue;
        nodes[i].classList.toggle('is-collapsed', foldAll);
      }
      report();
    });
    window.addEventListener('message', function (event) {
      var data = event.data;
      if (!data || data.source !== 'dsh-embed' || data.type !== 'expanded') return;
      expanded = data.value === true;
      paintExpand();
    });
    canvas.appendChild(build(DATA, true));
    report();
  })();
  </script>
</div>
## 二、流程 / 决策

按依赖自动分层，虚线是判断节点。容器变窄时节点会跟着缩窄，不会横向溢出。
<!-- embed h=400 -->
<div class="nd-widget nd-flow">
  <style>
    .nd-widget { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .nd-widget .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget .nd-close { display: none; }
    .nd-widget.is-expanded .nd-close { display: inline-block; }
    .nd-widget .nd-stage { position: relative; width: 100%; }
    .nd-widget .nd-edges { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .nd-widget .nd-edges path { fill: none; stroke: #4a4a4a; stroke-width: 1.2; }
    .nd-widget .nd-edges text { fill: #8a8a8a; font-size: 10.5px; font-family: inherit; }
    .nd-widget .nd-nodes { position: relative; }
    .nd-widget .nd-node { position: absolute; box-sizing: border-box; padding: 6px 9px; border: 1px solid #3a3a3a; border-radius: 5px; background: #191919; color: #e6e6e6; text-align: center; transition: border-color .15s, background .15s; }
    .nd-widget .nd-node:hover { border-color: #6a6a6a; }
    .nd-widget .nd-node[data-kind="decide"] { border-style: dashed; border-color: #7a6226; background: #1f1b12; color: #f0c878; }
    .nd-widget .nd-node[data-kind="start"] { border-color: #3f5d3f; background: #16201a; }
    .nd-widget .nd-node[data-kind="end"] { border-color: #5d3f3f; background: #201616; }
    .nd-widget .nd-node[data-kind="accent"] { border-color: #7a6226; background: #241f14; color: #f0c878; }
    .nd-widget .nd-node b { display: block; font-weight: 400; }
    .nd-widget .nd-node i { display: block; margin-top: 2px; font-style: normal; font-size: 11px; color: #8a8a8a; }
    .nd-widget .nd-legend { margin-top: 8px; font-size: 11px; color: #8a8a8a; }
    .nd-widget.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
    <button class="nd-btn nd-close" data-act="close" type="button">关闭 · Esc</button>
  </div>
  <div class="nd-stage">
    <svg class="nd-edges" xmlns="http://www.w3.org/2000/svg"></svg>
    <div class="nd-nodes"></div>
  </div>
  <div class="nd-legend">虚线 = 判断节点，绿色 = 入口，红色 = 出口。</div>
  <script>
  (function () {
    var NODES = [
      { id: 'a', label: '打开笔记', kind: 'start' },
      { id: 'b', label: '切分文档', note: 'markdown / HTML 段' },
      { id: 'c', label: '有 embed 标记？', kind: 'decide' },
      { id: 'd', label: 'HTML 段进 iframe', kind: 'accent' },
      { id: 'e', label: '交回内置预览' },
      { id: 'f', label: '渲染完成', kind: 'end' }
    ];
    var EDGES = [
      { from: 'a', to: 'b' },
      { from: 'b', to: 'c' },
      { from: 'c', to: 'd', label: '是' },
      { from: 'c', to: 'e', label: '否' },
      { from: 'd', to: 'f' },
      { from: 'e', to: 'f' }
    ];
    var root = document.querySelector('.nd-widget.nd-flow');
    var stage = root.querySelector('.nd-stage');
    var box = root.querySelector('.nd-nodes');
    var svg = root.querySelector('.nd-edges');
    var expandBtn = root.querySelector('[data-act="expand"]');
    var expanded = false;
    var nodes = {};
    var layers = [];
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: Math.ceil(document.body.scrollHeight) + 2 }, '*');
    }
    function paintExpand() {
      expandBtn.textContent = expanded ? '⤡ 缩小' : '⤢ 放大';
      root.classList.toggle('is-expanded', expanded && !inFrame());
    }
    function closeSelf() { expanded = false; paintExpand(); document.removeEventListener('keydown', onKey); }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*'); return; }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
    }
    function computeLayers() {
      var depth = {};
      NODES.forEach(function (n) { depth[n.id] = 0; });
      for (var pass = 0; pass < NODES.length; pass += 1) {
        EDGES.forEach(function (e) {
          if (depth[e.to] < depth[e.from] + 1) depth[e.to] = depth[e.from] + 1;
        });
      }
      var max = 0;
      NODES.forEach(function (n) { max = Math.max(max, depth[n.id]); });
      layers = [];
      for (var i = 0; i <= max; i += 1) layers.push([]);
      NODES.forEach(function (n) {
        n.el.style.width = '';
        layers[depth[n.id]].push(n);
      });
    }
    function layout() {
      var W = stage.clientWidth || 320;
      var cols = 1;
      layers.forEach(function (layer) { cols = Math.max(cols, layer.length); });
      var gapX = 12;
      var gapY = 34;
      var nw = Math.max(92, Math.min(176, Math.floor((W - (cols - 1) * gapX) / cols)));
      NODES.forEach(function (n) { n.el.style.width = nw + 'px'; });
      var heights = {};
      NODES.forEach(function (n) { heights[n.id] = n.el.offsetHeight || 44; });
      var pos = {};
      var y = 0;
      layers.forEach(function (layer) {
        var rowH = 0;
        layer.forEach(function (n) { rowH = Math.max(rowH, heights[n.id]); });
        var totalW = layer.length * nw + (layer.length - 1) * gapX;
        var x = Math.max(0, (W - totalW) / 2);
        layer.forEach(function (n) {
          n.el.style.left = Math.round(x) + 'px';
          n.el.style.top = Math.round(y) + 'px';
          pos[n.id] = { x: x, y: y, w: nw, h: heights[n.id] };
          x += nw + gapX;
        });
        y += rowH + gapY;
      });
      var H = Math.max(0, y - gapY);
      stage.style.height = H + 'px';
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var defs = '<defs><marker id="nd-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#4a4a4a"/></marker></defs>';
      var paths = '';
      EDGES.forEach(function (e) {
        var p = pos[e.from];
        var q = pos[e.to];
        if (!p || !q) return;
        var x1 = p.x + p.w / 2;
        var y1 = p.y + p.h;
        var x2 = q.x + q.w / 2;
        var y2 = q.y - 2;
        var dy = Math.max(14, (y2 - y1) / 2);
        paths += '<path marker-end="url(#nd-arrow)" d="M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + dy) + ' ' + x2 + ',' + (y2 - dy) + ' ' + x2 + ',' + y2 + '"/>';
        if (e.label) {
          var mx = (x1 + x2) / 2;
          var my = (y1 + y2) / 2;
          paths += '<text x="' + (mx + 4) + '" y="' + (my - 2) + '">' + e.label + '</text>';
        }
      });
      svg.innerHTML = defs + paths;
    }
    NODES.forEach(function (n) {
      var el = document.createElement('div');
      el.className = 'nd-node';
      el.setAttribute('data-kind', n.kind || 'step');
      var label = document.createElement('b');
      label.textContent = n.label;
      el.appendChild(label);
      if (n.note) {
        var note = document.createElement('i');
        note.textContent = n.note;
        el.appendChild(note);
      }
      box.appendChild(el);
      n.el = el;
      nodes[n.id] = n;
    });
    computeLayers();
    layout();
    expandBtn.addEventListener('click', toggleExpand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    window.addEventListener('message', function (event) {
      var data = event.data;
      if (!data || data.source !== 'dsh-embed' || data.type !== 'expanded') return;
      expanded = data.value === true;
      paintExpand();
      layout();
      report();
    });
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { layout(); report(); }, 120);
    });
    report();
  })();
  </script>
</div>
## 三、时序

参与者竖线 + 横向消息箭头，自带消息绕回的那条弧线。
<!-- embed h=380 -->
<div class="nd-widget nd-seq">
  <style>
    .nd-widget { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .nd-widget .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget .nd-close { display: none; }
    .nd-widget.is-expanded .nd-close { display: inline-block; }
    .nd-widget .nd-stage { position: relative; width: 100%; }
    .nd-widget .nd-parts { display: flex; gap: 6px; }
    .nd-widget .nd-part { flex: 1 1 0; min-width: 0; padding: 4px 6px; text-align: center; border: 1px solid #3a3a3a; border-radius: 4px; background: #191919; color: #e6e6e6; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nd-widget .nd-plot { position: relative; }
    .nd-widget .nd-life { position: absolute; width: 1px; background: #2f2f2f; }
    .nd-widget .nd-plot svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .nd-widget .nd-plot svg line { stroke: #6a6a6a; stroke-width: 1.2; }
    .nd-widget .nd-plot svg line.nd-dashed { stroke-dasharray: 3 3; stroke: #4a4a4a; }
    .nd-widget .nd-plot svg polygon { fill: #6a6a6a; }
    .nd-widget .nd-plot svg path.nd-loop { fill: none; stroke: #7a6226; stroke-width: 1.2; }
    .nd-widget .nd-label { position: absolute; transform: translateX(-50%); font-size: 11px; color: #b8b8b8; white-space: nowrap; }
    .nd-widget .nd-label.nd-back { color: #8a8a8a; }
    .nd-widget .nd-label.nd-self { color: #f0c878; }
    .nd-widget.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
    <button class="nd-btn nd-close" data-act="close" type="button">关闭 · Esc</button>
  </div>
  <div class="nd-stage">
    <div class="nd-parts"></div>
    <div class="nd-plot"></div>
  </div>
  <script>
  (function () {
    var PARTS = ['笔记 .md', '预览插件', '沙箱 iframe'];
    var MSGS = [
      { from: 0, to: 1, label: '切分文档，发现标记' },
      { from: 1, to: 2, label: 'srcdoc + sandbox=allow-scripts' },
      { from: 2, to: 2, label: 'CSS / JS 真正执行', self: true },
      { from: 2, to: 1, label: 'postMessage({ type: "height" })', back: true },
      { from: 1, to: 0, label: '文件本身不回写', back: true, dashed: true }
    ];
    var ROW = 40;
    var root = document.querySelector('.nd-widget.nd-seq');
    var stage = root.querySelector('.nd-stage');
    var parts = root.querySelector('.nd-parts');
    var plot = root.querySelector('.nd-plot');
    var expandBtn = root.querySelector('[data-act="expand"]');
    var expanded = false;
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: Math.ceil(document.body.scrollHeight) + 2 }, '*');
    }
    function paintExpand() {
      expandBtn.textContent = expanded ? '⤡ 缩小' : '⤢ 放大';
      root.classList.toggle('is-expanded', expanded && !inFrame());
    }
    function closeSelf() { expanded = false; paintExpand(); document.removeEventListener('keydown', onKey); }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*'); return; }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
    }
    PARTS.forEach(function (name) {
      var el = document.createElement('div');
      el.className = 'nd-part';
      el.textContent = name;
      el.title = name;
      parts.appendChild(el);
    });
    function layout() {
      var W = stage.clientWidth || 320;
      var n = PARTS.length;
      var colW = W / n;
      var centers = [];
      for (var i = 0; i < n; i += 1) centers.push(colW * (i + 0.5));
      var H = MSGS.length * ROW + 6;
      plot.style.height = H + 'px';
      plot.innerHTML = '';
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var life = '';
      centers.forEach(function (x) {
        var line = document.createElement('div');
        line.className = 'nd-life';
        line.style.left = Math.round(x) + 'px';
        line.style.top = '0px';
        line.style.height = H + 'px';
        plot.appendChild(line);
        life += '';
      });
      MSGS.forEach(function (m, index) {
        var y = index * ROW + ROW / 2;
        if (m.self === true) {
          var x = centers[m.from];
          var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('class', 'nd-loop');
          path.setAttribute('d', 'M' + x + ',' + (y - 8) + ' C' + (x + 46) + ',' + (y - 8) + ' ' + (x + 46) + ',' + (y + 8) + ' ' + x + ',' + (y + 8));
          svg.appendChild(path);
          var selfLabel = document.createElement('div');
          selfLabel.className = 'nd-label nd-self';
          selfLabel.style.left = Math.round(x + 52) + 'px';
          selfLabel.style.top = (y - 20) + 'px';
          selfLabel.textContent = m.label;
          plot.appendChild(selfLabel);
          return;
        }
        var x1 = centers[m.from];
        var x2 = centers[m.to];
        var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('x2', x2);
        line.setAttribute('y1', y);
        line.setAttribute('y2', y);
        if (m.dashed === true) line.setAttribute('class', 'nd-dashed');
        svg.appendChild(line);
        var dir = x2 > x1 ? -1 : 1;
        var head = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        head.setAttribute('points', (x2 + dir * 7) + ',' + (y - 4) + ' ' + x2 + ',' + y + ' ' + (x2 + dir * 7) + ',' + (y + 4));
        svg.appendChild(head);
        var label = document.createElement('div');
        label.className = 'nd-label' + (m.back === true ? ' nd-back' : '');
        label.style.left = Math.round((x1 + x2) / 2) + 'px';
        label.style.top = (y - 21) + 'px';
        label.textContent = m.label;
        plot.appendChild(label);
      });
      plot.appendChild(svg);
    }
    expandBtn.addEventListener('click', toggleExpand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    window.addEventListener('message', function (event) {
      var data = event.data;
      if (!data || data.source !== 'dsh-embed' || data.type !== 'expanded') return;
      expanded = data.value === true;
      paintExpand();
      layout();
      report();
    });
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { layout(); report(); }, 120);
    });
    layout();
    report();
  })();
  </script>
</div>
## 四、对比 / 进度

条宽自适应容器，进场有过渡动画，「重播」可再看一次。
<!-- embed h=300 -->
<div class="nd-widget nd-compare">
  <style>
    .nd-widget { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .nd-widget .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget .nd-close { display: none; }
    .nd-widget.is-expanded .nd-close { display: inline-block; }
    .nd-widget .nd-row { display: grid; grid-template-columns: minmax(64px, 30%) 1fr auto; align-items: center; gap: 10px; padding: 4px 0; }
    .nd-widget .nd-row .nd-key { color: #b8b8b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nd-widget .nd-track { position: relative; height: 8px; border-radius: 4px; background: #232323; overflow: hidden; }
    .nd-widget .nd-fill { position: absolute; inset: 0 auto 0 0; width: 0; border-radius: 4px; background: #4a4a4a; transition: width .7s cubic-bezier(.22, .61, .36, 1); }
    .nd-widget .nd-row.nd-hi .nd-fill { background: linear-gradient(90deg, #a37a1f, #e8b34b); }
    .nd-widget .nd-row.nd-hi .nd-key { color: #f0c878; }
    .nd-widget .nd-val { color: #d6d6d6; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .nd-widget .nd-row.nd-hi .nd-val { color: #f0c878; }
    .nd-widget .nd-note { margin-top: 10px; font-size: 11px; color: #8a8a8a; }
    .nd-widget.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
    <button class="nd-btn nd-close" data-act="close" type="button">关闭 · Esc</button>
    <button class="nd-btn" data-act="replay" type="button">重播</button>
  </div>
  <div class="nd-canvas"></div>
  <div class="nd-note">数值为示意，不是实测。</div>
  <script>
  (function () {
    var UNIT = 'ms';
    var MAX = 220;
    var ROWS = [
      { key: '哈希查找', value: 3, hi: true },
      { key: '二分查找', value: 22 },
      { key: '双指针', value: 48, note: '一次扫描' },
      { key: '逐项遍历', value: 210 }
    ];
    var root = document.querySelector('.nd-widget.nd-compare');
    var canvas = root.querySelector('.nd-canvas');
    var expandBtn = root.querySelector('[data-act="expand"]');
    var replayBtn = root.querySelector('[data-act="replay"]');
    var expanded = false;
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: Math.ceil(document.body.scrollHeight) + 2 }, '*');
    }
    function paintExpand() {
      expandBtn.textContent = expanded ? '⤡ 缩小' : '⤢ 放大';
      root.classList.toggle('is-expanded', expanded && !inFrame());
    }
    function closeSelf() { expanded = false; paintExpand(); document.removeEventListener('keydown', onKey); }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*'); return; }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
    }
    function paint(animate) {
      var fills = canvas.querySelectorAll('.nd-fill');
      for (var i = 0; i < fills.length; i += 1) {
        var value = ROWS[i].value;
        var pct = Math.max(2, Math.min(100, (value / MAX) * 100));
        if (animate) {
          fills[i].style.transition = 'none';
          fills[i].style.width = '0%';
        }
        (function (el, p) {
          window.requestAnimationFrame(function () {
            el.style.transition = '';
            el.style.width = p.toFixed(1) + '%';
          });
        })(fills[i], pct);
      }
      report();
    }
    ROWS.forEach(function (row) {
      var el = document.createElement('div');
      el.className = 'nd-row' + (row.hi ? ' nd-hi' : '');
      var key = document.createElement('span');
      key.className = 'nd-key';
      key.textContent = row.key;
      key.title = row.key + (row.note ? ' · ' + row.note : '');
      var track = document.createElement('div');
      track.className = 'nd-track';
      var fill = document.createElement('div');
      fill.className = 'nd-fill';
      track.appendChild(fill);
      var val = document.createElement('span');
      val.className = 'nd-val';
      val.textContent = row.value + ' ' + UNIT;
      el.appendChild(key);
      el.appendChild(track);
      el.appendChild(val);
      canvas.appendChild(el);
    });
    expandBtn.addEventListener('click', toggleExpand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    replayBtn.addEventListener('click', function () { paint(true); });
    window.addEventListener('message', function (event) {
      var data = event.data;
      if (!data || data.source !== 'dsh-embed' || data.type !== 'expanded') return;
      expanded = data.value === true;
      paintExpand();
      paint(false);
    });
    paint(true);
  })();
  </script>
</div>
## 五、彩蛋：知识的星空

纯 canvas，零外部依赖。可拖动旋转（带惯性），可停住自转；放大后球会重新铺满屏幕。
<!-- embed h=430 -->
<div class="nd-widget nd-showcase">
  <style>
    .nd-widget { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
    .nd-widget .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget .nd-close { display: none; }
    .nd-widget.is-expanded .nd-close { display: inline-block; }
    .nd-widget .nd-stage { position: relative; width: 100%; height: 360px; border-radius: 8px; overflow: hidden; background: radial-gradient(circle at 50% 45%, #171512 0%, #0e0e0e 62%, #0a0a0a 100%); border: 1px solid #262626; cursor: grab; touch-action: none; }
    .nd-widget .nd-stage:active { cursor: grabbing; }
    .nd-widget .nd-stage canvas { display: block; width: 100%; height: 100%; }
    .nd-widget .nd-caption { position: absolute; left: 12px; bottom: 10px; font-size: 11px; color: #6f6f6f; letter-spacing: .3px; pointer-events: none; }
    .nd-widget .nd-title { position: absolute; left: 12px; top: 10px; font-size: 11px; color: #b99a55; letter-spacing: .6px; text-transform: uppercase; pointer-events: none; }
    .nd-widget.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
    .nd-widget.is-expanded .nd-stage { height: calc(100vh - 190px); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
    <button class="nd-btn nd-close" data-act="close" type="button">关闭 · Esc</button>
    <button class="nd-btn" data-act="spin" type="button">停住自转</button>
  </div>
  <div class="nd-stage">
    <canvas></canvas>
    <div class="nd-title">knowledge constellation</div>
    <div class="nd-caption">拖一下试试 · 滚轮不管用，这里只转球</div>
  </div>
  <script>
  (function () {
    var LABELS = ['数组', '链表', '哈希', '字符串', '双指针', '栈', '队列', '树', '图', '堆', '排序', '二分', '递归', '动态规划', '贪心', '回溯', 'BFS', 'DFS', '并查集', '前缀和', '位运算', '滑动窗口', '分治', '拓扑排序', '最短路', '最小生成树'];
    var root = document.querySelector('.nd-widget.nd-showcase');
    var stage = root.querySelector('.nd-stage');
    var canvas = root.querySelector('canvas');
    var ctx = canvas.getContext('2d');
    var expandBtn = root.querySelector('[data-act="expand"]');
    var spinBtn = root.querySelector('[data-act="spin"]');
    var expanded = false;
    var spinning = true;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0;
    var H = 0;
    var R = 1;
    var rot = { x: -0.25, y: 0.4 };
    var vel = { x: 0, y: 0 };
    var dragging = false;
    var last = null;
    var glow = null;
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: Math.ceil(document.body.scrollHeight) + 2 }, '*');
    }
    function paintExpand() {
      expandBtn.textContent = expanded ? '⤡ 缩小' : '⤢ 放大';
      root.classList.toggle('is-expanded', expanded && !inFrame());
    }
    function closeSelf() { expanded = false; paintExpand(); document.removeEventListener('keydown', onKey); }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*'); return; }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
      resize();
    }
    function fibonacciSphere(count) {
      var pts = [];
      var golden = Math.PI * (3 - Math.sqrt(5));
      for (var i = 0; i < count; i += 1) {
        var y = 1 - (i / (count - 1)) * 2;
        var r = Math.sqrt(Math.max(0, 1 - y * y));
        var theta = golden * i;
        pts.push({ x: Math.cos(theta) * r, y: y, z: Math.sin(theta) * r, label: LABELS[i] || '' });
      }
      return pts;
    }
    var POINTS = fibonacciSphere(LABELS.length);
    var EDGES = (function () {
      var out = [];
      for (var i = 0; i < POINTS.length; i += 1) {
        var best = [];
        for (var j = 0; j < POINTS.length; j += 1) {
          if (i === j) continue;
          var a = POINTS[i];
          var b = POINTS[j];
          var d = a.x * b.x + a.y * b.y + a.z * b.z;
          best.push({ j: j, d: d });
        }
        best.sort(function (m, n) { return n.d - m.d; });
        for (var k = 0; k < 2; k += 1) {
          var pair = i < best[k].j ? i + '-' + best[k].j : best[k].j + '-' + i;
          if (out.indexOf(pair) === -1) out.push(pair);
        }
      }
      return out.map(function (pair) {
        var parts = pair.split('-');
        return { a: Number(parts[0]), b: Number(parts[1]) };
      });
    })();
    function buildGlow() {
      var size = 64;
      var c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      var g = c.getContext('2d');
      var grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(255, 226, 168, 0.95)');
      grad.addColorStop(0.35, 'rgba(232, 179, 75, 0.45)');
      grad.addColorStop(1, 'rgba(232, 179, 75, 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      glow = c;
    }
    function resize() {
      var rect = stage.getBoundingClientRect();
      W = Math.max(160, rect.width);
      H = Math.max(160, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.36;
    }
    function project(p) {
      var cy = Math.cos(rot.y);
      var sy = Math.sin(rot.y);
      var x1 = p.x * cy - p.z * sy;
      var z1 = p.x * sy + p.z * cy;
      var cx = Math.cos(rot.x);
      var sx = Math.sin(rot.x);
      var y1 = p.y * cx - z1 * sx;
      var z2 = p.y * sx + z1 * cx;
      var depth = 3.1;
      var scale = (depth * R) / (depth - z2);
      return { x: W / 2 + x1 * scale, y: H / 2 + y1 * scale, z: z2, s: scale / R };
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var projected = POINTS.map(project);
      var pulse = (Date.now() % 2600) / 2600;
      for (var e = 0; e < EDGES.length; e += 1) {
        var a = projected[EDGES[e].a];
        var b = projected[EDGES[e].b];
        var depth = (a.z + b.z) / 2;
        var alpha = 0.06 + Math.max(0, depth + 1) * 0.14;
        ctx.strokeStyle = 'rgba(232, 179, 75, ' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 0.7 + Math.max(0, depth) * 0.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        var t = (pulse + e * 0.13) % 1;
        var px = a.x + (b.x - a.x) * t;
        var py = a.y + (b.y - a.y) * t;
        if (depth > -0.2) {
          ctx.fillStyle = 'rgba(255, 236, 200, ' + (0.25 + 0.5 * Math.max(0, depth)).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(px, py, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      var order = projected.map(function (p, i) { return { p: p, i: i }; });
      order.sort(function (m, n) { return m.p.z - n.p.z; });
      for (var k = 0; k < order.length; k += 1) {
        var item = order[k];
        var p = item.p;
        var front = Math.max(0, Math.min(1, (p.z + 1) / 2));
        var size = (10 + front * 16) * (p.s * 1.6);
        ctx.globalAlpha = 0.25 + front * 0.75;
        ctx.drawImage(glow, p.x - size / 2, p.y - size / 2, size, size);
        ctx.globalAlpha = 1;
        ctx.fillStyle = front > 0.55 ? 'rgba(255, 240, 205, 0.95)' : 'rgba(232, 179, 75, 0.8)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.2 + front * 1.9, 0, Math.PI * 2);
        ctx.fill();
        if (front > 0.52 && POINTS[item.i].label) {
          ctx.fillStyle = 'rgba(240, 232, 214, ' + (0.25 + front * 0.6).toFixed(3) + ')';
          ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
          ctx.fillText(POINTS[item.i].label, p.x + 7, p.y + 3);
        }
      }
    }
    function tick() {
      if (!dragging) {
        if (spinning) rot.y += 0.0022;
        rot.y += vel.y;
        rot.x += vel.x;
        vel.y *= 0.94;
        vel.x *= 0.94;
        if (rot.x > 1.1) rot.x = 1.1;
        if (rot.x < -1.1) rot.x = -1.1;
      }
      draw();
      window.requestAnimationFrame(tick);
    }
    stage.addEventListener('pointerdown', function (event) {
      dragging = true;
      last = { x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointermove', function (event) {
      if (!dragging || !last) return;
      var dx = event.clientX - last.x;
      var dy = event.clientY - last.y;
      rot.y += dx * 0.008;
      rot.x += dy * 0.006;
      if (rot.x > 1.1) rot.x = 1.1;
      if (rot.x < -1.1) rot.x = -1.1;
      vel.y = dx * 0.0008;
      vel.x = dy * 0.0006;
      last = { x: event.clientX, y: event.clientY };
    });
    stage.addEventListener('pointerup', function () { dragging = false; last = null; });
    stage.addEventListener('pointercancel', function () { dragging = false; last = null; });
    expandBtn.addEventListener('click', toggleExpand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    spinBtn.addEventListener('click', function () {
      spinning = !spinning;
      spinBtn.textContent = spinning ? '停住自转' : '恢复自转';
    });
    window.addEventListener('message', function (event) {
      var data = event.data;
      if (!data || data.source !== 'dsh-embed' || data.type !== 'expanded') return;
      expanded = data.value === true;
      paintExpand();
      window.setTimeout(function () { resize(); report(); }, 60);
    });
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { resize(); report(); }, 120);
    });
    buildGlow();
    resize();
    tick();
    report();
  })();
  </script>
</div>
## 六、博客里的差别

| | Sidebar | 博客 |
|---|---|---|
| 放大 | 插件做浮层，按钮由插件画 | widget 自己 `position: fixed`，用框内「关闭」或 Esc |
| 按钮文案 | 插件回执 `expanded` 之后变「⤡ 缩小」 | widget 自己切换 |
| 上报高度 | 生效，框跟着变 | 显示"内联"，页面自然撑开 |
| 样式作用域 | iframe 隔离 | **全局**，所以类名都带 `nd-` 前缀 |

---

删除：`Remove-Item '.\embed-test.md'`