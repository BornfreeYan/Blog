---
title: 压抑史
date: 2026-11-10
tags: []
categories:
  - 随笔
draft: false
---

# 放大 + 自动高度 测试

看完删掉。这一轮验两件事：**点击放大**（Sidebar 走插件，博客里 widget 自己变全屏）和**自动高度**（框会跟着内容变高）。

## 一、点击放大

点下面这块右上角的「⤢ 放大」。

- 在 **Sidebar** 里：整块会铺满界面，背景压暗，**Esc** 或右上角「关闭」退出。
- 在 **博客** 里：这块会自己变成全屏浮层（因为博客里没有 iframe，widget 自己就能做到），Esc 退出。

放大时框里的状态**不会丢**——你先把下面那几行加上再放大，回来行数还在。

<!-- embed h=300 -->
<div class="demo">
  <style>
    .demo { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .demo h3 { margin: 0 0 10px; font-size: 13px; font-weight: 400; color: #eee; letter-spacing: 0; }
    .demo h3::after { content: '.'; color: #e8b34b; }
    .demo .row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 10px; }
    .demo button {
      font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer;
      color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px;
    }
    .demo button:hover { border-color: #e8b34b; color: #f0c878; }
    .demo .hint { font-size: 11px; color: #8a8a8a; }
    .demo .hint b { color: #e8b34b; font-weight: 400; }
    .demo ul { margin: 0; padding-left: 18px; color: #b8b8b8; }
    .demo li { padding: 2px 0; }
    .demo li::marker { color: #6a6a6a; }
    /* 博客里自己变全屏时用的样式 */
    .demo.is-expanded {
      position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto;
      padding: 24px; border-radius: 8px; background: #121212;
      border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6);
    }
  </style>
  <h3>放大与自适应高度</h3>
  <div class="row">
    <button id="d-expand" type="button">⤢ 放大</button>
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

      // 只有真的在 iframe 里才需要“上报高度”；博客是内联，页面自己会自然撑开。
      function report() {
        if (!inFrame) {
          height.textContent = '内联（无需上报）';
          return;
        }
        var px = Math.ceil(document.body.scrollHeight) + 2;
        height.textContent = px + 'px';
        window.parent.postMessage({ source: 'dsh-embed', type: 'height', value: px }, '*');
      }

      function expand() {
        if (inFrame) {
          // Sidebar：自己出不了框，交给插件放大。
          window.parent.postMessage({ source: 'dsh-embed', type: 'expand' }, '*');
          return;
        }
        // 博客：没有 iframe，自己变全屏浮层。
        root.classList.add('is-expanded');
        document.addEventListener('keydown', onKey);
      }

      function onKey(event) {
        if (event.key !== 'Escape') return;
        root.classList.remove('is-expanded');
        document.removeEventListener('keydown', onKey);
      }

      document.getElementById('d-expand').addEventListener('click', expand);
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

块刚出现时，框的高度是 `h=300`。点一次「加一行」：

- **应该发生**：框跟着变高，列表永远全露，没有内部滚动条；上面那行"上报高度"的数字也会变；
- **如果框没变高、只出现滚动条**：说明消息没被插件收下。

## 三、回归：静态内容仍然正常

<!-- embed h=120 -->
<div style="font:12px/1.6 ui-monospace,monospace;color:#8a8a8a;padding:10px">
  这一块只有内联样式，没有脚本。它应该正常显示，且不参与放大/高度上报。
</div>

正文在这一行应该继续，没有被吞进上面的框里。

---

**博客里的注意事项**：这篇复制到 `src/content/posts/` 后，widget 是内联的（不是 iframe），所以：
- 「⤢ 放大」会自己变全屏（因为拿不到父窗口）；
- 「上报高度」显示"内联（无需上报）"——这是正常的，不是坏了；
- 但 widget 的 `<style>` 在博客里是**全局**的，所以上面 `.demo` 的类名带了前缀，避免污染文章。

删除：`Remove-Item '.\embed-test.md'`
