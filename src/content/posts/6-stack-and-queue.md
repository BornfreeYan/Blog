---
title: Leetcode栈与队列合集
date: 2026-12-02
tags:
  - Leetcode
categories:
  - CS
cover: https://img2018.cnblogs.com/blog/1776326/201908/1776326-20190823160115187-2077585165.png
draft: false
---

| 题型分类 | 题目 |
| --- | --- |
| 理论基础 | [栈与队列理论基础](#栈与队列理论基础) |
| 栈与队列 | [232 用栈实现队列](#232用栈实现队列) |
| 栈与队列 | [225 用队列实现栈](#225用队列实现栈) |
| 栈 | [20 有效的括号](#20有效的括号) |
| 栈 | [1047 删除字符串中的所有相邻重复项](#1047删除字符串中的所有相邻重复项) |
| 栈 | [150 逆波兰表达式求值](#150逆波兰表达式求值) |
| 单调队列 | [239 滑动窗口最大值](#239滑动窗口最大值) |
| 堆/优先队列 | [347 前k个高频元素](#347前k个高频元素) |

## 栈与队列理论基础

栈和队列是两种基本的数据结构：**队列是先进先出（FIFO），栈是先进后出（LIFO）**。
### 一、Python中的栈与队列
与 C 语言需要自己手写结构体不同，**Python 标准库直接提供了栈、队列、双端队列和优先级队列所需的一切容器**：`list`、`collections.deque`、`heapq`。刷题时直接用内置容器即可。
#### 1.1 栈（Stack）
栈是一种**后进先出（LIFO, Last In First Out）的数据结构，只允许在一端（栈顶）进行插入和删除操作。**
```
       push →   ┌───┐
                │ 4 │  ← top
                ├───┤
                │ 3 │
                ├───┤
                │ 2 │
                ├───┤
                │ 1 │
                └───┘
```
栈提供的基本操作（括号内为 Python 中最直接的写法）：
- `push(x)`：元素x入栈（压入栈顶）— `list.append(x)`
- `pop()`：弹出栈顶元素 — `list.pop()`
- `top()` / `peek()`：查看栈顶元素（不弹出）— `s[-1]`
- `empty()`：判断栈是否为空 — `not s`
- `size()`：获取栈内元素个数 — `len(s)`

栈**不提供遍历功能**，即不能像数组或链表那样随意访问任意位置的元素，所有操作只能在栈顶进行。

**底层容器的选择**：list 访问快、缓存友好；链表无需预估容量但每个节点有额外指针开销。Python 工程与刷题中直接使用 `list`（或 `collections.deque`）即可，几乎不需要手写链表栈。
#### 1.2 队列（Queue）
队列是一种**先进先出（FIFO, First In First Out）的数据结构，在一端（队尾）插入，另一端（队首）删除。**
```
  dequeue ←   ┌───┬───┬───┬───┐   ← enqueue
              │ 1 │ 2 │ 3 │ 4 │
              └───┴───┴───┴───┘
              front           rear
```
队列提供的基本操作：
- `push(x)` / `enqueue(x)`：元素x入队（加入队尾）— `q.append(x)`
- `pop()` / `dequeue()`：队首元素出队 — `q.popleft()`
- `front()` / `peek()`：查看队首元素（不移除）— `q[0]`
- `empty()`：判断队列是否为空 — `not q`
- `size()`：获取队列元素个数 — `len(q)`

**队列同样不提供遍历功能**，只允许在两端操作。

一般用collections.deque实现队列，刷题也用这个：
```python
from collections import deque

q = deque()
q.append(1)         # 入队 enqueue（队尾）
q.append(2)
front = q[0]        # 查看队首 front / peek，不移除 → 1
x = q.popleft()     # 出队 dequeue（队首）→ 1
len(q)              # 队列长度 size → 1
not q               # 判空 empty → False
```
> 注意：不要用 `list.pop(0)` 模拟出队——它会整体前移所有元素，是 O(n) 的。队列必须用 `deque`。

#### 1.3 双端队列（Deque）
双端队列是队列的扩展，**允许在首尾两端进行插入和删除操作**，可以看作栈和队列的结合体。
```
      popFront ← ┌───┬───┬───┬───┐ → popBack
      pushFront →├───┼───┼───┼───┤ ← pushBack
                 └───┴───┴───┴───┘
                 front           rear
```
额外提供的操作：
- `pushFront(x)`：从队首插入 — `appendleft(x)`
- `pushBack(x)`：从队尾插入（等价于普通队列的push）— `append(x)`
- `popFront()`：从队首删除（等价于普通队列的pop）— `popleft()`
- `popBack()`：从队尾删除 — `pop()`
- `front()` / `back()`：查看队首/队尾元素 — `d[0]` / `d[-1]`

#### 1.4 优先级队列（Priority Queue / 堆）
优先级队列是一种特殊的队列，**出队顺序不由入队时间决定，而由元素的优先级决定**。每次出队的总是优先级最高（或最低）的元素。
底层通常用**堆（Heap）**实现，堆是一棵完全二叉树：
- **大顶堆（Max Heap）**：父节点值 ≥ 子节点值，每次取出的都是最大值
- **小顶堆（Min Heap）**：父节点值 ≤ 子节点值，每次取出的都是最小值
```
        大顶堆示例：
            100
          /    \
         50     70
        /  \   /  \
       30  40 20  10
```
基本操作（括号内为 `heapq` 的写法）：
- `push(x)`：插入元素，时间复杂度 O(log n) — `heapq.heappush(heap, x)`
- `pop()`：弹出堆顶元素，时间复杂度 O(log n) — `heapq.heappop(heap)`
- `top()`：查看堆顶元素，时间复杂度 O(1) — `heap[0]`
- `empty()` / `size()`：判空 / 大小 — `not heap` / `len(heap)`

Python实现优先级队列：

Python 标准库 `heapq` 直接提供堆操作，**默认是小顶堆**（堆顶为最小值）：
```python
import heapq

heap = []
heapq.heappush(heap, 3)     # push：O(log n)
heapq.heappush(heap, 1)
heapq.heappush(heap, 2)
heap[0]                     # top：查看堆顶（最小值）→ 1
heapq.heappop(heap)         # pop：弹出堆顶 → 1

# 需要大顶堆（每次取最大）时，存入负值即可
max_heap = []
heapq.heappush(max_heap, -5)
big = -heapq.heappop(max_heap)   # 取出时取负还原 → 5

# 已有列表原地建堆：O(n)
nums = [3, 1, 2, 5, 4]
heapq.heapify(nums)

# Top K 问题常用套路：维护大小为 k 的堆
k = 2
topk = nums[:k]
heapq.heapify(topk)
for x in nums[k:]:
    if x > topk[0]:                     # 小顶堆堆顶是当前最小的，比它大则替换
        heapq.heapreplace(topk, x)
# topk 中即为前 k 大的元素
```
应用场景：需要动态获取最值的问题，如 Top K 问题、合并有序序列、Dijkstra 最短路径等。
> 注意：Python 的 `heapq` 在底层用**数组从下标 0 开始**存储完全二叉树（节点 i 的左右孩子是 2i+1、2i+2），且只提供小顶堆。下标起点（0 还是 1）只是写法差异，上浮/下沉的堆调整逻辑与手写版本完全一致。
### 二、栈与队列的扩展应用理论
#### 2.1 互相模拟
栈和队列虽然进出规则相反，但可以用**两个同种结构模拟另一种结构**：
- **两个栈实现队列**：一个栈负责入队，另一个栈负责出队。当出队栈为空时，将入队栈的所有元素依次弹出并压入出队栈——两次 LIFO 抵消后等效于 FIFO。
- **两个队列实现栈**：一个队列为主存储，另一个作为辅助。每次入栈时，先将新元素放入空队列，再把主队列全部移过来，保持新元素始终在队首。

这说明栈和队列在表达能力上是等价的，只是操作方式不同。
#### 2.2 配对与消除
栈的 LIFO 特性天然适合处理**嵌套配对**和**相邻消除**问题：
- **嵌套配对**：左括号入栈，遇到右括号时检查栈顶是否匹配（如括号匹配、HTML 标签解析等）。栈能记住"最近的未匹配项"，天然对应嵌套结构。
- **相邻消除**：逐个扫描元素，与栈顶比较，若满足消除条件则弹出栈顶，否则入栈。这个过程就像"消消乐"，栈顶元素就是最近一个"存活"的元素。

这两种模式的核心在于：**栈能保存历史信息，且总是操作最近的历史**。
#### 2.3 逆波兰表达式（后缀表达式）
通常的数学表达式是中缀表达式，如 `(1+2)*(3+4)`，运算符在两个操作数中间。

逆波兰表达式（后缀表达式）将运算符写在操作数**之后**，如 `1 2 + 3 4 + *`。其核心特点是：
- **不需要括号**确定运算顺序
- **适合用栈求值**：遇到数字入栈，遇到运算符弹出两个数字计算，结果再入栈
- 计算机处理后缀表达式比中缀表达式更高效，无需考虑运算符优先级
#### 2.4 单调栈与单调队列
**单调栈**指栈内元素保持单调递增或递减，通常用于求解**下一个更大/更小元素**问题：
- 入栈时破坏单调性的元素会被弹出，因此每个元素入栈前，栈顶就是它之前最近的大于/小于它的元素
- 典型场景：找数组中每个元素右边第一个比它大的数

**单调队列**指队列内元素保持单调性。与单调栈不同，单调队列通常需要**两端操作**（用 Deque 实现）：
- 队尾入队时保持单调性（破坏单调性的从队尾弹出）
- 队首出队移除过期元素
- 典型场景：固定窗口内的最大值/最小值问题

> 单调栈和单调队列属于**优化技巧**，利用单调性将暴力解法中的 O(n²) 优化到 O(n)。它们本身不是独立的数据结构，而是栈和队列的**维护策略**。
### 三、栈与队列的核心区别

| 特性 | 栈（Stack） | 队列（Queue） | 双端队列（Deque） | 优先级队列（Priority Queue） |
|------|------------|-------------|------------------|------------------------------|
| 数据进出 | LIFO（后进先出） | FIFO（先进先出） | 两端皆可进出 | 按优先级出队 |
| 操作端 | 仅栈顶一端 | 队首出、队尾入 | 队首/队尾均可入、出 | 仅堆顶操作 |
| 遍历 | 不支持 | 不支持 | 不支持 | 不支持（堆无序） |
| 典型应用 | 函数调用栈、括号匹配、表达式求值 | BFS、消息队列、滑动窗口 | 滑动窗口最大值、回文判断 | Top K、Dijkstra、合并有序序列 |
| Python实现 | `list`（或 `deque`） | `collections.deque` | `collections.deque` | `heapq`（小顶堆） |

## 232用栈实现队列
[232. 用栈实现队列](https://leetcode.cn/problems/implement-queue-using-stacks/description/)

请你仅使用两个栈实现先入先出队列。队列应当支持一般队列支持的所有操作（`push`、`pop`、`peek`、`empty`）。

实现 `MyQueue` 类：
- `void push(int x)` 将元素 x 推到队列的末尾
- `int pop()` 从队列的开头移除并返回元素
- `int peek()` 返回队列开头的元素
- `boolean empty()` 如果队列为空，返回 `true`；否则，返回 `false`
说明：
- 你**只能**使用标准的栈操作 —— 也就是只有 `push to top`, `peek/pop from top`, `size`, 和 `is empty` 操作是合法的。
- 你所使用的语言也许不支持栈。你可以使用 list 或者 deque（双端队列）来模拟一个栈，只要是标准的栈操作即可。

**示例 1：**
```
输入：
["MyQueue", "push", "push", "peek", "pop", "empty"]
[[], [1], [2], [], [], []]
输出：
[null, null, null, 1, 1, false]

解释：
MyQueue myQueue = new MyQueue();
myQueue.push(1); // queue is: [1]
myQueue.push(2); // queue is: [1, 2]（最左侧是队列的前端）
myQueue.peek();  // 返回 1
myQueue.pop();   // 返回 1, queue is [2]
myQueue.empty(); // 返回 false
```
**提示：**
- `1 <= x <= 9`
- 最多调用 `100` 次 `push`、`pop`、`peek` 和 `empty`
- 假设所有 `pop` 和 `peek` 调用都是合法的
### 思路

使用两个栈来模拟队列：一个**入栈** `inStack`，一个**出栈** `outStack`。

- **push**：直接压入 `inStack`。
- **pop / peek**：如果 `outStack` 为空，将 `inStack` 中的所有元素依次弹出并压入 `outStack`，这样 `inStack` 的栈底元素就变成了 `outStack` 的栈顶，即队列的队首。然后从 `outStack` 弹出/查看栈顶即可。
- **empty**：两个栈都为空时队列为空。

**复杂度**：每个元素最多被搬运两次（push 进 `inStack` → 转移进 `outStack` → 再弹出），所以 `push`/`pop`/`peek` 均摊 O(1)，空间 O(n)。

### 题解

```python
class MyQueue:
    def __init__(self):
        self.instack = []
        self.outstack = []

    def push(self, x: int) -> None:
        self.instack.append(x)

    def pop(self) -> int:
        if not self.outstack:
            while self.instack:
                self.outstack.append(self.instack.pop())
        return self.outstack.pop()  # 只弹出一个

    def peek(self) -> int:
        if not self.outstack:
            while self.instack:
                self.outstack.append(self.instack.pop())
        return self.outstack[-1]

    def empty(self) -> bool:
        return not self.instack and not self.outstack  # 修正4：两个都为空


# Your MyQueue object will be instantiated and called as such:
# obj = MyQueue()
# obj.push(x)
# param_2 = obj.pop()
# param_3 = obj.peek()
# param_4 = obj.empty()
```

## 225用队列实现栈
[225. 用队列实现栈](https://leetcode.cn/problems/implement-stack-using-queues)

请你仅使用两个队列实现一个后入先出（LIFO）的栈，并支持普通栈的全部四种操作（`push`、`top`、`pop` 和 `empty`）。

实现 `MyStack` 类：

- `void push(int x)` 将元素 x 压入栈顶。
- `int pop()` 移除并返回栈顶元素。
- `int top()` 返回栈顶元素。
- `boolean empty()` 如果栈是空的，返回 `true`；否则，返回 `false`。

注意：

- 你只能使用队列的标准操作 —— 也就是 `push to back`、`peek/pop from front`、`size` 和 `is empty` 这些操作。
- 你所使用的语言也许不支持队列。你可以使用 list 或者 deque（双端队列）来模拟一个队列，只要是标准的队列操作即可。

**示例 1：**

```
输入：
["MyStack", "push", "push", "top", "pop", "empty"]
[[], [1], [2], [], [], []]
输出：
[null, null, null, 2, 2, false]

解释：
MyStack myStack = new MyStack();
myStack.push(1);
myStack.push(2);
myStack.top();   // 返回 2
myStack.pop();   // 返回 2
myStack.empty(); // 返回 False
```

**提示：**

- `1 <= x <= 9`
- 最多调用 `100` 次 `push`、`pop`、`top` 和 `empty`
- 每次调用 `pop` 和 `top` 都保证栈不为空

### 思路

**方法一：两个队列**

用两个队列 `q1` 和 `q2`。每次 push 时，将新元素放入 `q2`，然后将 `q1` 中的所有元素依次出队并放入 `q2`，最后交换 `q1` 和 `q2`。这样 `q1` 的队首始终是栈顶元素。

**方法二：一个队列（更简洁）**

每次 push 时，先入队，然后将新元素之前的所有元素依次出队再入队。这样队首始终是最新 push 的元素（即栈顶）。

**复杂度**：`push` O(n)（要把前面的元素轮转一遍），`pop`/`top`/`empty` O(1)，空间 O(n)。

### 题解

```python
from collections import deque

class MyStack:
    def __init__(self):
        self.q = deque()

    def push(self, x: int) -> None:
        n = len(self.q)
        self.q.append(x)
        # 把新元素之前的元素依次出队再入队，让新元素到队首（即栈顶）
        for _ in range(n):
            self.q.append(self.q.popleft())

    def pop(self) -> int:
        return self.q.popleft()  # 队首就是栈顶

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q


# Your MyStack object will be instantiated and called as such:
# obj = MyStack()
# obj.push(x)
# param_2 = obj.pop()
# param_3 = obj.top()
# param_4 = obj.empty()
```

## 20有效的括号
[20. 有效的括号](https://leetcode.cn/problems/valid-parentheses/description/)

给定一个只包括 `'('`，`')'`，`'{'`，`'}'`，`'['`，`']'` 的字符串 `s`，判断字符串是否有效。

有效字符串需满足：

1. 左括号必须用相同类型的右括号闭合。
2. 左括号必须以正确的顺序闭合。
3. 每个右括号都有一个对应的相同类型的左括号。

**示例 1：**

```
输入：s = "()"
输出：true
```

**示例 2：**

```
输入：s = "()[]{}"
输出：true
```

**示例 3：**

```
输入：s = "(]"
输出：false
```

**示例 4：**

```
输入：s = "([])"
输出：true
```

**示例 5：**

```
输入：s = "([)]"
输出：false
```

**提示：**

- `1 <= s.length <= 10^4`
- `s` 仅由括号 `'()[]{}'` 组成

### 思路

遍历字符串，遇到左括号就压入栈中；遇到右括号时，检查栈顶元素是否是对应的左括号：
- 如果匹配，弹出栈顶元素继续。
- 如果不匹配（或栈为空），直接返回 `false`。

最后检查栈是否为空：空则全部匹配，否则有多余左括号。

**复杂度**：时间 O(n)（每个字符最多入栈、出栈一次），空间 O(n)（最坏情况全是左括号）。

### 题解

```python
class Solution:
    def isValid(self, s: str) -> bool:
        arr = []
        length = len(s)
        if length==0: return True
        if length==1: return False
        for ch in s:
            if ch == '(' or ch == '{' or ch == '[':
                arr.append(ch)
            elif ch == ')':
                if not arr or arr[-1] != '(':
                    return False
                else:arr.pop()

            elif ch == '}':
                if not arr or arr[-1] != '{':
                    return False
                else:arr.pop()
            else:
                if not arr or arr[-1] != '[':
                    return False
                else:arr.pop()
        return len(arr)==0
```

## 1047删除字符串中的所有相邻重复项
[1047. 删除字符串中的所有相邻重复项](https://leetcode.cn/problems/remove-all-adjacent-duplicates-in-string/description/)

给出由小写字母组成的字符串 `s`，**重复项删除操作**会选择两个相邻且相同的字母，并删除它们。

在 `s` 上反复执行重复项删除操作，直到无法继续删除。

在完成所有重复项删除操作后，返回最终的字符串。答案保证唯一。

**示例 1：**

```
输入："abbaca"
输出："ca"
解释：
例如，在 "abbaca" 中，我们可以删除 "bb" 由于两字母相邻且相同，
这是此时唯一可以执行删除操作的重复项。之后我们得到字符串 "aaca"，
其中又只有 "aa" 可以执行重复项删除操作，所以最后的字符串为 "ca"。
```

**示例 2：**

```
输入："azxxzy"
输出："ay"
```

**提示：**

- `1 <= s.length <= 10^5`
- `s` 仅由小写英文字母组成

### 思路

类似"消消乐"，遍历字符串，将字符依次压入栈：
- 当前字符与栈顶字符相同 → 弹出栈顶（消除一对）
- 当前字符与栈顶不同 → 压入栈

最后栈中剩余的字符即为结果，按序取出即可。

**复杂度**：时间 O(n)（每个字符最多入栈、出栈一次），空间 O(n)。

### 题解

```python
class Solution:
    def removeDuplicates(self, s: str) -> str:
        stack = []
        for ch in s:
            if stack and stack[-1] == ch:
                stack.pop()          # 相邻相同，消除一对
            else:
                stack.append(ch)     # 与栈顶不同，入栈
        return ''.join(stack)        # 栈中剩余字符即结果
```

## 150逆波兰表达式求值
[150. 逆波兰表达式求值](https://leetcode.cn/problems/evaluate-reverse-polish-notation/description/)

给你一个字符串数组 `tokens`，表示一个根据[逆波兰表示法](https://zh.wikipedia.org/wiki/%E9%80%86%E6%B3%A2%E5%85%B0%E8%A1%A8%E7%A4%BA%E6%B3%95)表示的算术表达式。

请你计算该表达式。返回一个表示表达式值的整数。

注意：

- 有效的运算符为 `'+'`、`'-'`、`'*'` 和 `'/'`。
- 每个操作数（运算对象）都可以是一个整数或者另一个表达式。
- 两个整数之间的除法总是**向零截断**。
- 表达式中不含除零运算。
- 输入是一个根据逆波兰表示法表示的算术表达式。
- 答案及所有中间计算结果可以用 **32 位**整数表示。

**示例 1：**

```
输入：tokens = ["2","1","+","3","*"]
输出：9
解释：该算式转化为常见的中缀算术表达式为：((2 + 1) * 3) = 9
```

**示例 2：**

```
输入：tokens = ["4","13","5","/","+"]
输出：6
解释：该算式转化为常见的中缀算术表达式为：(4 + (13 / 5)) = 6
```

**示例 3：**

```
输入：tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
输出：22
解释：
((10 * (6 / ((9 + 3) * -11))) + 17) + 5
= ((10 * (6 / (12 * -11))) + 17) + 5
= ((10 * (6 / -132)) + 17) + 5
= ((10 * 0) + 17) + 5
= (0 + 17) + 5
= 17 + 5
= 22
```

**提示：**

- `1 <= tokens.length <= 10^4`
- `tokens[i]` 是一个运算符（`"+"`、`"-"`、`"*"` 或 `"/"`），或是在范围 `[-200, 200]` 内的一个整数

### 思路

遍历 tokens：
- 遇到数字 → 压入栈
- 遇到运算符 → 弹出栈顶两个数字（注意顺序：先弹出的是右操作数，后弹出的是左操作数），计算结果后压入栈

最终栈中唯一元素即为结果。

**复杂度**：时间 O(n)，空间 O(n)。

> Python 注意：`a // b` 是向下取整（负数除法会出错），本题除法要求**向零截断**，应写 `int(a / b)`。

### 题解

```python
class Solution:
    def evalRPN(self, tokens: List[str]) -> int:
        stack = []
        for token in tokens:
            if token in {'+', '-', '*', '/'}:   # 运算符
                b = stack.pop()                 # 右操作数（后弹出的是右边）
                a = stack.pop()                 # 左操作数
                if token == '+':
                    stack.append(a + b)
                elif token == '-':
                    stack.append(a - b)
                elif token == '*':
                    stack.append(a * b)
                else:
                    stack.append(int(a / b))    # 向零截断
            else:
                stack.append(int(token))        # 数字入栈
        return stack[0]
```

## 239滑动窗口最大值
[239. 滑动窗口最大值](https://leetcode.cn/problems/sliding-window-maximum/)

给你一个整数数组 `nums`，有一个大小为 `k` 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 `k` 个数字。滑动窗口每次只向右移动一位。

返回 *滑动窗口中的最大值*。

**示例 1：**

```
输入：nums = [1,3,-1,-3,5,3,6,7], k = 3
输出：[3,3,5,5,6,7]
解释：
滑动窗口的位置                最大值
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
```

**示例 2：**

```
输入：nums = [1], k = 1
输出：[1]
```

**提示：**

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `1 <= k <= nums.length`

### 思路

使用**单调队列**（递减）。队列中存储元素**下标**，保证队首始终是当前窗口的最大值下标。

- 入队时，从队尾移除所有小于等于当前元素的元素（它们不可能是最大值），再加入当前元素。
- 当队首下标超出窗口范围时（`<= i - k`），从队首移除。
- 当窗口形成后（`i >= k - 1`），队首元素即为当前窗口最大值。

**复杂度**：每个下标最多入队、出队一次，时间 O(n)，空间 O(k)（队列最多存 k 个下标）。

暴力做法是每个窗口都扫一遍求最大值，复杂度 O(nk)。 但窗口滑动时，很多元素其实“永远没机会”成为最大值。

比如当前元素是 5，它前面有个更早进入窗口的 3：

5 比 3 大； 5 比 3 更晚过期；

所以这个 3 以后永远不可能成为窗口最大值，可以立刻丢掉。

这就是单调队列的核心：

新来的元素如果更大，就把前面又小又旧的候选全部淘汰。

可以记一个口诀：

入队前，从后往前淘汰小的；入队后，从前往后淘汰过期的；窗口满了，队首就是答案。

### 题解

```python
from collections import deque

class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        dq = deque()          # 单调递减队列，存元素下标
        res = []
        for i, x in enumerate(nums):
            # 队尾所有 <= 当前值的下标出队（它们不可能是最大值）
            while dq and nums[dq[-1]] <= x:
                dq.pop()
            dq.append(i)
            # 移除超出窗口范围的下标
            if dq[0] <= i - k:
                dq.popleft()
            # 窗口形成后，队首即当前窗口最大值
            if i >= k - 1:
                res.append(nums[dq[0]])
        return res
```

## 347前k个高频元素
[347. 前k个高频元素](https://leetcode.cn/problems/top-k-frequent-elements/)

给你一个整数数组 `nums` 和一个整数 `k`，请你返回其中出现频率前 `k` 高的元素。你可以按**任意顺序**返回答案。

**示例 1：**

```
输入: nums = [1,1,1,2,2,3], k = 2
输出: [1,2]
```

**示例 2：**

```
输入: nums = [1], k = 1
输出: [1]
```

**示例 3：**

```
输入: nums = [1,2,1,2,1,2,3,1,3,2], k = 2
输出: [1,2]
```

**提示：**

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `k` 的取值范围是 `[1, 数组中不重复元素的个数]`
- 题目数据保证答案唯一，换句话说，数组中前 `k` 个高频元素的集合是唯一的

**进阶：** 你所设计算法的时间复杂度**必须**优于 `O(n log n)`，其中 `n` 是数组大小。

### 思路

1. **统计频率**：用哈希表（Python 用 `dict` 手写统计，或 `collections.Counter`）。
2. **建桶**：`bucket[freq]` 存放出现 `freq` 次的所有元素，下标即频率。最大频率不超过 `len(nums)`，所以桶数组长度取 `len(nums) + 1`。
3. **从后往前扫桶**：频率高的先取，取够 `k` 个即返回（题目保证答案唯一，桶内顺序无所谓）。

时间复杂度 `O(n)`，优于 `O(n log n)`，也优于小顶堆的 `O(n log k)`。

### 题解

```python
class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        # 1. 手工统计频率
        freq = {}
        for num in nums:
            if num in freq:
                freq[num] += 1   # 修正：用 num 而不是 i
            else:
                freq[num] = 1    # 修正：用 num 而不是 i

        # 2. 建桶（长度 = nums长度+1，因为最大频率不超过 len(nums)）
        bucket = [[] for _ in range(len(nums) + 1)]
        for num, count in freq.items():   # 修正：英文逗号，且改名 count 避免冲突
            bucket[count].append(num)

        # 3. 从后往前取
        res = []
        for i in range(len(bucket) - 1, -1, -1):   # 修正：用 len(bucket)-1
            if bucket[i]:
                res.extend(bucket[i])
                if len(res) >= k:      # 更干脆的截断
                    return res[:k]
        return res
```
