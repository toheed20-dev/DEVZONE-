import type { Language, Lesson } from "../lessons";
import { derive } from "./linked-lists";

const prefix = {
  Python: `class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

`,
  Java: `static class Node {
    int val;
    Node left, right;
    Node(int val, Node left, Node right) { this.val = val; this.left = left; this.right = right; }
}
static Node make(int val, Node left, Node right) { return new Node(val, left, right); }
static int max2(int a, int b) { return a > b ? a : b; }
static int min2(int a, int b) { return a < b ? a : b; }
static void show(int v) { System.out.println(v); }

`,
  "C++": `#include <cstddef>
#include <cstdio>

struct Node { int val; Node *left, *right; };
Node *make(int val, Node *left, Node *right) { return new Node{val, left, right}; }
int max2(int a, int b) { return a > b ? a : b; }
int min2(int a, int b) { return a < b ? a : b; }
void show(int v) { printf("%d\\n", v); }
void freeTree(Node *n) {
    if (n == NULL) return;
    freeTree(n->left);
    freeTree(n->right);
    delete n;
}

`,
  C: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int val; struct Node *left, *right; } Node;
Node *make(int val, Node *left, Node *right) {
    Node *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->val = val;
    n->left = left;
    n->right = right;
    return n;
}
int max2(int a, int b) { return a > b ? a : b; }
int min2(int a, int b) { return a < b ? a : b; }
void show(int v) { printf("%d\\n", v); }
void freeTree(Node *n) {
    if (n == NULL) return;
    freeTree(n->left);
    freeTree(n->right);
    free(n);
}

`,
};
const full = (python: string, d: Record<"Java" | "C++" | "C", string>): Record<Language, string> => ({
  Python: prefix.Python + python, Java: prefix.Java + d.Java, "C++": prefix["C++"] + d["C++"], C: prefix.C + d.C,
});
// Recursive pointer code is written once in C; Java and C++ are derived.
const code = (python: string, c: string) => full(python, derive(c));

const heightC = `int height(Node *n) {
    if (n == NULL) return 0;
    return 1 + max2(height(n->left), height(n->right));
}`;
const heightPy = `def height(n):
    return 0 if n is None else 1 + max(height(n.left), height(n.right))`;

export const trees: Lesson = {
  theory: [
    ["What is it?", "Nodes joined in a hierarchy. One root, every other node has exactly one parent, and there are no cycles."],
    ["Why use it?", "For nested data and fast ordered lookup: file systems, HTML, database indexes, compilers and autocomplete."],
    ["Terminology", "      1        root 1\n     / \\\n    2   3      2 and 3 are siblings, children of 1\n   / \\\n  4   5        4, 5 and 3 are leaves\nAn edge joins parent and child. Depth of 4 is 2 edges. Here height counts nodes on the longest path: 3."],
    ["Binary tree", "Each node has at most two children, left and right."],
    ["Binary search tree", "Left subtree values are smaller and right subtree values larger, so each comparison discards a side."],
    ["Balanced or unbalanced", "Balanced means height stays O(log n). Inserting 1, 2, 3, 4 into a plain BST makes a chain of height 4."],
    ["Full, complete, perfect", "Full: every node has 0 or 2 children. Complete: levels fill left to right, only the last may be partial. Perfect: every level is full."],
    ["AVL tree", "A BST whose subtree heights differ by at most 1. Rotations restore this after changes, giving O(log n)."],
    ["Heap", "A complete binary tree where each parent is at least (max-heap) or at most (min-heap) its children. Used for priority queues. It is not sorted like a BST."],
    ["Trie", "Each edge is a character, so words share prefixes. Lookup is O(word length). Used for autocomplete."],
    ["N-ary tree", "A node may have any number of children, as in folders or a page’s HTML."],
    ["Traversals of the tree above", "Preorder (node, left, right): 1 2 4 5 3\nInorder (left, node, right): 4 2 5 1 3\nPostorder (left, right, node): 4 5 2 3 1\nLevel order (row by row): 1 2 3 4 5\nInorder of a BST is sorted."],
    ["Complexity", "Traversal, counting and searching a plain tree are O(n). BST search, insert and delete are O(h): O(log n) if balanced, O(n) if a chain. Recursion uses O(h) stack."],
  ],
  exampleTitle: "Create a small tree",
  code: code(`root = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(root.left.right.val)`, `void example(void) {
    Node *root = make(1, make(2, make(4, NULL, NULL), make(5, NULL, NULL)), make(3, NULL, NULL));
    show(root->left->right->val); // 5 (nodes are not freed in this short example)
}`),
  algorithms: [
    {
      name: "BST operations", steps: "Insert ignores duplicates. Delete handles a leaf, one child, or two children (copy the smallest value on the right, then delete it). min and max require a non-empty tree.",
      complexity: "O(h) per operation, O(h) stack.",
      code: code(`def insert(root, v):
    if root is None:
        return Node(v)
    if v < root.val:
        root.left = insert(root.left, v)
    elif v > root.val:
        root.right = insert(root.right, v)
    return root

def contains(root, v):
    while root and root.val != v:
        root = root.left if v < root.val else root.right
    return root is not None

def minimum(root):
    while root.left:
        root = root.left
    return root.val

def maximum(root):
    while root.right:
        root = root.right
    return root.val

def remove_value(root, v):
    if root is None:
        return None
    if v < root.val:
        root.left = remove_value(root.left, v)
    elif v > root.val:
        root.right = remove_value(root.right, v)
    elif root.left is None:
        return root.right
    elif root.right is None:
        return root.left
    else:
        root.val = minimum(root.right)
        root.right = remove_value(root.right, root.val)
    return root`, `Node *insert(Node *root, int v) {
    if (root == NULL) return make(v, NULL, NULL);
    if (v < root->val) root->left = insert(root->left, v);
    else if (v > root->val) root->right = insert(root->right, v);
    return root;
}
int contains(Node *root, int v) {
    while (root != NULL && root->val != v) root = v < root->val ? root->left : root->right;
    return root != NULL ? 1 : 0;
}
int minimum(Node *root) {
    while (root->left != NULL) root = root->left;
    return root->val;
}
int maximum(Node *root) {
    while (root->right != NULL) root = root->right;
    return root->val;
}
Node *removeValue(Node *root, int v) {
    if (root == NULL) return NULL;
    if (v < root->val) root->left = removeValue(root->left, v);
    else if (v > root->val) root->right = removeValue(root->right, v);
    else if (root->left == NULL || root->right == NULL) {
        Node *child = root->left != NULL ? root->left : root->right;
        free(root);
        return child;
    } else {
        root->val = minimum(root->right);
        root->right = removeValue(root->right, root->val);
    }
    return root;
}`),
    },
    {
      name: "Count, leaves and height", steps: "Solve for both children, then combine the answers.", complexity: "Time O(n), space O(h).",
      code: code(`def count(n):
    return 0 if n is None else 1 + count(n.left) + count(n.right)

def leaves(n):
    if n is None:
        return 0
    if not n.left and not n.right:
        return 1
    return leaves(n.left) + leaves(n.right)

${heightPy}`, `int count(Node *n) {
    return n == NULL ? 0 : 1 + count(n->left) + count(n->right);
}
int leaves(Node *n) {
    if (n == NULL) return 0;
    if (n->left == NULL && n->right == NULL) return 1;
    return leaves(n->left) + leaves(n->right);
}
${heightC}`),
    },
    {
      name: "Recursive traversals", steps: "The only difference is when the node is visited.", complexity: "Time O(n), space O(h).",
      code: code(`def preorder(n):
    if n:
        print(n.val)
        preorder(n.left)
        preorder(n.right)

def inorder(n):
    if n:
        inorder(n.left)
        print(n.val)
        inorder(n.right)

def postorder(n):
    if n:
        postorder(n.left)
        postorder(n.right)
        print(n.val)`, `void preorder(Node *n) {
    if (n == NULL) return;
    show(n->val);
    preorder(n->left);
    preorder(n->right);
}
void inorder(Node *n) {
    if (n == NULL) return;
    inorder(n->left);
    show(n->val);
    inorder(n->right);
}
void postorder(Node *n) {
    if (n == NULL) return;
    postorder(n->left);
    postorder(n->right);
    show(n->val);
}`),
    },
    {
      name: "Iterative inorder", steps: "1. Push nodes while going left.\n2. Pop and visit.\n3. Move to its right child.", complexity: "Time O(n), space O(h). The C version handles height up to 1000.",
      code: full(`def inorder_iterative(root):
    stack = []
    while root or stack:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        print(root.val)
        root = root.right`, {
        Java: `static void inorderIterative(Node root) {
    java.util.ArrayDeque<Node> stack = new java.util.ArrayDeque<>();
    while (root != null || !stack.isEmpty()) {
        while (root != null) { stack.push(root); root = root.left; }
        root = stack.pop();
        show(root.val);
        root = root.right;
    }
}`,
        "C++": `#include <stack>

void inorderIterative(Node *root) {
    std::stack<Node*> st;
    while (root != NULL || !st.empty()) {
        while (root != NULL) { st.push(root); root = root->left; }
        root = st.top();
        st.pop();
        show(root->val);
        root = root->right;
    }
}`,
        C: `void inorderIterative(Node *root) {
    Node *stack[1000];
    int top = 0;
    while (root != NULL || top > 0) {
        while (root != NULL) { stack[top++] = root; root = root->left; }
        root = stack[--top];
        show(root->val);
        root = root->right;
    }
}`,
      }),
    },
  ],
  problems: [
    { level: "Easy", title: "Maximum depth", statement: "Count the nodes on the longest root-to-leaf path.", format: "Input: root. Output: integer (0 if empty).", example: "Input: tree above  Output: 3", approach: "The depth is 1 plus the deeper child’s depth.", complexity: "Time O(n), space O(h)", solution: code(heightPy, heightC) },
    { level: "Easy", title: "Minimum depth", statement: "Count the nodes on the shortest path from the root to a leaf.", format: "Input: root. Output: integer (0 if empty).", example: "Input: tree above  Output: 2", approach: "A missing child is not a leaf, so follow the other child. Otherwise take the smaller depth.", complexity: "Time O(n), space O(h)", solution: code(`def min_depth(n):
    if n is None:
        return 0
    if n.left is None:
        return 1 + min_depth(n.right)
    if n.right is None:
        return 1 + min_depth(n.left)
    return 1 + min(min_depth(n.left), min_depth(n.right))`, `int minDepth(Node *n) {
    if (n == NULL) return 0;
    if (n->left == NULL) return 1 + minDepth(n->right);
    if (n->right == NULL) return 1 + minDepth(n->left);
    return 1 + min2(minDepth(n->left), minDepth(n->right));
}`) },
    { level: "Easy", title: "Invert a binary tree", statement: "Mirror the tree in place.", format: "Input: root. Output: the same root.", example: "Input: 1(2, 3)  Output: 1(3, 2)", approach: "Invert both children, then swap them.", complexity: "Time O(n), space O(h)", solution: code(`def invert(n):
    if n:
        n.left, n.right = invert(n.right), invert(n.left)
    return n`, `Node *invert(Node *n) {
    if (n == NULL) return NULL;
    Node *left = invert(n->left);
    n->left = invert(n->right);
    n->right = left;
    return n;
}`) },
    { level: "Easy", title: "Same tree", statement: "Decide whether two trees have the same shape and values.", format: "Input: two roots. Output: 1 or 0 (true or false).", example: "Input: 1(2, 3), 1(2, 3)  Output: true", approach: "Both empty match. One empty or different values fail. Otherwise compare both sides.", complexity: "Time O(n), space O(h)", solution: code(`def same(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)`, `int same(Node *a, Node *b) {
    if (a == NULL || b == NULL) return a == b ? 1 : 0;
    return a->val == b->val && same(a->left, b->left) != 0 && same(a->right, b->right) != 0 ? 1 : 0;
}`) },
    { level: "Easy", title: "Symmetric tree", statement: "Decide whether a tree is a mirror of itself.", format: "Input: root. Output: true or false (1 or 0).", example: "Input: 1(2, 2)  Output: true", approach: "Compare the two sides crosswise: outer with outer, inner with inner.", complexity: "Time O(n), space O(h)", solution: code(`def mirror(a, b):
    if a is None or b is None:
        return a is b
    return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)

def symmetric(root):
    return root is None or mirror(root.left, root.right)`, `int mirror(Node *a, Node *b) {
    if (a == NULL || b == NULL) return a == b ? 1 : 0;
    return a->val == b->val && mirror(a->left, b->right) != 0 && mirror(a->right, b->left) != 0 ? 1 : 0;
}
int symmetric(Node *root) {
    return root == NULL ? 1 : mirror(root->left, root->right);
}`) },
    { level: "Medium", title: "Level order traversal", statement: "Print values row by row, left to right.", format: "Input: root. Output: one line per level.", example: "Input: tree above  Output: 1 / 2 3 / 4 5", approach: "Use a queue. Its size at the start of a round is the number of nodes in that level.", complexity: "Time O(n), space O(n)", solution: full(`from collections import deque

def level_order(root):
    queue = deque([root] if root else [])
    while queue:
        row = []
        for _ in range(len(queue)):
            n = queue.popleft()
            row.append(str(n.val))
            queue.extend(c for c in (n.left, n.right) if c)
        print(" ".join(row))`, {
        Java: `static void levelOrder(Node root) {
    java.util.ArrayDeque<Node> q = new java.util.ArrayDeque<>();
    if (root != null) q.add(root);
    while (!q.isEmpty()) {
        for (int left = q.size(); left > 0; left--) {
            Node n = q.poll();
            System.out.print(n.val + (left > 1 ? " " : "\\n"));
            if (n.left != null) q.add(n.left);
            if (n.right != null) q.add(n.right);
        }
    }
}`,
        "C++": `#include <queue>

void levelOrder(Node *root) {
    std::queue<Node*> q;
    if (root) q.push(root);
    while (!q.empty()) {
        for (int left = q.size(); left > 0; left--) {
            Node *n = q.front();
            q.pop();
            printf("%d%s", n->val, left > 1 ? " " : "\\n");
            if (n->left) q.push(n->left);
            if (n->right) q.push(n->right);
        }
    }
}`,
        C: `int nodes(Node *n) { return n ? 1 + nodes(n->left) + nodes(n->right) : 0; }

void levelOrder(Node *root) {
    if (!root) return;
    Node **q = malloc(nodes(root) * sizeof *q);
    if (!q) exit(1);
    int head = 0, tail = 0;
    q[tail++] = root;
    while (head < tail) {
        for (int left = tail - head; left > 0; left--) {
            Node *n = q[head++];
            printf("%d%s", n->val, left > 1 ? " " : "\\n");
            if (n->left) q[tail++] = n->left;
            if (n->right) q[tail++] = n->right;
        }
    }
    free(q);
}`,
      }) },
    { level: "Medium", title: "Validate a BST", statement: "Decide whether every node is strictly between the bounds set by its ancestors.", format: "Input: root. Output: true or false (1 or 0).", example: "Input: 2(1, 3)  Output: true", approach: "Pass the nearest lower and upper ancestor down. Checking only children is not enough.", complexity: "Time O(n), space O(h)", solution: code(`def valid(n, low=None, high=None):
    if n is None:
        return True
    if (low and n.val <= low.val) or (high and n.val >= high.val):
        return False
    return valid(n.left, low, n) and valid(n.right, n, high)`, `int valid(Node *n, Node *low, Node *high) {
    if (n == NULL) return 1;
    if ((low != NULL && n->val <= low->val) || (high != NULL && n->val >= high->val)) return 0;
    return valid(n->left, low, n) != 0 && valid(n->right, n, high) != 0 ? 1 : 0;
}`) },
    { level: "Medium", title: "Lowest common ancestor", statement: "Find the deepest node that has both values in its subtree.", format: "Input: root and two values that exist; all values unique. Output: node.", example: "Input: tree above, 4 and 5  Output: 2", approach: "Return a node when found. If both sides report one, the current node is the answer.", complexity: "Time O(n), space O(h)", solution: code(`def lca(root, p, q):
    if root is None or root.val in (p, q):
        return root
    left, right = lca(root.left, p, q), lca(root.right, p, q)
    if left and right:
        return root
    return left or right`, `Node *lca(Node *root, int p, int q) {
    if (root == NULL || root->val == p || root->val == q) return root;
    Node *left = lca(root->left, p, q);
    Node *right = lca(root->right, p, q);
    if (left != NULL && right != NULL) return root;
    return left != NULL ? left : right;
}`) },
    { level: "Medium", title: "Diameter", statement: "Find the number of edges on the longest path between any two nodes.", format: "Input: root. Output: integer.", example: "Input: tree above  Output: 3", approach: "The longest path either passes through the root (left height + right height) or lies in one subtree.", complexity: "Time O(n × h), space O(h)", solution: code(`${heightPy}

def diameter(n):
    if n is None:
        return 0
    through = height(n.left) + height(n.right)
    return max(through, diameter(n.left), diameter(n.right))`, `${heightC}
int diameter(Node *n) {
    if (n == NULL) return 0;
    int through = height(n->left) + height(n->right);
    return max2(through, max2(diameter(n->left), diameter(n->right)));
}`) },
    { level: "Medium", title: "Kth smallest in a BST", statement: "Return the kth smallest value, counting from 1.", format: "Input: BST root and k. Output: value, or -1 if k is out of range.", example: "Input: 2(1, 3), k = 2  Output: 2", approach: "Count the left subtree. That tells whether the answer is left, here or right.", complexity: "Time O(n × h) worst, space O(h)", solution: code(`def count(n):
    return 0 if n is None else 1 + count(n.left) + count(n.right)

def kth(root, k):
    if root is None:
        return -1
    left = count(root.left)
    if k <= left:
        return kth(root.left, k)
    if k == left + 1:
        return root.val
    return kth(root.right, k - left - 1)`, `int count(Node *n) {
    return n == NULL ? 0 : 1 + count(n->left) + count(n->right);
}
int kth(Node *root, int k) {
    if (root == NULL) return -1;
    int left = count(root->left);
    if (k <= left) return kth(root->left, k);
    if (k == left + 1) return root->val;
    return kth(root->right, k - left - 1);
}`) },
    { level: "Medium", title: "Balanced binary tree", statement: "Decide whether every node’s two subtree heights differ by at most 1.", format: "Input: root. Output: true or false (1 or 0).", example: "Input: 1(2(3), none)  Output: false", approach: "Compute heights bottom-up, using -1 to mean already unbalanced.", complexity: "Time O(n), space O(h)", solution: code(`def check(n):
    if n is None:
        return 0
    l, r = check(n.left), check(n.right)
    if l < 0 or r < 0 or abs(l - r) > 1:
        return -1
    return 1 + max(l, r)

def balanced(root):
    return check(root) >= 0`, `int check(Node *n) {
    if (n == NULL) return 0;
    int l = check(n->left), r = check(n->right);
    if (l < 0 || r < 0 || l - r > 1 || r - l > 1) return -1;
    return 1 + max2(l, r);
}
int balanced(Node *root) {
    return check(root) >= 0 ? 1 : 0;
}`) },
    { level: "Hard", title: "Maximum path sum", statement: "Find the largest sum along any path of connected nodes that does not revisit a node.", format: "Input: non-empty root. Output: integer; sums fit in 32 bits.", example: "Input: -10(9, 20(15, 7))  Output: 42", approach: "1. Each node offers its parent one downward branch; ignore negative ones.\n2. Also score the path joining both branches here.", complexity: "Time O(n), space O(h)", solution: code(`def max_path_sum(root):
    best = root.val
    def gain(n):
        nonlocal best
        if n is None:
            return 0
        l, r = max(0, gain(n.left)), max(0, gain(n.right))
        best = max(best, n.val + l + r)
        return n.val + max(l, r)
    gain(root)
    return best`, `int best;
int gain(Node *n) {
    if (n == NULL) return 0;
    int l = max2(0, gain(n->left)), r = max2(0, gain(n->right));
    best = max2(best, n->val + l + r);
    return n->val + max2(l, r);
}
int maxPathSum(Node *root) {
    best = root->val;
    gain(root);
    return best;
}`) },
  ],
};
