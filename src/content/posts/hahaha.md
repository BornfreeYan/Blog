---
title: 压抑史
date: 2026-11-10
tags: []
categories:
  - 随笔
draft: false
---
# 放大 + 自动高度 测试

看完删掉。这轮验两件事：**点击放大**（Sidebar 走插件，博客里 widget 自己变全屏）和**自动高度**（框跟着内容变高）。

> **一条必须记住的格式规则**：widget 内部**不能有空行**。
> Markdown 的 HTML 块到空行就结束，空行之后凡是 4 空格缩进的行都会被当成「缩进代码块」，
> 你的 JS 会被拆成代码片段——博客里就会"点了没反应"。所以下面这块是连续的，没有空行。

## 一、点击放大

点这块右上角的「⤢ 放大」。

- **Sidebar**：整块浮到界面中央，背景压暗，**Esc** 或「关闭」退出；
- **博客**：widget 自己变成全屏浮层（博客里没有 iframe），Esc 退出。

放大**不会丢状态**：先「加一行」几次再放大，回来行数还在。

<!-- embed h=300 -->
<div class="demo">
  <style>
    .demo { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .demo h3 { margin: 0 0 10px; font-size: 13px; font-weight: 400; color: #eee; letter-spacing: 0; }
    .demo h3::after { content: '.'; color: #e8b34b; }
    .demo .row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 10px; }
    .demo button { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .demo button:hover { border-color: #e8b34b; color: #f0c878; }
    .demo .hint { font-size: 11px; color: #8a8a8a; }
    .demo .hint b { color: #e8b34b; font-weight: 400; }
    .demo ul { margin: 0; padding-left: 18px; color: #b8b8b8; }
    .demo li { padding: 2px 0; }
    .demo li::marker { color: #6a6a6a; }
    .demo.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
    .demo .close-self { display: none; }
    .demo.is-expanded .close-self { display: inline-block; }
  </style>
  <h3>放大与自适应高度</h3>
  <div class="row">
    <button id="d-expand" type="button">⤢ 放大</button>
    <button id="d-close" class="close-self" type="button">关闭 · Esc</button>
    <button id="d-grow" type="button">加一行</button>
    <span class="hint">上报高度：<b id="d-h">—</b></span>
  </div>
  <ul id="d-list">
    <li>第一行：这个列表会变长</li>
    <li>第二行：框应该跟着长高，而不是出现内部滚动条</li>
  </ul>
  <script>
    (function () {
      var inFrame = window.parent !== window;
      var root = document.querySelector('.demo');
      var list = document.getElementById('d-list');
      var height = document.getElementById('d-h');
      var n = 2;
      function report() {
        if (!inFrame) { height.textContent = '内联（无需上报）'; return; }
        var px = Math.ceil(document.body.scrollHeight) + 2;
        height.textContent = px + 'px';
        window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: px }, '*');
      }
      function closeSelf() {
        root.classList.remove('is-expanded');
        document.removeEventListener('keydown', onKey);
      }
      function onKey(event) { if (event.key === 'Escape') closeSelf(); }
      function expand() {
        if (inFrame) { window.parent.postMessage({ source: 'dsh-embed', type: 'expand' }, '*'); return; }
        root.classList.add('is-expanded');
        document.addEventListener('keydown', onKey);
      }
      document.getElementById('d-expand').addEventListener('click', expand);
      document.getElementById('d-close').addEventListener('click', closeSelf);
      document.getElementById('d-grow').addEventListener('click', function () {
        n += 1;
        var li = document.createElement('li');
        li.textContent = '第 ' + n + ' 行：又长了一行';
        list.appendChild(li);
        report();
      });
      report();
    })();
  </script>
</div>

## 二、自动高度

块刚出现时框高是 `h=300`。点一次「加一行」：

- **应该发生**：框跟着变高，列表全露、**没有内部滚动条**；「上报高度」的数字也变；
- **没变高**：说明高度消息没被收下。

放大状态下再点「加一行」：框会在屏幕上限内继续长，超过屏幕才出现滚动。

## 三、回归：静态内容

<!-- embed h=120 -->
<div style="font:12px/1.6 ui-monospace,monospace;color:#8a8a8a;padding:10px">这一块只有内联样式，没有脚本。应正常显示，且不参与放大。</div>

正文在这一行应该继续，没有被吞进上面的框里。

## 博客里的差别（push 之后对照看）

| | Sidebar | 博客 |
|---|---|---|
| 放大 | 插件做（浮层 + 关闭按钮） | widget 自己做（Esc 或框内「关闭」） |
| 上报高度 | 显示 px，框跟着变 | 显示"内联（无需上报）"，页面自然撑开 |
| 样式作用域 | iframe 隔离 | **全局**，所以类名都带了 `.demo` 前缀 |

## 四、模板初稿：树 / 思维导图

这是准备收进技能里的第一个模板（数据 + 渲染器 + 两颗按钮 + 高度上报）。点节点可以折叠，点「全部收起」看整体。

<!-- embed h=420 -->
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
    function inFrame() { return window.parent !== window; }
    function report() {
      if (!inFrame()) return;
      var px = Math.ceil(document.body.scrollHeight) + 2;
      window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: px }, '*');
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
    function closeSelf() {
      root.classList.remove('is-expanded');
      document.removeEventListener('keydown', onKey);
    }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function expand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: 'expand' }, '*'); return; }
      root.classList.add('is-expanded');
      document.addEventListener('keydown', onKey);
    }
    root.querySelector('[data-act="expand"]').addEventListener('click', expand);
    root.querySelector('[data-act="close"]').addEventListener('click', closeSelf);
    root.querySelector('[data-act="fold"]').addEventListener('click', function () {
      var foldAll = canvas.getAttribute('data-folded') !== '1';
      canvas.setAttribute('data-folded', foldAll ? '1' : '0');
      var nodes = canvas.querySelectorAll('.nd-node.nd-has-kids');
      for (var i = 0; i < nodes.length; i += 1) {
        if (foldAll && i === 0) continue;
        nodes[i].classList.toggle('is-collapsed', foldAll);
      }
      report();
    });
    canvas.appendChild(build(DATA, true));
    report();
  })();
  </script>
</div>

它在博客里也应该是这个长相（模板内部没有空行，所以不会被切成代码块）。

---

删除：`Remove-Item '.\embed-test.md'`
