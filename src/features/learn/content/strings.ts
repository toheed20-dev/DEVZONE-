import type { Lesson } from "../lessons";

export const strings: Lesson = {
  theory: [
    ["What is it?", "A string is a sequence of characters, indexed from 0."],
    ["Why use it?", "Names, messages, files and search queries are all text."],
    ["When to use it?", "Whenever order of characters matters. To count characters, pair it with a frequency table."],
    ["How it works", "Python and Java strings are immutable: changing one creates a new string. C++ std::string is mutable. A C string is a char array ending in '\\0'."],
    ["Key techniques", "Two pointers, frequency counts and sliding windows. The examples here assume ASCII text."],
    ["Time complexity", "Indexing O(1); scanning or comparing O(n). Repeated concatenation can become O(n²)."],
    ["Space complexity", "O(n) to store n characters."],
  ],
  exampleTitle: "Count the lowercase vowels",
  code: {
    Python: `def count_vowels(s):
    return sum(1 for ch in s if ch in "aeiou")`,
    Java: `static int countVowels(String s) {
    int count = 0;
    for (char ch : s.toCharArray()) {
        if ("aeiou".indexOf(ch) >= 0) count++;
    }
    return count;
}`,
    "C++": `#include <string>

int countVowels(const std::string& s) {
    int count = 0;
    for (char ch : s) {
        if (std::string("aeiou").find(ch) != std::string::npos) count++;
    }
    return count;
}`,
    C: `#include <string.h>

int count_vowels(const char *s) {
    int count = 0;
    for (; *s; s++) {
        if (strchr("aeiou", *s)) count++;
    }
    return count;
}`,
  },
  problems: [
    {
      level: "Easy", title: "Palindrome", statement: "Decide whether a string reads the same in both directions, comparing characters exactly.",
      example: 'Input: "level"  Output: true', complexity: "Time O(n), space O(1)",
      approach: "1. Put one pointer at each end.\n2. If the characters differ, answer false.\n3. Move both inward until they meet.",
      solution: {
        Python: `def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l, r = l + 1, r - 1
    return True`,
        Java: `static boolean isPalindrome(String s) {
    for (int l = 0, r = s.length() - 1; l < r; l++, r--) {
        if (s.charAt(l) != s.charAt(r)) return false;
    }
    return true;
}`,
        "C++": `#include <string>

bool isPalindrome(const std::string& s) {
    for (int l = 0, r = (int) s.size() - 1; l < r; l++, r--) {
        if (s[l] != s[r]) return false;
    }
    return true;
}`,
        C: `#include <stdbool.h>
#include <string.h>

bool is_palindrome(const char *s) {
    for (int l = 0, r = (int) strlen(s) - 1; l < r; l++, r--) {
        if (s[l] != s[r]) return false;
    }
    return true;
}`,
      },
    },
    {
      level: "Medium", title: "First unique character", statement: "Return the index of the first character that appears once, or -1.",
      example: 'Input: "swiss"  Output: 1', complexity: "Time O(n), space O(1) for a fixed 128-entry table",
      approach: "1. Count every character.\n2. Scan again from the left.\n3. Return the first index whose count is 1.",
      solution: {
        Python: `def first_unique(s):
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if count[ch] == 1:
            return i
    return -1`,
        Java: `static int firstUnique(String s) {
    int[] count = new int[128];
    for (char ch : s.toCharArray()) count[ch]++;
    for (int i = 0; i < s.length(); i++) {
        if (count[s.charAt(i)] == 1) return i;
    }
    return -1;
}`,
        "C++": `#include <string>

int firstUnique(const std::string& s) {
    int count[128] = {0};
    for (char ch : s) count[(int) ch]++;
    for (int i = 0; i < (int) s.size(); i++) {
        if (count[(int) s[i]] == 1) return i;
    }
    return -1;
}`,
        C: `int first_unique(const char *s) {
    int count[128] = {0};
    for (int i = 0; s[i]; i++) count[(int) s[i]]++;
    for (int i = 0; s[i]; i++) {
        if (count[(int) s[i]] == 1) return i;
    }
    return -1;
}`,
      },
    },
    {
      level: "Hard", title: "Longest substring without repeats", statement: "Find the length of the longest contiguous part with no repeated character.",
      example: 'Input: "abcabcbb"  Output: 3', complexity: "Time O(n), space O(1) for a fixed 128-entry table",
      approach: "Sliding window:\n1. Remember where each character was last seen.\n2. If it is already inside the window, move the start just past it.\n3. Update the best window length.",
      solution: {
        Python: `def longest_unique(s):
    last, start, best = {}, 0, 0
    for i, ch in enumerate(s):
        start = max(start, last.get(ch, -1) + 1)
        last[ch] = i
        best = max(best, i - start + 1)
    return best`,
        Java: `static int longestUnique(String s) {
    int[] next = new int[128];
    int start = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        char ch = s.charAt(i);
        start = Math.max(start, next[ch]);
        next[ch] = i + 1;
        best = Math.max(best, i - start + 1);
    }
    return best;
}`,
        "C++": `#include <algorithm>
#include <string>

int longestUnique(const std::string& s) {
    int next[128] = {0};
    int start = 0, best = 0;
    for (int i = 0; i < (int) s.size(); i++) {
        int ch = s[i];
        start = std::max(start, next[ch]);
        next[ch] = i + 1;
        best = std::max(best, i - start + 1);
    }
    return best;
}`,
        C: `int longest_unique(const char *s) {
    int next[128] = {0};
    int start = 0, best = 0;
    for (int i = 0; s[i]; i++) {
        int ch = s[i];
        if (next[ch] > start) start = next[ch];
        next[ch] = i + 1;
        if (i - start + 1 > best) best = i - start + 1;
    }
    return best;
}`,
      },
    },
  ],
};
