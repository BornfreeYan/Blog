---
title: Github Git 版本控制
date: 2026-11-19
categories:
  - CS
tags:
  - Git
cover: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCkz6eFAvfHDPK6gBQ1RXMX9cAHzv_olU9FXQ9_pxyfzbtwViLkeZoj9o&s=10
draft: false
---
> Git 是一个版本控制工具。
> 现在 GitHub MCP/Agent 已经支持 PowerShell，无需再死记命令，只需用自然语言告诉 Agent 你想做什么即可。
> 安装： https://git-scm.com/install/

---

## 初始化

首先，进入你需要的目录

```bash
cd ~/Desktop
```

添加你的用户名和邮箱：

```bash
git config --global user.name "username"
git config --global user.email "email"
```

初始化：

```bash
git init
```

运行后，文件夹里会生成一个隐藏的 `.git` 目录。

如果想使用已有的仓库，可以把它克隆到本地：

```bash
git clone <address>
```

---

## 添加/提交/推送/拉取（Add/Commit/Push/Pull）

你可以在目录里新建一个 `.py` 文件，然后运行这条命令：

```bash
git status
```

这条命令会显示目录的当前状态，并提示新文件处于未暂存（unstaged）状态（所谓 unstaged，指的是这个文件还没有被纳入版本控制）。因此，它能告诉你哪些文件被修改了、哪些文件还没有被添加。

```bash
git add .
# git 文件名
```

运行 `git add .` 之后，新文件就会被加入暂存区，你可以再次查看状态进行确认。`git add` 后面的点表示这条命令会把所有改动都加入暂存区。

文件添加好以后，就可以用一句简短的说明信息来提交这次改动：

```bash
git commit -m "add a .py file"
```
commit message最好这么写：
```bash
# ❌ 没用的写法——看了不知道做了什么
git commit -m "update"
git commit -m "fix"
git commit -m "改了一些东西"

# ✅ 好的写法：类型 + 冒号 + 一句话描述
git commit -m "feat: 添加用户登录功能"
git commit -m "fix: 修复首页在 iOS Safari 上的白屏问题"
git commit -m "docs: 更新 README 中的部署说明"
git commit -m "refactor: 将 UserService 拆分为独立模块"
git commit -m "style: 统一代码缩进为 2 空格"
```
以上步骤只是把改动保存在了本地。要想上传到远程服务器（比如 GitHub），需要运行：

```bash
git push 
# 第一次推送时：
# git remote add origin https://github.com/用户名/仓库名.git 先建立并连接仓库
# 连上之后和main分支对接 git push -u origin main
```

`.gitignore` 用于告诉 Git 忽略哪些文件/文件夹，避免 `.env`、`node_modules` 这类文件被纳入跟踪。

如果你和其他协作者都做了修改，而且对方已经抢先推送到了远程仓库，那么你需要先运行这条命令来同步本地版本：

```bash
git pull
# 先 pull，之后才能 push。
```

<!-- embed h=320 -->
<div class="nd-widget nd-seq">
  <style>
    .nd-widget.nd-seq { font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: #d6d6d6; }
    .nd-widget.nd-seq .nd-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .nd-widget.nd-seq .nd-btn { font: inherit; font-size: 12px; padding: 4px 10px; cursor: pointer; color: #d6d6d6; background: #222; border: 1px solid #3a3a3a; border-radius: 4px; }
    .nd-widget.nd-seq .nd-btn:hover { border-color: #e8b34b; color: #f0c878; }
    .nd-widget.nd-seq .nd-stage { position: relative; width: 100%; }
    .nd-widget.nd-seq .nd-parts { display: flex; gap: 6px; }
    .nd-widget.nd-seq .nd-part { flex: 1 1 0; min-width: 0; padding: 4px 6px; text-align: center; border: 1px solid #3a3a3a; border-radius: 4px; background: #191919; color: #e6e6e6; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nd-widget.nd-seq .nd-plot { position: relative; }
    .nd-widget.nd-seq .nd-life { position: absolute; width: 1px; background: #2f2f2f; }
    .nd-widget.nd-seq .nd-plot svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .nd-widget.nd-seq .nd-plot svg line { stroke: #6a6a6a; stroke-width: 1.2; }
    .nd-widget.nd-seq .nd-plot svg line.nd-dashed { stroke-dasharray: 3 3; stroke: #4a4a4a; }
    .nd-widget.nd-seq .nd-plot svg polygon { fill: #6a6a6a; }
    .nd-widget.nd-seq .nd-plot svg path.nd-loop { fill: none; stroke: #7a6226; stroke-width: 1.2; }
    .nd-widget.nd-seq .nd-label { position: absolute; transform: translateX(-50%); font-size: 11px; color: #b8b8b8; white-space: nowrap; }
    .nd-widget.nd-seq .nd-label.nd-back { color: #8a8a8a; }
    .nd-widget.nd-seq .nd-label.nd-self { color: #f0c878; }
    .nd-widget.nd-seq.is-expanded { position: fixed; inset: 40px 24px; z-index: 99999; overflow: auto; padding: 24px; border-radius: 8px; background: #121212; border: 1px solid #3a3a3a; box-shadow: 0 24px 64px rgba(0, 0, 0, .6); }
  </style>
  <div class="nd-bar">
    <button class="nd-btn" data-act="expand" type="button">⤢ 放大</button>
  </div>
  <div class="nd-stage">
    <div class="nd-parts"></div>
    <div class="nd-plot"></div>
  </div>
  <script>
  (function () {
    var PARTS = ['工作区', '暂存区', '本地仓库', '远程仓库'];
    var MSGS = [
      { from: 3, to: 0, label: 'git clone', back: true },
      { from: 0, to: 1, label: 'git add' },
      { from: 1, to: 2, label: 'git commit' },
      { from: 3, to: 2, label: 'git pull', back: true },
      { from: 2, to: 3, label: 'git push' }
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
    function relayout() { window.requestAnimationFrame(function () { layout(); }); }
    function closeSelf() { expanded = false; paintExpand(); document.removeEventListener('keydown', onKey); relayout(); }
    function onKey(event) { if (event.key === 'Escape') closeSelf(); }
    function toggleExpand() {
      if (inFrame()) { window.parent.postMessage({ source: 'dsh-embed', type: expanded ? 'collapse' : 'expand' }, '*'); return; }
      expanded = !expanded;
      paintExpand();
      if (expanded) document.addEventListener('keydown', onKey);
      else document.removeEventListener('keydown', onKey);
      relayout();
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
      centers.forEach(function (x) {
        var line = document.createElement('div');
        line.className = 'nd-life';
        line.style.left = Math.round(x) + 'px';
        line.style.top = '0px';
        line.style.height = H + 'px';
        plot.appendChild(line);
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

图中箭头向右是「改动往上走」（add → commit → push），向左是「远程的东西拉回本地」（clone / pull）。

---

## 差异对比

每次提交都有一个唯一的 commit 哈希值，所以你可以把两个（或更多）提交 ID 提供给 AI 智能体，让它帮你展示两者之间的差异。对应的命令是：

```bash
git diff <commit A> <commit B>
```

---

## 重置/还原/检出（Reset/Revert/Checkout）

首先要知道，创建分支并不是复制一份代码，它只是新建了一个指向当前提交的指针。这意味着新分支上的所有提交都与主分支相互隔离。

有时你需要撤销某次提交，可以使用下面的命令：

1. **`git reset --hard <Commit ID>`：硬重置（Hard Reset）**

> 强制把仓库回退到某个指定的历史状态，该节点之后的所有提交都会被永久删除。
> ⚠️ **警告：** 千万不要在共享/协作分支上使用这个命令，只能用在自己的本地私有分支上。

2. **`git revert <Commit ID>`：还原（Revert）**

> 创建一个新的“反向提交”，用来撤销之前某次提交的改动。这种方式安全，强烈推荐在协作分支上使用。它不会改变历史，只是让 Git 追加一条撤销记录。

3. **`git checkout <Commit ID>`：分离头指针（Detached HEAD）**

> 让仓库切换到某个特定的历史提交，仅供查看。在这种状态下不要做任何修改，因为改动很容易丢失。

---

## 分支/合并（Branches/Merge）

1. `git branch <branch_name>`：创建分支

> 创建一条独立的开发线（也就是一个新指针）。默认情况下，新分支基于当前分支创建（通常是 main 或 master）。

2. `git switch <branch_name>` / `git checkout <branch_name>`：切换分支

> 在不同的开发线之间切换。（`git switch` 是更新的、推荐的命令。）

3. `git merge <branch_name>`：合并

> 把指定分支上的改动合并进当前分支。

4. `git branch -d <branch_name>`：删除分支

> 清理已经合并过、不再需要的分支。（注意：不能删除你当前所在的分支，所以要先用 `git switch` 切换到其他分支。）

5. 分支的命名一般：
- 主分支是生产环境的稳定代码，叫 main 或者 master
- dev 或者 develop 是日常集成分支
- feature/xxx 是具体功能开发，如 feature/user-login 完成后合并到 dev
---

## 其他命令

```PowerShell
# 查看最近的提交日志
git log --oneline

# 确认远程连接是否正常。
git remote -v
# origin  https://github.com/.../projectname.git (fetch)
# origin  https://github.com/.../projectname.git (push)
```
