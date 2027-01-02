import type { Language, Lesson } from "../lessons";

// Pointer code is written once in C. Java and C++ are derived; each has its own Node and make().
const prefix = {
  Java: `static class Node {
    int val;
    Node next;
    Node(int val, Node next) { this.val = val; this.next = next; }
}
static Node make(int val, Node next) { return new Node(val, next); }

`,
  "C++": `#include <cstddef>

struct Node { int val; Node *next; };
Node *make(int val, Node *next) { return new Node{val, next}; }
void freeList(Node *head) {
    while (head != NULL) {
        Node *next = head->next;
        delete head;
        head = next;
    }
}

`,
  C: `#include <stdlib.h>

typedef struct Node { int val; struct Node *next; } Node;
Node *make(int val, Node *next) {
    Node *node = malloc(sizeof *node);
    if (!node) exit(1);
    node->val = val;
    node->next = next;
    return node;
}
void freeList(Node *head) {
    while (head != NULL) {
        Node *next = head->next;
        free(head);
        head = next;
    }
}

`,
};
const py = `class Node:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

`;
export function derive(c: string): Record<"Java" | "C++" | "C", string> {
  return {
    Java: c.replace(/^(Node \*|int |void )/gm, (m) => "static " + m)
      .replace(/ *free\(\w+\);\n/g, "").replace(/\*(?=[a-zA-Z])/g, "").replace(/->/g, ".").replace(/NULL/g, "null"),
    "C++": c.replace(/free\((\w+)\)/g, "delete $1"),
    C: c,
  };
}
function code(python: string, c: string): Record<Language, string> {
  const d = derive(c);
  return { Python: py + python, Java: prefix.Java + d.Java, "C++": prefix["C++"] + d["C++"], C: prefix.C + d.C };
}

export const linkedLists: Lesson = {
  theory: [
    ["What is it?", "A sequence of nodes. Each node holds a value and a reference to the next node."],
    ["Why use it?", "Once you hold the right node, inserting or removing only changes links. Nothing has to shift."],
    ["Head, tail and NULL", "head is the first node and tail the last. NULL (None in Python, null in Java) means there is no node.\n10 → 20 → 30 → NULL"],
    ["Memory", "Each node is allocated separately, so nodes need not be adjacent. Java and Python free unreachable nodes automatically. In C use free, and in C++ delete, exactly once."],
    ["Arrays vs linked lists", "Arrays give O(1) access by index and use compact memory. Lists give O(1) insertion at the head, but reaching position i takes O(i)."],
    ["Advantages and disadvantages", "Flexible size and cheap relinking, at the cost of extra pointer memory, slow access and poor cache use."],
    ["Singly linked", "Each node points forward only.\nA → B → C → NULL\nUse: stacks, queues, hash table chains."],
    ["Doubly linked", "Each node has prev and next, so you can walk both ways and remove a known node in O(1).\nNULL ← A ⇄ B ⇄ C → NULL\nUse: browser history, LRU caches."],
    ["Circular singly linked", "The tail points back to the head, so stop a traversal when you return to the start.\nA → B → C → A\nUse: round-robin scheduling."],
    ["Circular doubly linked", "head.prev is the tail and tail.next is the head.\nUse: playlists that wrap in both directions."],
    ["Create and traverse", "Link each new node to the next. To traverse or count, start at head and follow next until NULL."],
    ["Insert", "Beginning: new.next = head, then head = new. Position i: walk to node i - 1, set new.next to its next, then point it at new. The end is position length."],
    ["Delete", "Beginning: head = head.next. Otherwise walk to the node before the target and skip it. Deleting the tail of a singly list is O(n)."],
    ["Search, update, reverse, length", "Search and update walk to the node. Reverse turns each next link around. Length counts nodes."],
    ["Complexity", "Access, search, update and length O(n). Insert or delete at head O(1), at a position O(n). Appending is O(1) only with a tail pointer. Space O(n)."],
  ],
  exampleTitle: "Build 1 → 2 → 3 and count its nodes",
  code: code(`head = Node(1, Node(2, Node(3)))
count, node = 0, head
while node:
    count, node = count + 1, node.next`, `int example(void) {
    Node *head = make(1, make(2, make(3, NULL)));
    int count = 0;
    for (Node *node = head; node != NULL; node = node->next) count++;
    return count; // nodes are not freed in this short example
}`),
  algorithms: [
    {
      name: "Core operations (singly linked)", steps: "Positions start at 0. Position 0 is the beginning, and position length appends. Invalid positions change nothing. find returns an index or -1; update returns 1 on success.",
      complexity: "Each is O(n) time in general and O(1) extra space.",
      code: code(`def insert_at(head, pos, val):
    if pos == 0:
        return Node(val, head)
    node = head
    while node and pos > 1:
        node, pos = node.next, pos - 1
    if node and pos == 1:
        node.next = Node(val, node.next)
    return head

def remove_at(head, pos):
    if head is None or pos < 0:
        return head
    if pos == 0:
        return head.next
    node = head
    while node.next and pos > 1:
        node, pos = node.next, pos - 1
    if node.next and pos == 1:
        node.next = node.next.next
    return head

def find(head, val):
    i = 0
    while head:
        if head.val == val:
            return i
        head, i = head.next, i + 1
    return -1

def update(head, pos, val):
    while head and pos > 0:
        head, pos = head.next, pos - 1
    if head is None or pos < 0:
        return False
    head.val = val
    return True`, `Node *insertAt(Node *head, int pos, int val) {
    if (pos == 0) return make(val, head);
    Node *node = head;
    while (node != NULL && pos > 1) { node = node->next; pos--; }
    if (node != NULL && pos == 1) node->next = make(val, node->next);
    return head;
}

Node *removeAt(Node *head, int pos) {
    if (head == NULL || pos < 0) return head;
    if (pos == 0) {
        Node *rest = head->next;
        free(head);
        return rest;
    }
    Node *node = head;
    while (node->next != NULL && pos > 1) { node = node->next; pos--; }
    if (node->next != NULL && pos == 1) {
        Node *old = node->next;
        node->next = old->next;
        free(old);
    }
    return head;
}

int find(Node *head, int val) {
    for (int i = 0; head != NULL; head = head->next, i++) {
        if (head->val == val) return i;
    }
    return -1;
}

int update(Node *head, int pos, int val) {
    while (head != NULL && pos > 0) { head = head->next; pos--; }
    if (head == NULL || pos < 0) return 0;
    head->val = val;
    return 1;
}`),
    },
  ],
  problems: [
    {
      level: "Easy", title: "Reverse a linked list", statement: "Reverse the links and return the new head.", format: "Input: head of a list, possibly empty. Output: new head.",
      example: "Input: 1 → 2 → 3  Output: 3 → 2 → 1", approach: "1. Keep the previous node.\n2. Save current.next.\n3. Point current back, then advance.", complexity: "Time O(n), space O(1)",
      solution: code(`def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev`, `Node *reverse(Node *head) {
    Node *prev = NULL;
    while (head != NULL) {
        Node *next = head->next;
        head->next = prev;
        prev = head;
        head = next;
    }
    return prev;
}`),
    },
    {
      level: "Easy", title: "Find the middle", statement: "Return the middle node; for an even length, the second of the two.", format: "Input: head. Output: middle node, or NULL if empty.",
      example: "Input: 1 → 2 → 3 → 4  Output: node 3", approach: "Move slow one step and fast two. When fast reaches the end, slow is in the middle.", complexity: "Time O(n), space O(1)",
      solution: code(`def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow`, `Node *middle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`),
    },
    {
      level: "Easy", title: "Merge two sorted lists", statement: "Join two separate ascending lists into one by reusing their nodes.", format: "Input: two heads. Output: merged head.",
      example: "Input: 1 → 4, 2 → 3  Output: 1 → 2 → 3 → 4", approach: "1. Choose the smaller first node as head.\n2. Keep attaching the smaller front node.\n3. Attach whatever remains.", complexity: "Time O(n + m), space O(1)",
      solution: code(`def merge(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next`, `Node *merge(Node *a, Node *b) {
    if (a == NULL) return b;
    if (b == NULL) return a;
    Node *head;
    if (a->val <= b->val) { head = a; a = a->next; }
    else { head = b; b = b->next; }
    Node *tail = head;
    while (a != NULL && b != NULL) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a != NULL ? a : b;
    return head;
}`),
    },
    {
      level: "Medium", title: "Detect and remove a cycle", statement: "If the tail links back into the list, break that link and report true.", format: "Input: head. Output: true (1) if a cycle was removed, otherwise false (0).",
      example: "Input: 1 → 2 → 3, with 3 → 2  Output: true; list is 1 → 2 → 3", approach: "1. Slow and fast pointers meet only if there is a cycle.\n2. Move one pointer from head and one from the meeting point to find the cycle’s start.\n3. Break the link into it.", complexity: "Time O(n), space O(1)",
      solution: code(`def remove_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head
            if slow is fast:
                while fast.next is not slow:
                    fast = fast.next
            else:
                while slow.next is not fast.next:
                    slow, fast = slow.next, fast.next
            fast.next = None
            return True
    return False`, `int removeCycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            if (slow == fast) {
                while (fast->next != slow) fast = fast->next;
            } else {
                while (slow->next != fast->next) {
                    slow = slow->next;
                    fast = fast->next;
                }
            }
            fast->next = NULL;
            return 1;
        }
    }
    return 0;
}`),
    },
    {
      level: "Medium", title: "Remove the Nth node from the end", statement: "Delete the nth node counting from the end (1 is the tail). An invalid n changes nothing.", format: "Input: head and n. Output: head.",
      example: "Input: 1 → 2 → 3 → 4, n = 2  Output: 1 → 2 → 4", approach: "1. Move a lead pointer n nodes ahead.\n2. Move lead and a second pointer together.\n3. The second stops just before the target.", complexity: "Time O(length), space O(1)",
      solution: code(`def remove_nth(head, n):
    if n < 1:
        return head
    lead = head
    for _ in range(n):
        if lead is None:
            return head
        lead = lead.next
    if lead is None:
        return head.next
    node = head
    while lead.next:
        node, lead = node.next, lead.next
    node.next = node.next.next
    return head`, `Node *removeNth(Node *head, int n) {
    if (n < 1) return head;
    Node *lead = head;
    for (int i = 0; i < n; i++) {
        if (lead == NULL) return head;
        lead = lead->next;
    }
    if (lead == NULL) {
        Node *rest = head->next;
        free(head);
        return rest;
    }
    Node *node = head;
    while (lead->next != NULL) {
        node = node->next;
        lead = lead->next;
    }
    Node *old = node->next;
    node->next = old->next;
    free(old);
    return head;
}`),
    },
    {
      level: "Hard", title: "Reverse nodes in k-group", statement: "Reverse each complete block of k nodes. Leave a shorter last block as it is.", format: "Input: head and k (1 or less changes nothing). Output: head.",
      example: "Input: 1 → 2 → 3 → 4 → 5, k = 2  Output: 2 → 1 → 4 → 3 → 5", approach: "1. Check that k nodes remain.\n2. Reverse them so the block’s old head points to the rest.\n3. Connect the previous block to the new head.", complexity: "Time O(n), space O(1)",
      solution: code(`def reverse_group(head, k):
    if k <= 1:
        return head
    result, prev_tail, start = head, None, head
    while start:
        probe, count = start, 0
        while count < k and probe:
            probe, count = probe.next, count + 1
        if count < k:
            break
        prev, cur = probe, start
        while cur is not probe:
            cur.next, prev, cur = prev, cur, cur.next
        if prev_tail:
            prev_tail.next = prev
        else:
            result = prev
        prev_tail, start = start, probe
    return result`, `Node *reverseGroup(Node *head, int k) {
    if (k <= 1) return head;
    Node *result = head, *prevTail = NULL, *start = head;
    while (start != NULL) {
        Node *probe = start;
        int count = 0;
        while (count < k && probe != NULL) {
            probe = probe->next;
            count++;
        }
        if (count < k) break;
        Node *prev = probe, *cur = start;
        while (cur != probe) {
            Node *next = cur->next;
            cur->next = prev;
            prev = cur;
            cur = next;
        }
        if (prevTail != NULL) prevTail->next = prev;
        else result = prev;
        prevTail = start;
        start = probe;
    }
    return result;
}`),
    },
  ],
};
