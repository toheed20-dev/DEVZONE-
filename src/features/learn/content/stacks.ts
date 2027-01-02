import type { Language, Lesson } from "../lessons";

const q = (Python: string, Java: string, cpp: string, C: string): Record<Language, string> => ({ Python, Java, "C++": cpp, C });

export const stacks: Lesson = {
  theory: [
    ["What is it?", "A collection where you add and remove only at one end, called the top."],
    ["LIFO", "Last In, First Out. Push 10, then 20: the next pop returns 20, then 10."],
    ["Why and when?", "Use it when the newest unfinished item must be handled first: undo, browser history, function calls, bracket matching and expression evaluation."],
    ["Array implementation", "Keep a top index. Start at -1. Push 5: top becomes 0 and items[0] = 5. Pop: read items[0], then top returns to -1. Fixed capacity, compact memory."],
    ["Linked list implementation", "The head is the top. Push makes a new node that points to the old head. Pop moves the head to the next node and frees the old one. Grows until memory runs out, with an extra pointer per item."],
    ["Operations, from empty", "push(1)   → [1]\npush(2)   → [1, 2]\npeek()    → 2, stack unchanged\nsize()    → 2\ndisplay() → 2 1 (top first)\npop()     → 2, leaving [1]\nisEmpty() → false\nisFull()  → true only if an array stack has reached capacity"],
    ["Overflow and underflow", "Overflow: pushing onto a full stack. Underflow: popping or peeking an empty one. Check before acting."],
    ["Time complexity", "Push, pop, peek, isEmpty, isFull and size are O(1). Display is O(n). A dynamic array push is amortised O(1)."],
    ["Space complexity", "O(n) for n items. A fixed array reserves its whole capacity."],
  ],
  exampleTitle: "Print 1, 2, 3 in reverse with a stack",
  code: q(`stack = []
for x in [1, 2, 3]:
    stack.append(x)
while stack:
    print(stack.pop())`, `java.util.ArrayDeque<Integer> stack = new java.util.ArrayDeque<>();
for (int x = 1; x <= 3; x++) stack.push(x);
while (!stack.isEmpty()) System.out.println(stack.pop());`, `std::stack<int> stack;
for (int x = 1; x <= 3; x++) stack.push(x);
while (!stack.empty()) {
    std::cout << stack.top() << '\\n';
    stack.pop();
}`, `int stack[3], top = -1;
for (int x = 1; x <= 3; x++) stack[++top] = x;
while (top >= 0) printf("%d\\n", stack[top--]);`),
  problems: [
    {
      level: "Easy", title: "Implement a stack using an array", statement: "Build a fixed-capacity stack with push, pop, peek, isEmpty, isFull, size and display. Reject overflow and underflow.",
      format: "Input: a capacity (at least 1) and a sequence of operations. Output: each operation’s result.", example: "Input: capacity 2; push 1, push 2, push 3, pop  Output: ok, ok, overflow, 2",
      approach: "1. Store items and a top index starting at -1.\n2. Push increments top, then writes.\n3. Pop reads, then decrements.\n4. Display walks from top down.", complexity: "Display O(n), other operations O(1). Space O(capacity).",
      solution: q(`class Stack:
    def __init__(self, capacity):
        self.items, self.top = [None] * capacity, -1
    def is_empty(self):
        return self.top < 0
    def is_full(self):
        return self.top == len(self.items) - 1
    def size(self):
        return self.top + 1
    def push(self, x):
        if self.is_full():
            return False
        self.top += 1
        self.items[self.top] = x
        return True
    def peek(self):
        if self.is_empty():
            raise IndexError("underflow")
        return self.items[self.top]
    def pop(self):
        x = self.peek()
        self.top -= 1
        return x
    def display(self):
        for i in range(self.top, -1, -1):
            print(self.items[i])`, `static class Stack {
    private final int[] items;
    private int top = -1;
    Stack(int capacity) { items = new int[capacity]; }
    boolean isEmpty() { return top < 0; }
    boolean isFull() { return top == items.length - 1; }
    int size() { return top + 1; }
    boolean push(int x) {
        if (isFull()) return false;
        items[++top] = x;
        return true;
    }
    int peek() {
        if (isEmpty()) throw new RuntimeException("underflow");
        return items[top];
    }
    int pop() {
        int x = peek();
        top--;
        return x;
    }
    void display() {
        for (int i = top; i >= 0; i--) System.out.println(items[i]);
    }
}`, `#include <iostream>
#include <stdexcept>
#include <vector>

class Stack {
    std::vector<int> items;
    int top = -1;
public:
    explicit Stack(int capacity) : items(capacity) {}
    bool isEmpty() const { return top < 0; }
    bool isFull() const { return top == (int) items.size() - 1; }
    int size() const { return top + 1; }
    bool push(int x) {
        if (isFull()) return false;
        items[++top] = x;
        return true;
    }
    int peek() const {
        if (isEmpty()) throw std::underflow_error("underflow");
        return items[top];
    }
    int pop() {
        int x = peek();
        top--;
        return x;
    }
    void display() const {
        for (int i = top; i >= 0; i--) std::cout << items[i] << '\\n';
    }
};`, `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct { int *items; int top, capacity; } Stack;

bool init(Stack *s, int capacity) {
    s->items = malloc(capacity * sizeof *s->items);
    s->top = -1;
    s->capacity = capacity;
    return s->items != NULL;
}
bool is_empty(const Stack *s) { return s->top < 0; }
bool is_full(const Stack *s) { return s->top == s->capacity - 1; }
int size(const Stack *s) { return s->top + 1; }
bool push(Stack *s, int x) {
    if (is_full(s)) return false;
    s->items[++s->top] = x;
    return true;
}
bool peek(const Stack *s, int *out) {
    if (is_empty(s)) return false;
    *out = s->items[s->top];
    return true;
}
bool pop(Stack *s, int *out) {
    if (!peek(s, out)) return false;
    s->top--;
    return true;
}
void display(const Stack *s) {
    for (int i = s->top; i >= 0; i--) printf("%d\\n", s->items[i]);
}
void destroy(Stack *s) { free(s->items); }`),
    },
    {
      level: "Easy", title: "Implement a stack using a linked list", statement: "Build an unbounded stack with push, pop, peek, isEmpty, size and display. It has no fixed capacity, so there is no isFull.",
      format: "Input: a sequence of operations. Output: each operation’s result.", example: "Input: push 1, push 2, pop, peek  Output: 2, 1",
      approach: "1. Keep the head node and a count.\n2. Push inserts before the head.\n3. Pop removes the head.\n4. Free removed nodes in C and C++.", complexity: "Display O(n), other operations O(1). Space O(n).",
      solution: q(`class Stack:
    def __init__(self):
        self.head, self.count = None, 0
    def is_empty(self):
        return self.head is None
    def size(self):
        return self.count
    def push(self, x):
        self.head = (x, self.head)
        self.count += 1
    def peek(self):
        if self.is_empty():
            raise IndexError("underflow")
        return self.head[0]
    def pop(self):
        x = self.peek()
        self.head = self.head[1]
        self.count -= 1
        return x
    def display(self):
        node = self.head
        while node:
            print(node[0])
            node = node[1]`, `static class Stack {
    private record Node(int value, Node next) {}
    private Node head;
    private int count;
    boolean isEmpty() { return head == null; }
    int size() { return count; }
    void push(int x) {
        head = new Node(x, head);
        count++;
    }
    int peek() {
        if (isEmpty()) throw new RuntimeException("underflow");
        return head.value();
    }
    int pop() {
        int x = peek();
        head = head.next();
        count--;
        return x;
    }
    void display() {
        for (Node n = head; n != null; n = n.next()) System.out.println(n.value());
    }
}`, `#include <iostream>
#include <stdexcept>

class Stack {
    struct Node { int value; Node *next; };
    Node *head = nullptr;
    int count = 0;
public:
    Stack() = default;
    Stack(const Stack&) = delete;
    Stack& operator=(const Stack&) = delete;
    ~Stack() { while (!isEmpty()) pop(); }
    bool isEmpty() const { return head == nullptr; }
    int size() const { return count; }
    void push(int x) {
        head = new Node{x, head};
        count++;
    }
    int peek() const {
        if (isEmpty()) throw std::underflow_error("underflow");
        return head->value;
    }
    int pop() {
        int x = peek();
        Node *old = head;
        head = head->next;
        delete old;
        count--;
        return x;
    }
    void display() const {
        for (Node *n = head; n; n = n->next) std::cout << n->value << '\\n';
    }
};`, `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int value; struct Node *next; } Node;
typedef struct { Node *head; int count; } Stack; // start with {NULL, 0}

bool is_empty(const Stack *s) { return s->head == NULL; }
int size(const Stack *s) { return s->count; }
bool push(Stack *s, int x) {
    Node *n = malloc(sizeof *n);
    if (!n) return false;
    n->value = x;
    n->next = s->head;
    s->head = n;
    s->count++;
    return true;
}
bool peek(const Stack *s, int *out) {
    if (is_empty(s)) return false;
    *out = s->head->value;
    return true;
}
bool pop(Stack *s, int *out) {
    if (!peek(s, out)) return false;
    Node *old = s->head;
    s->head = old->next;
    free(old);
    s->count--;
    return true;
}
void display(const Stack *s) {
    for (Node *n = s->head; n; n = n->next) printf("%d\\n", n->value);
}
void destroy(Stack *s) {
    int x;
    while (pop(s, &x)) {}
}`),
    },
    {
      level: "Easy", title: "Valid parentheses", statement: "Decide whether every bracket is closed by the same type in the correct order.",
      format: "Input: a string of ()[]{} only, possibly empty. Output: true or false.", example: 'Input: "{[()]}"  Output: true',
      approach: "1. Push opening brackets.\n2. For a closing bracket, the top must be its partner.\n3. At the end the stack must be empty.", complexity: "Time O(n), space O(n)",
      solution: q(`def valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c not in pairs:
            stack.append(c)
        elif not stack or stack.pop() != pairs[c]:
            return False
    return not stack`, `static boolean valid(String s) {
    java.util.ArrayDeque<Character> stack = new java.util.ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '[') stack.push(']');
        else if (c == '{') stack.push('}');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}`, `#include <stack>
#include <string>

bool valid(const std::string& s) {
    std::stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '[') st.push(']');
        else if (c == '{') st.push('}');
        else if (st.empty() || st.top() != c) return false;
        else st.pop();
    }
    return st.empty();
}`, `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool valid(const char *s) {
    char *st = malloc(strlen(s) + 1);
    if (!st) exit(1);
    int top = 0;
    bool ok = true;
    for (; *s && ok; s++) {
        if (*s == '(') st[top++] = ')';
        else if (*s == '[') st[top++] = ']';
        else if (*s == '{') st[top++] = '}';
        else ok = top > 0 && st[--top] == *s;
    }
    ok = ok && top == 0;
    free(st);
    return ok;
}`),
    },
    {
      level: "Medium", title: "Next greater element", statement: "For each value, find the first strictly greater value to its right, or -1.",
      format: "Input: an array of integers. Output: an array of the same length.", example: "Input: [4, 5, 2, 25]  Output: [5, 25, 25, -1]",
      approach: "1. Scan from right to left.\n2. Pop values not greater than the current one.\n3. The top, if any, is the answer.\n4. Push the current value.", complexity: "Time O(n), space O(n)",
      solution: q(`def next_greater(a):
    out, stack = [-1] * len(a), []
    for i in range(len(a) - 1, -1, -1):
        while stack and stack[-1] <= a[i]:
            stack.pop()
        if stack:
            out[i] = stack[-1]
        stack.append(a[i])
    return out`, `static int[] nextGreater(int[] a) {
    int[] out = new int[a.length], st = new int[a.length];
    int top = 0;
    for (int i = a.length - 1; i >= 0; i--) {
        while (top > 0 && st[top - 1] <= a[i]) top--;
        out[i] = top > 0 ? st[top - 1] : -1;
        st[top++] = a[i];
    }
    return out;
}`, `#include <stack>
#include <vector>

std::vector<int> nextGreater(const std::vector<int>& a) {
    std::vector<int> out(a.size(), -1);
    std::stack<int> st;
    for (int i = (int) a.size() - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= a[i]) st.pop();
        if (!st.empty()) out[i] = st.top();
        st.push(a[i]);
    }
    return out;
}`, `#include <stdlib.h>

// The caller provides out, with room for n values.
void next_greater(const int a[], int n, int out[]) {
    int *st = malloc((n + 1) * sizeof *st);
    if (!st) exit(1);
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && st[top - 1] <= a[i]) top--;
        out[i] = top > 0 ? st[top - 1] : -1;
        st[top++] = a[i];
    }
    free(st);
}`),
    },
    {
      level: "Medium", title: "Evaluate a postfix expression", statement: "Evaluate a valid expression using + - * /. Division truncates towards zero.",
      format: "Input: space-separated tokens; no division by zero; results fit in 32 bits. Output: one integer.", example: 'Input: "2 3 1 * + 9 -"  Output: -4',
      approach: "1. Push numbers.\n2. On an operator, pop the right operand, then the left.\n3. Push the result.", complexity: "Time O(n), space O(n)",
      solution: q(`def evaluate(text):
    stack = []
    for t in text.split():
        if t in ("+", "-", "*", "/"):
            b, a = stack.pop(), stack.pop()
            if t == "+": stack.append(a + b)
            elif t == "-": stack.append(a - b)
            elif t == "*": stack.append(a * b)
            else: stack.append(int(a / b))
        else:
            stack.append(int(t))
    return stack.pop()`, `static int evaluate(String text) {
    java.util.ArrayDeque<Integer> st = new java.util.ArrayDeque<>();
    for (String t : text.trim().split(" +")) {
        if (t.length() == 1 && "+-*/".contains(t)) {
            int b = st.pop(), a = st.pop();
            st.push(switch (t) {
                case "+" -> a + b;
                case "-" -> a - b;
                case "*" -> a * b;
                default -> a / b;
            });
        } else st.push(Integer.parseInt(t));
    }
    return st.pop();
}`, `#include <sstream>
#include <stack>
#include <string>

int evaluate(const std::string& text) {
    std::istringstream in(text);
    std::stack<int> st;
    std::string t;
    while (in >> t) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            st.push(t == "+" ? a + b : t == "-" ? a - b : t == "*" ? a * b : a / b);
        } else st.push(std::stoi(t));
    }
    return st.top();
}`, `#include <ctype.h>
#include <stdlib.h>
#include <string.h>

int evaluate(const char *p) {
    int *st = malloc((strlen(p) + 1) * sizeof *st);
    if (!st) exit(1);
    int top = 0;
    while (*p) {
        if (*p == ' ') {
            p++;
        } else if (isdigit((unsigned char) *p) || (*p == '-' && isdigit((unsigned char) p[1]))) {
            char *end;
            st[top++] = (int) strtol(p, &end, 10);
            p = end;
        } else {
            int b = st[--top], a = st[--top];
            st[top++] = *p == '+' ? a + b : *p == '-' ? a - b : *p == '*' ? a * b : a / b;
            p++;
        }
    }
    int result = st[0];
    free(st);
    return result;
}`),
    },
    {
      level: "Hard", title: "Largest rectangle in a histogram", statement: "Find the largest rectangle formed by adjacent bars of width 1.",
      format: "Input: non-negative bar heights; the area fits in 32 bits. Output: the largest area.", example: "Input: [2, 1, 5, 6, 2, 3]  Output: 10",
      approach: "1. Keep indexes of increasing heights.\n2. A lower bar ends the rectangles of taller bars: pop each and measure its width.\n3. A final height of 0 empties the stack.", complexity: "Time O(n), space O(n)",
      solution: q(`def largest(h):
    stack, best = [], 0
    for i in range(len(h) + 1):
        current = h[i] if i < len(h) else 0
        while stack and h[stack[-1]] >= current:
            height = h[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, height * (i - left - 1))
        stack.append(i)
    return best`, `static int largest(int[] h) {
    int[] st = new int[h.length + 1];
    int top = 0, best = 0;
    for (int i = 0; i <= h.length; i++) {
        int current = i < h.length ? h[i] : 0;
        while (top > 0 && h[st[top - 1]] >= current) {
            int height = h[st[--top]];
            int left = top > 0 ? st[top - 1] : -1;
            best = Math.max(best, height * (i - left - 1));
        }
        if (i < h.length) st[top++] = i;
    }
    return best;
}`, `#include <algorithm>
#include <stack>
#include <vector>

int largest(const std::vector<int>& h) {
    std::stack<int> st;
    int best = 0, n = (int) h.size();
    for (int i = 0; i <= n; i++) {
        int current = i < n ? h[i] : 0;
        while (!st.empty() && h[st.top()] >= current) {
            int height = h[st.top()];
            st.pop();
            int left = st.empty() ? -1 : st.top();
            best = std::max(best, height * (i - left - 1));
        }
        st.push(i);
    }
    return best;
}`, `#include <stdlib.h>

int largest(const int h[], int n) {
    int *st = malloc((n + 1) * sizeof *st);
    if (!st) exit(1);
    int top = 0, best = 0;
    for (int i = 0; i <= n; i++) {
        int current = i < n ? h[i] : 0;
        while (top > 0 && h[st[top - 1]] >= current) {
            int height = h[st[--top]];
            int left = top > 0 ? st[top - 1] : -1;
            int area = height * (i - left - 1);
            if (area > best) best = area;
        }
        if (i < n) st[top++] = i;
    }
    free(st);
    return best;
}`),
    },
  ],
};
