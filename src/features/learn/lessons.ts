import { programmingBasics } from "./content/programming-basics";
import { queues } from "./content/queues";
import { recursion } from "./content/recursion";
import { trees } from "./content/trees";
import { stacks } from "./content/stacks";
import { dynamicProgramming } from "./content/dynamic-programming";
import { graphs } from "./content/graphs";
import { linkedLists } from "./content/linked-lists";
import { sorting } from "./content/sorting";
import { strings } from "./content/strings";

export const languages = ["Python", "Java", "C++", "C"] as const;
export type Language = (typeof languages)[number];
export type Problem = { level: "Easy" | "Medium" | "Hard"; title: string; statement: string; format?: string; example: string; approach: string; complexity: string; solution: Record<Language, string> };
export type Algorithm = { name: string; steps: string; complexity: string; code: Record<Language, string> };
export type Lesson = { algorithms?: Algorithm[]; theory: [string, string][]; exampleTitle: string; code: Record<Language, string>; problems: Problem[] };

export const lessons: Record<string, Lesson> = {
  "programming-basics": programmingBasics,
  strings,
  sorting,
  recursion,
  stacks,
  trees,
  graphs,
  "dynamic-programming": dynamicProgramming,
  queues,
  "linked-lists": linkedLists,
  arrays: {
    theory: [
      ["What is it?", "An array stores elements in a contiguous block, each reached by an index starting at 0."],
      ["Why use it?", "Any element can be read directly, and neighbouring elements are fast for the CPU to load."],
      ["When to use it?", "When you need ordered data and frequent access by position, with few insertions in the middle."],
      ["How it works", "The address of element i is the start address plus i times the element size."],
      ["Time complexity", "Access O(1). Search O(n). Insert or delete in the middle O(n). Append to a dynamic array: amortised O(1)."],
      ["Space complexity", "O(n) for n elements."],
    ],
    exampleTitle: "Find the largest value in a non-empty array",
    code: {
      Python: `def largest(a):
    best = a[0]
    for x in a:
        if x > best:
            best = x
    return best`,
      Java: `static int largest(int[] a) {
    int best = a[0];
    for (int x : a) {
        if (x > best) best = x;
    }
    return best;
}`,
      "C++": `int largest(const std::vector<int>& a) {
    int best = a[0];
    for (int x : a) {
        if (x > best) best = x;
    }
    return best;
}`,
      C: `int largest(const int a[], int n) {
    int best = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > best) best = a[i];
    }
    return best;
}`,
    },
    problems: [
      { level: "Easy", title: "Running sum", statement: "Return an array where position i holds the sum of the first i + 1 values.", example: "Input: [1, 2, 3]  Output: [1, 3, 6]", approach: "Keep one total and record it after each value.", complexity: "Time O(n), extra space O(n) for the output", solution: {
        Python: `def running_sum(a):
    total, out = 0, []
    for x in a:
        total += x
        out.append(total)
    return out`,
        Java: `static int[] runningSum(int[] a) {
    int[] out = new int[a.length];
    int total = 0;
    for (int i = 0; i < a.length; i++) {
        total += a[i];
        out[i] = total;
    }
    return out;
}`,
        "C++": `#include <vector>

std::vector<int> runningSum(const std::vector<int>& a) {
    std::vector<int> out;
    int total = 0;
    for (int x : a) {
        total += x;
        out.push_back(total);
    }
    return out;
}`,
        C: `// The caller provides out, with room for n values.
void running_sum(const int a[], int n, int out[]) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        out[i] = total;
    }
}`,
      } },
      { level: "Medium", title: "Maximum subarray", statement: "Find the largest sum of any non-empty contiguous part of the array.", example: "Input: [-2, 1, -3, 4, -1, 2]  Output: 5", approach: "At each value, either extend the previous subarray or start again here (Kadane’s algorithm).", complexity: "Time O(n), space O(1)", solution: {
        Python: `def max_subarray(a):
    best = current = a[0]
    for x in a[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best`,
        Java: `static int maxSubarray(int[] a) {
    int best = a[0], current = a[0];
    for (int i = 1; i < a.length; i++) {
        current = Math.max(a[i], current + a[i]);
        best = Math.max(best, current);
    }
    return best;
}`,
        "C++": `#include <algorithm>
#include <cstddef>
#include <vector>

int maxSubarray(const std::vector<int>& a) {
    int best = a[0], current = a[0];
    for (std::size_t i = 1; i < a.size(); i++) {
        current = std::max(a[i], current + a[i]);
        best = std::max(best, current);
    }
    return best;
}`,
        C: `int max_subarray(const int a[], int n) {
    int best = a[0], current = a[0];
    for (int i = 1; i < n; i++) {
        current = current + a[i] > a[i] ? current + a[i] : a[i];
        if (current > best) best = current;
    }
    return best;
}`,
      } },
      { level: "Hard", title: "Trapping rain water", statement: "Given non-negative bar heights of width 1, find how much water they trap.", example: "Input: [4, 2, 0, 3, 2, 5]  Output: 9", approach: "Move two pointers inward. The side with the lower wall is safe to settle, because its water level is already fixed.", complexity: "Time O(n), space O(1)", solution: {
        Python: `def trap(h):
    l, r = 0, len(h) - 1
    left = right = water = 0
    while l < r:
        if h[l] < h[r]:
            left = max(left, h[l])
            water += left - h[l]
            l += 1
        else:
            right = max(right, h[r])
            water += right - h[r]
            r -= 1
    return water`,
        Java: `static int trap(int[] h) {
    int l = 0, r = h.length - 1;
    int left = 0, right = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            left = Math.max(left, h[l]);
            water += left - h[l];
            l++;
        } else {
            right = Math.max(right, h[r]);
            water += right - h[r];
            r--;
        }
    }
    return water;
}`,
        "C++": `#include <algorithm>
#include <vector>

int trap(const std::vector<int>& h) {
    int l = 0, r = static_cast<int>(h.size()) - 1;
    int left = 0, right = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            left = std::max(left, h[l]);
            water += left - h[l];
            l++;
        } else {
            right = std::max(right, h[r]);
            water += right - h[r];
            r--;
        }
    }
    return water;
}`,
        C: `int trap(const int h[], int n) {
    int l = 0, r = n - 1;
    int left = 0, right = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            if (h[l] > left) left = h[l];
            water += left - h[l];
            l++;
        } else {
            if (h[r] > right) right = h[r];
            water += right - h[r];
            r--;
        }
    }
    return water;
}`,
      } },
    ],
  },
  searching: {
    theory: [
      ["What is it?", "Finding a value or position in a collection. Linear search checks each item; binary search halves a sorted range."],
      ["Why use it?", "Binary search needs about 20 checks for a million sorted items."],
      ["When to use it?", "Linear search for unsorted data. Binary search for sorted data, or answers that flip from no to yes only once."],
      ["How it works", "Compare the middle item with the target and discard the half that cannot contain it."],
      ["Time complexity", "Linear O(n). Binary O(log n)."],
      ["Space complexity", "O(1) for both when written with loops."],
    ],
    exampleTitle: "Binary search in a sorted array",
    code: {
      Python: `def search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      Java: `static int search(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      "C++": `int search(const std::vector<int>& a, int target) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
      C: `int search(const int a[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    },
    problems: [
      { level: "Easy", title: "Linear search", statement: "Return the first index of the target, or -1.", example: "Input: [7, 3, 9], 9  Output: 2", approach: "Check items from left to right.", complexity: "Time O(n), space O(1)", solution: {
        Python: `def find(a, target):
    for i, x in enumerate(a):
        if x == target:
            return i
    return -1`,
        Java: `static int find(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}`,
        "C++": `#include <vector>

int find(const std::vector<int>& a, int target) {
    for (int i = 0; i < static_cast<int>(a.size()); i++) {
        if (a[i] == target) return i;
    }
    return -1;
}`,
        C: `int find(const int a[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}`,
      } },
      { level: "Medium", title: "First occurrence", statement: "In a sorted array with duplicates, return the first index of the target, or -1.", example: "Input: [1, 2, 2, 2, 5], 2  Output: 1", approach: "Binary search for the first value that is not smaller than the target.", complexity: "Time O(log n), space O(1)", solution: {
        Python: `def first(a, target):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo if lo < len(a) and a[lo] == target else -1`,
        Java: `static int firstOccurrence(int[] a, int target) {
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo < a.length && a[lo] == target ? lo : -1;
}`,
        "C++": `#include <vector>

int firstOccurrence(const std::vector<int>& a, int target) {
    int n = static_cast<int>(a.size());
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo < n && a[lo] == target ? lo : -1;
}`,
        C: `int first_occurrence(const int a[], int n, int target) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo < n && a[lo] == target ? lo : -1;
}`,
      } },
      { level: "Hard", title: "Split array, smallest largest sum", statement: "Split non-negative integers into at most k contiguous parts so that the largest part sum is as small as possible.", example: "Input: [7, 2, 5, 10, 8], k = 2  Output: 18", approach: "Binary search the limit. For each limit, greedily count the parts needed.", complexity: "Time O(n log S), where S is the total sum; space O(1)", solution: {
        Python: `def split(a, k):
    lo, hi = max(a), sum(a)
    while lo < hi:
        limit = (lo + hi) // 2
        parts, total = 1, 0
        for x in a:
            if total + x > limit:
                parts, total = parts + 1, 0
            total += x
        if parts <= k:
            hi = limit
        else:
            lo = limit + 1
    return lo`,
        Java: `static long splitArray(int[] a, int k) {
    int n = a.length;
    long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        lo = Math.max(lo, a[i]);
        hi += a[i];
    }
    while (lo < hi) {
        long limit = lo + (hi - lo) / 2;
        long total = 0;
        int parts = 1;
        for (int i = 0; i < n; i++) {
            if (total + a[i] > limit) {
                parts++;
                total = 0;
            }
            total += a[i];
        }
        if (parts <= k) hi = limit;
        else lo = limit + 1;
    }
    return lo;
}`,
        "C++": `#include <vector>

long long splitArray(const std::vector<int>& a, int k) {
    int n = static_cast<int>(a.size());
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > lo) lo = a[i];
        hi += a[i];
    }
    while (lo < hi) {
        long long limit = lo + (hi - lo) / 2;
        long long total = 0;
        int parts = 1;
        for (int i = 0; i < n; i++) {
            if (total + a[i] > limit) {
                parts++;
                total = 0;
            }
            total += a[i];
        }
        if (parts <= k) hi = limit;
        else lo = limit + 1;
    }
    return lo;
}`,
        C: `long long split_array(const int a[], int n, int k) {
    long long lo = 0, hi = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > lo) lo = a[i];
        hi += a[i];
    }
    while (lo < hi) {
        long long limit = lo + (hi - lo) / 2;
        long long total = 0;
        int parts = 1;
        for (int i = 0; i < n; i++) {
            if (total + a[i] > limit) {
                parts++;
                total = 0;
            }
            total += a[i];
        }
        if (parts <= k) hi = limit;
        else lo = limit + 1;
    }
    return lo;
}`,
      } },
    ],
  },
};
