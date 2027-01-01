import type { Language, Lesson } from "../lessons";

// Java, C++ and C share loop syntax, so each body is written once and only signatures vary.
const dialects = {
  Java: { s: "static ", arr: "int[]", n: "", len: "    int n = a.length;\n", long: "long", tmp: "    int[] tmp = new int[a.length];\n", free: "", top: "", snake: false },
  "C++": { s: "", arr: "std::vector<int>&", n: "", len: "    int n = static_cast<int>(a.size());\n", long: "long long", tmp: "    std::vector<int> tmp(a.size());\n", free: "", top: "#include <utility>\n#include <vector>\n\n", snake: false },
  C: { s: "", arr: "int*", n: ", int n", len: "", long: "long long", tmp: "    int *tmp = malloc((n + 1) * sizeof *tmp);\n    if (!tmp) exit(1);\n", free: "    free(tmp);\n", top: "#include <stdlib.h>\n\n", snake: true },
};
type D = (typeof dialects)["C"] & { f: (name: string) => string };
function make(python: string, render: (d: D) => string): Record<Language, string> {
  const build = (d: (typeof dialects)["C"]) =>
    d.top + render({ ...d, f: (x) => (d.snake ? x.replace(/[A-Z]/g, (c) => "_" + c.toLowerCase()) : x) });
  return { Python: python, Java: build(dialects.Java), "C++": build(dialects["C++"]), C: build(dialects.C) };
}
// A plain in-place sort: one function, body shared.
const simple = (name: string, python: string, body: string) =>
  make(python, (d) => `${d.s}void ${d.f(name)}(${d.arr} a${d.n}) {\n${d.len}${body}\n}`);

export const sorting: Lesson = {
  theory: [
    ["What is it?", "Arranging items in a defined order, such as smallest to largest."],
    ["Why use it?", "Sorted data allows binary search and makes duplicates and close values sit together."],
    ["When to use it?", "Use your language’s built-in sort in real programs. Learn these algorithms to understand the trade-offs."],
    ["How it works", "Most sorts compare and move elements. Counting sort instead counts each value. A sort is stable if equal items keep their original order."],
    ["Time complexity", "Comparison sorts need at least O(n log n) comparisons in the worst case. Each algorithm’s costs are listed below."],
    ["Space complexity", "In-place sorts use little extra memory; merge and counting sort trade memory for speed."],
  ],
  exampleTitle: "Using the built-in sort",
  code: {
    Python: `def sort_values(a):
    a.sort()`,
    Java: `static void sortValues(int[] a) {
    java.util.Arrays.sort(a);
}`,
    "C++": `#include <algorithm>
#include <vector>

void sortValues(std::vector<int>& a) {
    std::sort(a.begin(), a.end());
}`,
    C: `#include <stdlib.h>

static int compare(const void *x, const void *y) {
    int a = *(const int *) x, b = *(const int *) y;
    return (a > b) - (a < b);
}

void sort_values(int a[], int n) {
    qsort(a, n, sizeof a[0], compare);
}`,
  },
  algorithms: [
    {
      name: "Bubble Sort", steps: "1. Compare neighbours and swap those out of order.\n2. Each pass moves the largest remaining value to the end.\n3. Stop early if a pass makes no swap.",
      complexity: "Best O(n), average O(n²), worst O(n²). Space O(1). Stable.",
      code: simple("bubbleSort", `def bubble_sort(a):
    for end in range(len(a) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        if not swapped:
            break`, `    for (int end = n - 1; end > 0; end--) {
        int swapped = 0;
        for (int i = 0; i < end; i++) {
            if (a[i] > a[i + 1]) {
                int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
                swapped = 1;
            }
        }
        if (swapped == 0) break;
    }`),
    },
    {
      name: "Selection Sort", steps: "1. Find the smallest value in the unsorted part.\n2. Swap it into the first unsorted position.\n3. Repeat from the next position.",
      complexity: "Best, average and worst O(n²). Space O(1). Not stable.",
      code: simple("selectionSort", `def selection_sort(a):
    for i in range(len(a)):
        low = i
        for j in range(i + 1, len(a)):
            if a[j] < a[low]:
                low = j
        a[i], a[low] = a[low], a[i]`, `    for (int i = 0; i < n; i++) {
        int low = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[low]) low = j;
        }
        int t = a[i]; a[i] = a[low]; a[low] = t;
    }`),
    },
    {
      name: "Insertion Sort", steps: "1. Treat the left side as sorted.\n2. Take the next value.\n3. Shift larger values right and insert it. Good for small or nearly sorted data.",
      complexity: "Best O(n), average O(n²), worst O(n²). Space O(1). Stable.",
      code: simple("insertionSort", `def insertion_sort(a):
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x`, `    for (int i = 1; i < n; i++) {
        int x = a[i], j = i - 1;
        while (j >= 0 && a[j] > x) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = x;
    }`),
    },
    {
      name: "Merge Sort", steps: "1. Split the range into halves.\n2. Sort each half recursively.\n3. Merge them by repeatedly taking the smaller front value.",
      complexity: "Best, average and worst O(n log n). Space O(n). Stable.",
      code: make(`def merge_sort(a):
    if len(a) < 2:
        return
    mid = len(a) // 2
    left, right = a[:mid], a[mid:]
    merge_sort(left)
    merge_sort(right)
    i = j = 0
    for k in range(len(a)):
        if j == len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]
            i += 1
        else:
            a[k] = right[j]
            j += 1`, (d) => `${d.s}void ${d.f("sortRange")}(${d.arr} a, ${d.arr} tmp, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    ${d.f("sortRange")}(a, tmp, lo, mid);
    ${d.f("sortRange")}(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1;
    for (int k = lo; k <= hi; k++) {
        if (j > hi || (i <= mid && a[i] <= a[j])) tmp[k] = a[i++];
        else tmp[k] = a[j++];
    }
    for (int k = lo; k <= hi; k++) a[k] = tmp[k];
}

${d.s}void ${d.f("mergeSort")}(${d.arr} a${d.n}) {
${d.len}${d.tmp}    ${d.f("sortRange")}(a, tmp, 0, n - 1);
${d.free}}`),
    },
    {
      name: "Quick Sort", steps: "1. Pick the middle value as pivot.\n2. Move smaller values left and larger values right.\n3. Sort the two parts recursively.",
      complexity: "Best and average O(n log n), worst O(n²). Stack space O(log n) on average, O(n) worst. Not stable.",
      code: make(`def quick_sort(a, lo=0, hi=None):
    if hi is None:
        hi = len(a) - 1
    if lo >= hi:
        return
    pivot = a[(lo + hi) // 2]
    i, j = lo, hi
    while i <= j:
        while a[i] < pivot:
            i += 1
        while a[j] > pivot:
            j -= 1
        if i <= j:
            a[i], a[j] = a[j], a[i]
            i, j = i + 1, j - 1
    quick_sort(a, lo, j)
    quick_sort(a, i, hi)`, (d) => `${d.s}void ${d.f("sortRange")}(${d.arr} a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + (hi - lo) / 2], i = lo, j = hi;
    while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) {
            int t = a[i]; a[i] = a[j]; a[j] = t;
            i++;
            j--;
        }
    }
    ${d.f("sortRange")}(a, lo, j);
    ${d.f("sortRange")}(a, i, hi);
}

${d.s}void ${d.f("quickSort")}(${d.arr} a${d.n}) {
${d.len}    ${d.f("sortRange")}(a, 0, n - 1);
}`),
    },
    {
      name: "Counting Sort", steps: "For whole numbers from 0 to 1000:\n1. Count how often each value appears.\n2. Walk the values in order.\n3. Write each one back as many times as counted.",
      complexity: "Best, average and worst O(n + k), where k is the value range. Space O(k). This version is for plain numbers, not records.",
      code: make(`def counting_sort(a):
    count = [0] * 1001
    for x in a:
        count[x] += 1
    k = 0
    for value, times in enumerate(count):
        for _ in range(times):
            a[k] = value
            k += 1`, (d) => `${d.s}void ${d.f("countingSort")}(${d.arr} a${d.n}) {
${d.len}    ${d.s ? "int[] count = new int[1001];" : "int count[1001] = {0};"}
    for (int i = 0; i < n; i++) count[a[i]]++;
    int k = 0;
    for (int v = 0; v <= 1000; v++) {
        while (count[v]-- > 0) a[k++] = v;
    }
}`),
    },
  ],
  problems: [
    {
      level: "Easy", title: "Is it sorted?", statement: "Decide whether an array is in non-decreasing order.",
      example: "Input: [1, 2, 2, 5]  Output: true", complexity: "Time O(n), space O(1)",
      approach: "1. Compare each value with the one before it.\n2. A smaller value means false.\n3. Otherwise true, including for empty arrays.",
      solution: make(`def is_sorted(a):
    for i in range(1, len(a)):
        if a[i] < a[i - 1]:
            return False
    return True`, (d) => `${d.s}int ${d.f("isSorted")}(${d.arr} a${d.n}) {
${d.len}    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) return 0;
    }
    return 1;
}`),
    },
    {
      level: "Medium", title: "Sort colours", statement: "Sort an array containing only 0, 1 and 2, in place and in one pass.",
      example: "Input: [2, 0, 2, 1, 1, 0]  Output: [0, 0, 1, 1, 2, 2]", complexity: "Time O(n), space O(1)",
      approach: "1. Keep boundaries for the 0s and the 2s.\n2. Swap a 0 to the front and a 2 to the back.\n3. After swapping with the back, check the new value before moving on.",
      solution: simple("sortColours", `def sort_colours(a):
    low, i, high = 0, 0, len(a) - 1
    while i <= high:
        if a[i] == 0:
            a[low], a[i] = a[i], a[low]
            low, i = low + 1, i + 1
        elif a[i] == 2:
            a[i], a[high] = a[high], a[i]
            high -= 1
        else:
            i += 1`, `    int low = 0, i = 0, high = n - 1;
    while (i <= high) {
        if (a[i] == 0) {
            int t = a[low]; a[low++] = a[i]; a[i++] = t;
        } else if (a[i] == 2) {
            int t = a[high]; a[high--] = a[i]; a[i] = t;
        } else {
            i++;
        }
    }`),
    },
    {
      level: "Hard", title: "Count inversions", statement: "Count pairs i < j where a[i] > a[j]. The input array may be reordered.",
      example: "Input: [2, 4, 1, 3, 5]  Output: 3", complexity: "Time O(n log n), space O(n)",
      approach: "1. Merge sort the array.\n2. While merging, taking a right-half value means it is smaller than every value left in the left half.\n3. Add that number of values to the count.",
      solution: make(`def count_inversions(a):
    if len(a) < 2:
        return 0
    mid = len(a) // 2
    left, right = a[:mid], a[mid:]
    total = count_inversions(left) + count_inversions(right)
    i = j = 0
    for k in range(len(a)):
        if j == len(right) or (i < len(left) and left[i] <= right[j]):
            a[k] = left[i]
            i += 1
        else:
            total += len(left) - i
            a[k] = right[j]
            j += 1
    return total`, (d) => `${d.s}${d.long} ${d.f("countRange")}(${d.arr} a, ${d.arr} tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    ${d.long} total = ${d.f("countRange")}(a, tmp, lo, mid);
    total += ${d.f("countRange")}(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1;
    for (int k = lo; k <= hi; k++) {
        if (j > hi || (i <= mid && a[i] <= a[j])) {
            tmp[k] = a[i++];
        } else {
            total += mid - i + 1;
            tmp[k] = a[j++];
        }
    }
    for (int k = lo; k <= hi; k++) a[k] = tmp[k];
    return total;
}

${d.s}${d.long} ${d.f("countInversions")}(${d.arr} a${d.n}) {
${d.len}${d.tmp}    ${d.long} total = ${d.f("countRange")}(a, tmp, 0, n - 1);
${d.free}    return total;
}`),
    },
  ],
};
