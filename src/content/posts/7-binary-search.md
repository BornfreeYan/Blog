---
title: Leetcode二分查找合集
date: 2026-12-04
tags:
  - Leetcode
categories:
  - CS
cover: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG15ELJLHMLrmg31OqBMYYnseHHs3TGW_5GZmgS1cX8fiUQ2obHF2C9fQ&s=10
summary: 本篇是二分查找的leetcode合集，当前都是hot100的题目
draft: false
---

| 题型分类 | 题目 |
| --- | --- |
| 二分查找 | [35 搜索插入位置](#35搜索插入位置) |
| 二分查找 | [74 搜索二维矩阵](#74搜索二维矩阵) |
| 二分边界 | [34 在排序数组中查找元素的第一个和最后一个位置](#34在排序数组中查找元素的第一个和最后一个位置) |
| 旋转数组 | [33 搜索旋转排序数组](#33搜索旋转排序数组) |
| 旋转数组 | [153 寻找旋转排序数组中的最小值](#153寻找旋转排序数组中的最小值) |
| 划分数组 | [4 寻找两个正序数组的中位数](#4寻找两个正序数组的中位数) |

## 35搜索插入位置
[35搜索插入位置](https://leetcode.cn/problems/search-insert-position/description/)

给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。

请必须使用时间复杂度为 O(log n) 的算法。

示例 1:

输入: nums = [1,3,5,6], target = 5

输出: 2

示例 2:

输入: nums = [1,3,5,6], target = 2

输出: 1

示例 3:

输入: nums = [1,3,5,6], target = 7

输出: 4
### 思路
用的是左闭右开区间 [left, right)，表示“target 可能插入的位置范围”。

循环中：

nums[middle] == target：直接返回。

nums[middle] < target：说明 middle 及左边都不可能是插入点，插入点一定在右边，所以 left = middle + 1。

nums[middle] > target：说明插入点不会超过 middle，而 middle 本身可能是插入位置，所以 right = middle，不能写 middle - 1。

循环结束条件是 left == right，此时区间 [left, right) 为空。这个 left 就是第一个大于等于 target 的位置，也就是 target 应该插入的位置。
### 题解
```python
class Solution:
    def searchInsert(self, nums: list[int], target: int) -> int:
        # 左右指针，左闭右开
        left,right = 0,len(nums)
        while left<right:
            middle = (left + right) // 2
            if nums[middle]==target:
                return middle
            elif nums[middle]>target:
                right = middle
            else:
                left = middle+1
        return left
```

## 74搜索二维矩阵
[74搜索二维矩阵](https://leetcode.cn/problems/search-a-2d-matrix/description/)

给你一个满足下述两条属性的 m x n 整数矩阵：

- 每行中的整数从左到右按非严格递增顺序排列。

- 每行的第一个整数大于前一行的最后一个整数。

给你一个整数 target ，如果 target 在矩阵中，返回 true ；否则，返回 false 。

你必须编写一个时间复杂度为 O(log(m * n)) 的解决方案。

示例 1：
![](https://assets.leetcode.com/uploads/2020/10/05/mat.jpg)
输入：matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3

输出：true

示例 2：
![](https://assets.leetcode.cn/aliyun-lc-upload/uploads/2020/11/25/mat2.jpg)
输入：matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13

输出：false
### 思路
从左到右，从上到下递增，整体上来说，把矩阵按行展开后是一个有序的一维数组，所以说可以二分。但比如说用 Python 的列表推导式转换成一维列表，是会额外花 O(M*N) 的时间和空间，就达不到题目的要求了。所以说转一维只能作为思想上的模拟。我们不应该构造新数组。
而是：
- 把矩阵看成下标从 0 到 m*n-1 的有序数组。m和n都是可以用len算出来的。
- 二分时拿到虚拟下标 mid 后，想办法用 mid 算出它在二维矩阵中的行和列。
- 想想：一行有 n 个元素时，mid // n 是行数， mid % n 是列数
- 这样每次访问是 O(1)，总时间就是 O(log(m*n))，空间 O(1)。
### 题解
```python
class Solution:
    def searchMatrix(self, matrix: list[list[int]], target: int) -> bool:
        m = len(matrix)
        n = len(matrix[0])
        left = 0
        right = n*m-1
        while left<right:
            mid = (left + right) // 2
            # 把mid转为i行j列
            i = mid // n
            j = mid % n
            if matrix[i][j] == target:
                return True
            elif matrix[i][j] > target:
                right = mid
            else:
                left = mid+1
        # 退出时left=right但是没有检查，可能漏掉答案
        i = left // n
        j = left % n
        return matrix[i][j] == target
```
## 34在排序数组中查找元素的第一个和最后一个位置
[34在排序数组中查找元素的第一个和最后一个位置](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/description/)

给你一个按照非递减顺序排列的整数数组 nums，和一个目标值 target。请你找出给定目标值在数组中的开始位置和结束位置。

如果数组中不存在目标值 target，返回 [-1, -1]。

你必须设计并实现时间复杂度为 O(log n) 的算法解决此问题。

示例 1：

输入：nums = [5,7,7,8,8,10], target = 8

输出：[3,4]

示例 2：

输入：nums = [5,7,7,8,8,10], target = 6

输出：[-1,-1]

示例 3：

输入：nums = [], target = 0

输出：[-1,-1]
### 思路
二分不只用来找“等于”，更常用来找“第一个满足条件的位置”。

把问题拆成两个“边界问题”
- 左边界：找第一个 >= target 的位置。
- 右边界：找第一个 > target 的位置，再减 1(左闭右开 本篇一直是这个原则)。

这两个都是“找第一个满足某条件的位置”，是二分的经典变体。

- 找左边界时，nums[mid] == target 怎么办？不要 return。因为左边可能还有更早的 target，所以你要把区间往左收，即 right = mid（注意不是 mid - 1，因为 mid 本身可能就是答案）。
- 同理找右边界时，nums[mid] == target 说明右边可能还有，要往右收，即 left = mid + 1，最后 left - 1 就是最后一个 target。

边界和循环结束：用左闭右开 [left, right)，循环 while left < right，退出时 left 就是“第一个满足条件的位置”。这样左边界直接就是 left；右边界用“第一个 > target 的位置减 1”。

最后，怎么判断 target 不存在？找完左边界后，检查 left 是否越界，以及 nums[left] != target。如果不等，说明 target 根本不存在，直接返回 [-1, -1]。
### 题解
```python
class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        n = len(nums)

        # 第一个 >= target 的位置
        def first_ge(t):
            left, right = 0, n
            while left < right:
                mid = (left + right) // 2
                if nums[mid] < t:
                    left = mid + 1
                else:               # nums[mid] >= t
                    right = mid
            return left

        # 第一个 > target 的位置
        def first_gt(t):
            left, right = 0, n
            while left < right:
                mid = (left + right) // 2
                if nums[mid] <= t:
                    left = mid + 1
                else:               # nums[mid] > t
                    right = mid
            return left

        left = first_ge(target)
        if left == n or nums[left] != target:
            return [-1, -1]
        right = first_gt(target) - 1
        return [left, right]
```
## 33搜索旋转排序数组
[33搜索旋转排序数组](https://leetcode.cn/problems/search-in-rotated-sorted-array/description/)

整数数组 nums 按升序排列，数组中的值互不相同 。

在传递给函数之前，nums 在预先未知的某个下标 k（0 <= k < nums.length）上进行了 向左旋转，使数组变为 [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]（下标 从 0 开始 计数）。例如， [0,1,2,4,5,6,7] 下标 3 上向左旋转后可能变为 [4,5,6,7,0,1,2] 。

给你**旋转后**的数组 nums 和一个整数 target ，如果 nums 中存在这个目标值 target ，则返回它的下标，否则返回 -1 。

你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。

示例 1：

输入：nums = [4,5,6,7,0,1,2], target = 0

输出：4

示例 2：

输入：nums = [4,5,6,7,0,1,2], target = 3

输出：-1

示例 3：

输入：nums = [1], target = 0

输出：-1

### 思路
nums[mid] 把区间分成两半，**必然有一半是有序的**。你只要判断哪一半有序，再看 target 是否落在有序那一半的范围内：
- 如果落在有序半边 → 去那边找；
- 否则 → 去无序半边找。
### 题解
```python
class Solution:
    def search(self, nums: list[int], target: int) -> int:
        left, right = 0, len(nums)
        while left < right:
            mid = (left + right) // 2

            if nums[mid] == target:
                return mid

            if nums[left] <= nums[mid]:
                # 左半 [left, mid] 有序
                if nums[left] <= target < nums[mid]:
                    right = mid          # target 在有序左半
                else:
                    left = mid + 1       # 去右半继续找
            else:
                # 右半 [mid, right-1] 有序
                if nums[mid] < target <= nums[right - 1]:
                    left = mid + 1       # target 在有序右半
                else:
                    right = mid          # 去左半继续找

        return -1
```
## 153寻找旋转排序数组中的最小值
[153寻找旋转排序数组中的最小值](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/description/)

已知一个长度为 n 的数组，预先按照升序排列，经由 1 到 n 次 旋转 后，得到输入数组。例如，原数组 nums = [0,1,2,4,5,6,7] 在变化后可能得到：
- 若旋转 4 次，则可以得到 [4,5,6,7,0,1,2]
- 若旋转 7 次，则可以得到 [0,1,2,4,5,6,7]
- 注意，数组 [a[0], a[1], a[2], ..., a[n-1]] 旋转一次 的结果为数组 [a[n-1], a[0], a[1], a[2], ..., a[n-2]] 。

给你一个元素值 互不相同 的数组 nums ，它原来是一个升序排列的数组，并按上述情形进行了多次旋转。请你找出并返回数组中的**最小元素**。

你必须设计一个时间复杂度为 O(log n) 的算法解决此问题。

示例 1：
```
输入：nums = [3,4,5,1,2]
输出：1
解释：原数组为 [1,2,3,4,5] ，旋转 3 次得到输入数组。
```
示例 2：
```
输入：nums = [4,5,6,7,0,1,2]
输出：0
解释：原数组为 [0,1,2,4,5,6,7] ，旋转 4 次得到输入数组。
```
示例 3：
```
输入：nums = [11,13,15,17]
输出：11
解释：原数组为 [11,13,15,17] ，旋转 4 次得到输入数组。
```
### 思路
这题就是[前面的34题](#34在排序数组中查找元素的第一个和最后一个位置)的变体，更简单一些。

不过比较对象要变：

和 right 比就清晰了：
- nums[mid] > nums[right]：说明 mid 在左段（大数段），最小值一定在 mid 右边，所以 left = mid + 1。
- nums[mid] <= nums[right]：说明 mid 在右段（小数段），最小值在 mid 或它左边，所以 right = mid（注意不是 mid - 1，mid 本身可能是答案）。
- 循环用 while left < right，退出时 left == right，nums[left] 就是最小值。
### 题解
这题是个例外，需要左闭右闭
```python
class Solution:
    def findMin(self, nums: list[int]) -> int:
        left,right = 0,len(nums)-1
        while left<right:
            mid = (left+right)//2
            if nums[mid]>nums[right]:
                # 最小值在mid右边，[mid,right]无序
                left = mid+1
            else:
                # 最小值在mid左边或者mid本身，[mid,right]有序
                right = mid
        return nums[left]
```
## 4寻找两个正序数组的中位数
[4寻找两个正序数组的中位数](https://leetcode.cn/problems/median-of-two-sorted-arrays/description/)

给定两个大小分别为 m 和 n 的正序（从小到大）数组 nums1 和 nums2。请你找出并返回这两个正序数组的中位数 。

算法的时间复杂度应该为 O(log (m+n)) 。

示例 1：
```
输入：nums1 = [1,3], nums2 = [2]
输出：2.00000
解释：合并数组 = [1,2,3] ，中位数 2
```
示例 2：
```
输入：nums1 = [1,2], nums2 = [3,4]
输出：2.50000
解释：合并数组 = [1,2,3,4] ，中位数 (2 + 3) / 2 = 2.5
```
### 思路
hard题，暂不打算做。
### 题解
```python
class Solution:
    def findMedianSortedArrays(self, nums1: list[int], nums2: list[int]) -> float:
        # 保证 nums1 是较短的数组，减少二分范围，简化边界
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1

        m, n = len(nums1), len(nums2)
        # 左半部分应有的元素个数（奇数时中位数算在左边）
        total_left = (m + n + 1) // 2

        # 在 nums1 上二分切割位置 i，范围 [0, m]
        left, right = 0, m

        while left <= right:
            # i：nums1 左边切几个；j：nums2 左边切几个
            i = (left + right) // 2
            j = total_left - i

            # 四个边界值，越界时用正负无穷代替
            A_left  = nums1[i - 1] if i > 0 else float('-inf')
            A_right = nums1[i]     if i < m else float('inf')
            B_left  = nums2[j - 1] if j > 0 else float('-inf')
            B_right = nums2[j]     if j < n else float('inf')

            if A_left > B_right:
                # nums1 左边切多了，i 减小
                right = i - 1
            elif B_left > A_right:
                # nums1 左边切少了，i 增大
                left = i + 1
            else:
                # 分割线正确
                if (m + n) % 2 == 1:
                    # 总长度奇数，中位数是左半最大值
                    return max(A_left, B_left)
                else:
                    # 总长度偶数，中位数是左半最大和右半最小的平均
                    return (max(A_left, B_left) + min(A_right, B_right)) / 2
```