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

---

删除：`Remove-Item '.\embed-test.md'`
