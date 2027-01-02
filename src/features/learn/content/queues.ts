import type { Language, Lesson } from "../lessons";

const q = (Python: string, Java: string, cpp: string, C: string): Record<Language, string> => ({ Python, Java, "C++": cpp, C });

export const queues: Lesson = {
  theory: [
    ["What is it?", "A collection where items join at the rear and leave from the front."],
    ["FIFO", "First In, First Out. Enqueue 10 then 20: dequeue returns 10 first."],
    ["Why and when?", "When work must be handled in arrival order: print jobs, task scheduling, message buffers and breadth-first search."],
    ["Queue vs stack", "A queue removes the oldest item (FIFO). A stack removes the newest (LIFO)."],
    ["Advantages and disadvantages", "Fair ordering and O(1) work at both ends. No fast access to middle items; a fixed array can fill up."],
    ["Simple queue", "front and rear move forward through an array. Used slots are not reused, so it can look full while space is free."],
    ["Circular queue", "Indexes wrap with (i + 1) % capacity, so freed slots are reused. Good for fixed buffers."],
    ["Priority queue", "The highest-priority item leaves first, not the oldest. Usually a binary heap: O(log n) insert and remove. Used in scheduling and shortest paths."],
    ["Deque", "Insert and remove at both ends. It can act as a stack or a queue, and powers sliding-window algorithms."],
    ["Array vs linked list", "An array queue keeps front and a count in fixed storage. A linked queue keeps front and rear nodes and grows as needed."],
    ["Operations, from empty", "enqueue(1) → [1]\nenqueue(2) → [1, 2]\nfront()    → 1\nrear()     → 2\nsize()     → 2\ndisplay()  → 1 2\ndequeue()  → 1, leaving [2]\nisEmpty()  → false\nisFull()   → true only when a fixed queue is at capacity"],
    ["Complexity", "Enqueue, dequeue, front, rear, isEmpty, isFull and size are O(1). Display is O(n). Space is O(n), or O(capacity) for a fixed array."],
  ],
  exampleTitle: "Serve 1, 2, 3 in arrival order",
  code: q(`from collections import deque
line = deque([1, 2, 3])
while line:
    print(line.popleft())`, `java.util.ArrayDeque<Integer> line = new java.util.ArrayDeque<>(java.util.List.of(1, 2, 3));
while (!line.isEmpty()) System.out.println(line.poll());`, `std::queue<int> line;
for (int x = 1; x <= 3; x++) line.push(x);
while (!line.empty()) {
    std::cout << line.front() << '\\n';
    line.pop();
}`, `int line[] = {1, 2, 3};
for (int front = 0; front < 3; front++) printf("%d\\n", line[front]);`),
  problems: [
    {
      level: "Easy", title: "Circular queue using an array", statement: "Build a fixed-capacity queue that reuses freed slots, with all the basic operations.",
      format: "Input: capacity (at least 1) and operations. Output: each result.", example: "Input: capacity 2; enqueue 1, 2, 3; dequeue  Output: ok, ok, full, 1",
      approach: "1. Store the front index and the item count.\n2. The next free slot is (front + count) % capacity.\n3. Dequeue moves front with wraparound.", complexity: "Display O(n), other operations O(1). Space O(capacity).",
      solution: q(`class Queue:
    def __init__(self, capacity):
        self.items, self.head, self.count = [0] * capacity, 0, 0
    def is_empty(self):
        return self.count == 0
    def is_full(self):
        return self.count == len(self.items)
    def size(self):
        return self.count
    def enqueue(self, x):
        if self.is_full():
            return False
        self.items[(self.head + self.count) % len(self.items)] = x
        self.count += 1
        return True
    def front(self):
        if self.is_empty():
            raise IndexError("empty")
        return self.items[self.head]
    def rear(self):
        if self.is_empty():
            raise IndexError("empty")
        return self.items[(self.head + self.count - 1) % len(self.items)]
    def dequeue(self):
        x = self.front()
        self.head = (self.head + 1) % len(self.items)
        self.count -= 1
        return x
    def display(self):
        for i in range(self.count):
            print(self.items[(self.head + i) % len(self.items)])`, `static class Queue {
    private final int[] items;
    private int head, count;
    Queue(int capacity) { items = new int[capacity]; }
    boolean isEmpty() { return count == 0; }
    boolean isFull() { return count == items.length; }
    int size() { return count; }
    boolean enqueue(int x) {
        if (isFull()) return false;
        items[(head + count++) % items.length] = x;
        return true;
    }
    int front() {
        if (isEmpty()) throw new RuntimeException("empty");
        return items[head];
    }
    int rear() {
        if (isEmpty()) throw new RuntimeException("empty");
        return items[(head + count - 1) % items.length];
    }
    int dequeue() {
        int x = front();
        head = (head + 1) % items.length;
        count--;
        return x;
    }
    void display() {
        for (int i = 0; i < count; i++) System.out.println(items[(head + i) % items.length]);
    }
}`, `#include <iostream>
#include <stdexcept>
#include <vector>

class Queue {
    std::vector<int> items;
    int head = 0, count = 0;
    int slot(int i) const { return (head + i) % (int) items.size(); }
public:
    explicit Queue(int capacity) : items(capacity) {}
    bool isEmpty() const { return count == 0; }
    bool isFull() const { return count == (int) items.size(); }
    int size() const { return count; }
    bool enqueue(int x) {
        if (isFull()) return false;
        items[slot(count++)] = x;
        return true;
    }
    int front() const {
        if (isEmpty()) throw std::underflow_error("empty");
        return items[head];
    }
    int rear() const {
        if (isEmpty()) throw std::underflow_error("empty");
        return items[slot(count - 1)];
    }
    int dequeue() {
        int x = front();
        head = slot(1);
        count--;
        return x;
    }
    void display() const {
        for (int i = 0; i < count; i++) std::cout << items[slot(i)] << '\\n';
    }
};`, `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct { int *items; int head, count, capacity; } Queue;

bool init(Queue *q, int capacity) {
    q->items = malloc(capacity * sizeof *q->items);
    q->head = q->count = 0;
    q->capacity = capacity;
    return q->items != NULL;
}
bool is_empty(const Queue *q) { return q->count == 0; }
bool is_full(const Queue *q) { return q->count == q->capacity; }
int size(const Queue *q) { return q->count; }
bool enqueue(Queue *q, int x) {
    if (is_full(q)) return false;
    q->items[(q->head + q->count++) % q->capacity] = x;
    return true;
}
bool front(const Queue *q, int *out) {
    if (is_empty(q)) return false;
    *out = q->items[q->head];
    return true;
}
bool rear(const Queue *q, int *out) {
    if (is_empty(q)) return false;
    *out = q->items[(q->head + q->count - 1) % q->capacity];
    return true;
}
bool dequeue(Queue *q, int *out) {
    if (!front(q, out)) return false;
    q->head = (q->head + 1) % q->capacity;
    q->count--;
    return true;
}
void display(const Queue *q) {
    for (int i = 0; i < q->count; i++) printf("%d\\n", q->items[(q->head + i) % q->capacity]);
}
void destroy(Queue *q) { free(q->items); }`),
    },
    {
      level: "Easy", title: "Queue using a linked list", statement: "Build an unbounded queue. It has no isFull because capacity is not fixed.",
      format: "Input: operations. Output: each result.", example: "Input: enqueue 1, 2; dequeue; front  Output: 1, 2",
      approach: "1. Keep front and rear nodes.\n2. Enqueue links after rear.\n3. Dequeue removes front; if the queue empties, clear rear too.", complexity: "Display O(n), other operations O(1). Space O(n).",
      solution: q(`class Queue:
    def __init__(self):
        self.head = self.tail = None
        self.count = 0
    def is_empty(self):
        return self.head is None
    def size(self):
        return self.count
    def enqueue(self, x):
        node = [x, None]
        if self.tail:
            self.tail[1] = node
        else:
            self.head = node
        self.tail = node
        self.count += 1
    def front(self):
        if self.is_empty():
            raise IndexError("empty")
        return self.head[0]
    def rear(self):
        if self.is_empty():
            raise IndexError("empty")
        return self.tail[0]
    def dequeue(self):
        x = self.front()
        self.head = self.head[1]
        if self.head is None:
            self.tail = None
        self.count -= 1
        return x
    def display(self):
        node = self.head
        while node:
            print(node[0])
            node = node[1]`, `static class Queue {
    private static class Node {
        int value;
        Node next;
        Node(int value) { this.value = value; }
    }
    private Node head, tail;
    private int count;
    boolean isEmpty() { return head == null; }
    int size() { return count; }
    void enqueue(int x) {
        Node node = new Node(x);
        if (tail != null) tail.next = node;
        else head = node;
        tail = node;
        count++;
    }
    int front() {
        if (isEmpty()) throw new RuntimeException("empty");
        return head.value;
    }
    int rear() {
        if (isEmpty()) throw new RuntimeException("empty");
        return tail.value;
    }
    int dequeue() {
        int x = front();
        head = head.next;
        if (head == null) tail = null;
        count--;
        return x;
    }
    void display() {
        for (Node n = head; n != null; n = n.next) System.out.println(n.value);
    }
}`, `#include <iostream>
#include <stdexcept>

class Queue {
    struct Node { int value; Node *next; };
    Node *head = nullptr, *tail = nullptr;
    int count = 0;
public:
    Queue() = default;
    Queue(const Queue&) = delete;
    Queue& operator=(const Queue&) = delete;
    ~Queue() { while (!isEmpty()) dequeue(); }
    bool isEmpty() const { return head == nullptr; }
    int size() const { return count; }
    void enqueue(int x) {
        Node *node = new Node{x, nullptr};
        if (tail) tail->next = node;
        else head = node;
        tail = node;
        count++;
    }
    int front() const {
        if (isEmpty()) throw std::underflow_error("empty");
        return head->value;
    }
    int rear() const {
        if (isEmpty()) throw std::underflow_error("empty");
        return tail->value;
    }
    int dequeue() {
        int x = front();
        Node *old = head;
        head = head->next;
        if (!head) tail = nullptr;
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
typedef struct { Node *head, *tail; int count; } Queue; // start with {NULL, NULL, 0}

bool is_empty(const Queue *q) { return q->head == NULL; }
int size(const Queue *q) { return q->count; }
bool enqueue(Queue *q, int x) {
    Node *n = malloc(sizeof *n);
    if (!n) return false;
    n->value = x;
    n->next = NULL;
    if (q->tail) q->tail->next = n;
    else q->head = n;
    q->tail = n;
    q->count++;
    return true;
}
bool front(const Queue *q, int *out) {
    if (is_empty(q)) return false;
    *out = q->head->value;
    return true;
}
bool rear(const Queue *q, int *out) {
    if (is_empty(q)) return false;
    *out = q->tail->value;
    return true;
}
bool dequeue(Queue *q, int *out) {
    if (!front(q, out)) return false;
    Node *old = q->head;
    q->head = old->next;
    if (!q->head) q->tail = NULL;
    free(old);
    q->count--;
    return true;
}
void display(const Queue *q) {
    for (Node *n = q->head; n; n = n->next) printf("%d\\n", n->value);
}
void destroy(Queue *q) {
    int x;
    while (dequeue(q, &x)) {}
}`),
    },
    {
      level: "Easy", title: "Queue using two stacks", statement: "Provide FIFO behaviour using only stack operations.",
      format: "Input: push and pop operations (at most 1000 pushes). Output: popped values; never pop when empty.", example: "Input: push 1, push 2, pop  Output: 1",
      approach: "1. Push onto the input stack.\n2. To pop, if the output stack is empty, move everything across, reversing the order.\n3. Pop the output stack.", complexity: "Push O(1), pop amortised O(1). Space O(n).",
      solution: q(`class Queue:
    def __init__(self):
        self.inbox, self.outbox = [], []
    def push(self, x):
        self.inbox.append(x)
    def pop(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox.pop()`, `static class Queue {
    private final java.util.ArrayDeque<Integer> in = new java.util.ArrayDeque<>(), out = new java.util.ArrayDeque<>();
    void push(int x) { in.push(x); }
    int pop() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());
        }
        return out.pop();
    }
}`, `#include <stack>
#include <stdexcept>

class Queue {
    std::stack<int> in, out;
public:
    void push(int x) { in.push(x); }
    int pop() {
        if (out.empty()) {
            while (!in.empty()) { out.push(in.top()); in.pop(); }
        }
        if (out.empty()) throw std::underflow_error("empty");
        int x = out.top();
        out.pop();
        return x;
    }
};`, `typedef struct { int in[1000], out[1000]; int ins, outs; } Queue; // start with ins = outs = 0

void push(Queue *q, int x) { q->in[q->ins++] = x; } // at most 1000 pushes
int pop(Queue *q) { // queue must not be empty
    if (q->outs == 0) {
        while (q->ins > 0) q->out[q->outs++] = q->in[--q->ins];
    }
    return q->out[--q->outs];
}`),
    },
    {
      level: "Medium", title: "Generate binary numbers", statement: "Produce the binary forms of 1 to n in order.",
      format: "Input: n from 0 to 10000. Output: n strings.", example: "Input: 5  Output: 1, 10, 11, 100, 101",
      approach: "1. Start the list with \"1\".\n2. Treat it as a queue by reading from the front.\n3. Append each item plus \"0\" and plus \"1\" until there are n.", complexity: "Time O(n log n), space O(n log n)",
      solution: q(`def binary_numbers(n):
    out, head = ["1"] if n > 0 else [], 0
    while len(out) < n:
        for bit in "01":
            if len(out) < n:
                out.append(out[head] + bit)
        head += 1
    return out`, `static java.util.List<String> binaryNumbers(int n) {
    java.util.List<String> out = new java.util.ArrayList<>();
    if (n > 0) out.add("1");
    for (int head = 0; out.size() < n; head++) {
        out.add(out.get(head) + "0");
        if (out.size() < n) out.add(out.get(head) + "1");
    }
    return out;
}`, `#include <string>
#include <vector>

std::vector<std::string> binaryNumbers(int n) {
    std::vector<std::string> out;
    if (n > 0) out.push_back("1");
    for (int head = 0; (int) out.size() < n; head++) {
        std::string base = out[head];
        out.push_back(base + "0");
        if ((int) out.size() < n) out.push_back(base + "1");
    }
    return out;
}`, `#include <stdio.h>
#include <string.h>

// The caller provides out with room for n strings.
void binary_numbers(int n, char out[][16]) {
    if (n <= 0) return;
    snprintf(out[0], 16, "1");
    int size = 1;
    for (int head = 0; size < n; head++) {
        char base[16];
        memcpy(base, out[head], sizeof base);
        for (int bit = 0; bit < 2 && size < n; bit++) {
            snprintf(out[size++], 16, "%.14s%d", base, bit);
        }
    }
}`),
    },
    {
      level: "Medium", title: "Rotten oranges", statement: "Each minute, rot spreads from a rotten orange to fresh neighbours (up, down, left, right). Find the minutes until none is fresh.",
      format: "Input: non-empty grid of 0 (empty), 1 (fresh), 2 (rotten). Output: minutes, or -1 if impossible. The grid is modified.", example: "Input: [[2,1,1],[1,1,0],[0,1,1]]  Output: 4",
      approach: "1. Queue every rotten orange and count the fresh ones.\n2. Process the queue one minute (level) at a time.\n3. Rot fresh neighbours and queue them.", complexity: "Time O(rows × cols), space O(rows × cols)",
      solution: q(`def rot(g):
    rows, cols = len(g), len(g[0])
    queue = [(r, c) for r in range(rows) for c in range(cols) if g[r][c] == 2]
    fresh = sum(row.count(1) for row in g)
    head = minutes = 0
    while fresh and head < len(queue):
        end = len(queue)
        while head < end:
            r, c = queue[head]
            head += 1
            for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if 0 <= y < rows and 0 <= x < cols and g[y][x] == 1:
                    g[y][x] = 2
                    fresh -= 1
                    queue.append((y, x))
        minutes += 1
    return -1 if fresh else minutes`, `static int rot(int[][] g) {
    int rows = g.length, cols = g[0].length, head = 0, tail = 0, fresh = 0, minutes = 0;
    int[] queue = new int[rows * cols];
    for (int i = 0; i < rows * cols; i++) {
        if (g[i / cols][i % cols] == 2) queue[tail++] = i;
        if (g[i / cols][i % cols] == 1) fresh++;
    }
    int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    while (fresh > 0 && head < tail) {
        for (int end = tail; head < end; head++) {
            for (int d = 0; d < 4; d++) {
                int r = queue[head] / cols + dr[d], c = queue[head] % cols + dc[d];
                if (r >= 0 && r < rows && c >= 0 && c < cols && g[r][c] == 1) {
                    g[r][c] = 2;
                    fresh--;
                    queue[tail++] = r * cols + c;
                }
            }
        }
        minutes++;
    }
    return fresh > 0 ? -1 : minutes;
}`, `#include <vector>

int rot(std::vector<std::vector<int>>& g) {
    int rows = g.size(), cols = g[0].size(), fresh = 0, minutes = 0;
    std::vector<int> queue;
    for (int i = 0; i < rows * cols; i++) {
        if (g[i / cols][i % cols] == 2) queue.push_back(i);
        if (g[i / cols][i % cols] == 1) fresh++;
    }
    const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    for (int head = 0; fresh > 0 && head < (int) queue.size(); minutes++) {
        for (int end = queue.size(); head < end; head++) {
            for (int d = 0; d < 4; d++) {
                int r = queue[head] / cols + dr[d], c = queue[head] % cols + dc[d];
                if (r >= 0 && r < rows && c >= 0 && c < cols && g[r][c] == 1) {
                    g[r][c] = 2;
                    fresh--;
                    queue.push_back(r * cols + c);
                }
            }
        }
    }
    return fresh > 0 ? -1 : minutes;
}`, `#include <stdlib.h>

// g holds the grid row by row.
int rot(int *g, int rows, int cols) {
    int head = 0, tail = 0, fresh = 0, minutes = 0;
    int *queue = malloc(rows * cols * sizeof *queue);
    if (!queue) exit(1);
    for (int i = 0; i < rows * cols; i++) {
        if (g[i] == 2) queue[tail++] = i;
        if (g[i] == 1) fresh++;
    }
    const int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (fresh > 0 && head < tail) {
        for (int end = tail; head < end; head++) {
            for (int d = 0; d < 4; d++) {
                int r = queue[head] / cols + dr[d], c = queue[head] % cols + dc[d];
                if (r >= 0 && r < rows && c >= 0 && c < cols && g[r * cols + c] == 1) {
                    g[r * cols + c] = 2;
                    fresh--;
                    queue[tail++] = r * cols + c;
                }
            }
        }
        minutes++;
    }
    free(queue);
    return fresh > 0 ? -1 : minutes;
}`),
    },
    {
      level: "Hard", title: "Sliding window maximum", statement: "Return the largest value in every window of k adjacent values.",
      format: "Input: array and k. Output: n - k + 1 maxima; nothing if k < 1 or k > n.", example: "Input: [1,3,-1,-3,5,3,6,7], k = 3  Output: [3,3,5,5,6,7]",
      approach: "1. Keep a deque of indexes with decreasing values.\n2. Drop smaller values from the rear.\n3. Drop the front once it leaves the window.\n4. The front is the maximum.", complexity: "Time O(n), space O(k) (the C version uses O(n))",
      solution: q(`from collections import deque

def window_max(a, k):
    if k < 1 or k > len(a):
        return []
    dq, out = deque(), []
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] == i - k:
            dq.popleft()
        if i >= k - 1:
            out.append(a[dq[0]])
    return out`, `static int[] windowMax(int[] a, int k) {
    if (k < 1 || k > a.length) return new int[0];
    java.util.ArrayDeque<Integer> dq = new java.util.ArrayDeque<>();
    int[] out = new int[a.length - k + 1];
    for (int i = 0; i < a.length; i++) {
        while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
        dq.addLast(i);
        if (dq.peekFirst() == i - k) dq.pollFirst();
        if (i >= k - 1) out[i - k + 1] = a[dq.peekFirst()];
    }
    return out;
}`, `#include <deque>
#include <vector>

std::vector<int> windowMax(const std::vector<int>& a, int k) {
    std::vector<int> out;
    if (k < 1 || k > (int) a.size()) return out;
    std::deque<int> dq;
    for (int i = 0; i < (int) a.size(); i++) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() == i - k) dq.pop_front();
        if (i >= k - 1) out.push_back(a[dq.front()]);
    }
    return out;
}`, `#include <stdlib.h>

// Writes into out and returns how many maxima there are.
int window_max(const int a[], int n, int k, int out[]) {
    if (k < 1 || k > n) return 0;
    int *dq = malloc(n * sizeof *dq);
    if (!dq) exit(1);
    int head = 0, tail = 0, count = 0;
    for (int i = 0; i < n; i++) {
        while (tail > head && a[dq[tail - 1]] <= a[i]) tail--;
        dq[tail++] = i;
        if (dq[head] == i - k) head++;
        if (i >= k - 1) out[count++] = a[dq[head]];
    }
    free(dq);
    return count;
}`),
    },
  ],
};
