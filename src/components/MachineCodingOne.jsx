import { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";

const PROBLEMS = [
  // ── JAVASCRIPT LOGIC ──────────────────────────────────────────
  {
    id: 1,
    title: "Implement debounce()",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["JS", "Closure", "Timer"],
    category: "JS Logic",
    description: `Implement a debounce function from scratch (no lodash).

debounce(fn, delay) should return a new function that:
• Delays calling fn until delay ms have passed since the last call
• Resets the timer on every new call
• Passes arguments through to fn correctly

Example:
const log = debounce((x) => console.log(x), 300);
log("a"); log("b"); log("c");
// Only logs "c" after 300ms

Test cases to handle:
1. Basic delay
2. Multiple rapid calls → only last fires
3. Arguments passed correctly
4. Called again after delay → fires again

Bonus: Add a .cancel() method to clear pending call`,
    hints: [
      "Use a closure to store the timer: let timer = null",
      "clearTimeout(timer) at the start of every call, then setTimeout again",
      "Return a regular function (not arrow) if you need 'this' context",
      "For .cancel(): return function with a cancel property that calls clearTimeout",
    ],
    evaluation:
      "Evaluate this JavaScript debounce implementation. Check: closure correctness, timer reset logic, argument forwarding, edge cases. Score /10.",
  },
  {
    id: 2,
    title: "Implement throttle()",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["JS", "Closure", "Timer"],
    category: "JS Logic",
    description: `Implement throttle(fn, limit) from scratch.

throttle ensures fn is called at most once per 'limit' ms, no matter how often the throttled version is invoked.

Example:
const save = throttle(() => console.log("saved"), 1000);
// If called 10 times in 500ms → only fires once immediately

Difference from debounce:
• Debounce: fires AFTER inactivity
• Throttle: fires at most ONCE per interval

Test:
• Fires immediately on first call
• Subsequent calls within limit are ignored
• After limit ms passes, next call fires again

Bonus: Trailing call — also fire once after the last ignored call`,
    hints: [
      "Use a flag: let inThrottle = false",
      "Set inThrottle = true on call, then setTimeout to reset it to false",
      "First call fires immediately, rest are blocked until flag resets",
      "Trailing: store last args in closure and fire them in the setTimeout callback",
    ],
    evaluation:
      "Evaluate this JavaScript throttle implementation. Check: immediate first call, correct blocking, flag reset, argument forwarding. Score /10.",
  },
  {
    id: 3,
    title: "Deep Clone an Object",
    difficulty: "Tiny",
    time: "15 min",
    tags: ["JS", "Recursion", "Objects"],
    category: "JS Logic",
    description: `Write a deepClone(obj) function that deep clones any JavaScript value.

Must handle:
• Primitives (return as-is)
• Arrays
• Plain objects
• Nested structures (deeply nested)
• null and undefined
• Date objects (clone properly, not reference)
• Functions (return as-is)

Must NOT use:
• JSON.parse(JSON.stringify()) — fails on Date, undefined, functions
• structuredClone (too easy, interviewer wants logic)

Example:
const a = { x: 1, arr: [1, 2, { deep: true }], d: new Date() };
const b = deepClone(a);
b.arr[2].deep = false;
console.log(a.arr[2].deep); // still true ✓

Bonus: Handle circular references`,
    hints: [
      "Base case: if not object or null → return value as-is",
      "Check Array.isArray first, then typeof === 'object'",
      "For Date: return new Date(obj.getTime())",
      "Recurse: Object.keys(obj).forEach(key => clone[key] = deepClone(obj[key]))",
    ],
    evaluation:
      "Evaluate this deepClone implementation. Check: primitives, arrays, nested objects, Date handling, no mutation of original. Score /10.",
  },
  {
    id: 4,
    title: "Flatten Nested Array",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["JS", "Recursion", "Arrays"],
    category: "JS Logic",
    description: `Write flatten(arr, depth) that flattens a nested array.

Requirements:
• flatten([1, [2, [3, [4]]]]) → [1, 2, 3, 4]  (infinite depth)
• flatten([1, [2, [3]]], 1) → [1, 2, [3]]  (depth=1)
• Should not mutate original array
• Handle empty arrays, mixed types

Write 3 versions:
1. Recursive version
2. Using Array.prototype.reduce
3. Iterative version using a stack (no recursion)

Example:
flatten([1, [2, 3], [4, [5, 6]]]) → [1, 2, 3, 4, 5, 6]
flatten([1, [2, [3]]], 1) → [1, 2, [3]]`,
    hints: [
      "Recursive: if Array.isArray(item) → flatten(item) else → push item",
      "Reduce: arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatten(val) : val), [])",
      "Stack: while stack has items, pop — if array spread into stack, else push to result",
      "For depth: decrement depth on each level of recursion",
    ],
    evaluation:
      "Evaluate all 3 flatten implementations. Check: correct output, depth handling, no mutation, edge cases. Score /10.",
  },
  {
    id: 5,
    title: "Implement Promise.all()",
    difficulty: "Small",
    time: "15 min",
    tags: ["JS", "Promises", "Async"],
    category: "JS Logic",
    description: `Implement myPromiseAll(promises) that mimics Promise.all().

Rules:
• Takes an array of promises
• Resolves with array of results IN ORDER when all resolve
• Rejects immediately if ANY promise rejects (short-circuit)
• Non-promise values should be treated as resolved values
• Empty array → resolves with []

Example:
myPromiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3),
]).then(console.log); // [1, 2, 3]

myPromiseAll([
  Promise.resolve(1),
  Promise.reject("error"),
]).catch(console.log); // "error"

Bonus: Also implement myPromiseAllSettled()`,
    hints: [
      "Return new Promise((resolve, reject) => { ... })",
      "Keep a results array and a counter of resolved promises",
      "results[i] = value (not push!) to preserve order",
      "When counter === promises.length → resolve(results)",
    ],
    evaluation:
      "Evaluate this Promise.all implementation. Check: order preservation, early reject, non-promise values, empty array, counter logic. Score /10.",
  },
  {
    id: 6,
    title: "Implement curry()",
    difficulty: "Small",
    time: "15 min",
    tags: ["JS", "Closure", "FP"],
    category: "JS Logic",
    description: `Implement curry(fn) that converts a function into a curried version.

A curried function can be called with arguments one at a time, returning a new function until all arguments are provided.

Example:
const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);

curriedAdd(1)(2)(3);     // 6
curriedAdd(1, 2)(3);     // 6
curriedAdd(1)(2, 3);     // 6
curriedAdd(1, 2, 3);     // 6

Requirements:
• Works for any function with any number of arguments
• Supports partial application (multiple args at once)
• Uses fn.length to know when to call the original

Bonus: Implement a placeholder curry where _ means "fill later"
curry(add)(_, 2)(1, 3) // 6`,
    hints: [
      "Use fn.length to know total args needed",
      "Collect args: function curried(...args) { if (args.length >= fn.length) return fn(...args) }",
      "else: return (...moreArgs) => curried(...args, ...moreArgs)",
      "This is recursive — curried calls itself with accumulated args",
    ],
    evaluation:
      "Evaluate this curry implementation. Check: single args, partial application, fn.length usage, works for any arity. Score /10.",
  },
  {
    id: 7,
    title: "Implement memoize()",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["JS", "Cache", "Closure"],
    category: "JS Logic",
    description: `Implement memoize(fn) that caches results of expensive function calls.

Requirements:
• Cache result based on arguments
• Return cached result on same args (don't re-run fn)
• Works for functions with multiple args

Example:
let callCount = 0;
const expensive = memoize((n) => { callCount++; return n * 2; });
expensive(5); // 10, callCount = 1
expensive(5); // 10, callCount still 1 (cached!)
expensive(6); // 12, callCount = 2

Bonus challenges:
1. Cache with TTL (expires after N ms)
2. Cache with max size (LRU eviction)
3. Handle functions with object arguments (deep equality key)`,
    hints: [
      "Use a Map or object as cache: const cache = new Map()",
      "Key: JSON.stringify(args) for multiple arguments",
      "if (cache.has(key)) return cache.get(key)",
      "else: compute, cache.set(key, result), return result",
    ],
    evaluation:
      "Evaluate this memoize implementation. Check: caching correctness, multi-arg support, cache key strategy, no re-computation. Score /10.",
  },
  {
    id: 8,
    title: "EventEmitter Class",
    difficulty: "Small",
    time: "20 min",
    tags: ["JS", "OOP", "Design Pattern"],
    category: "JS Logic",
    description: `Build an EventEmitter class with on, off, emit, and once methods.

API:
• emitter.on(event, listener) — subscribe to event
• emitter.off(event, listener) — unsubscribe
• emitter.emit(event, ...args) — fire all listeners with args
• emitter.once(event, listener) — subscribe but auto-remove after first call

Example:
const emitter = new EventEmitter();

const greet = (name) => console.log("Hello", name);
emitter.on("greet", greet);
emitter.emit("greet", "Avinash"); // "Hello Avinash"
emitter.emit("greet", "World");   // "Hello World"
emitter.off("greet", greet);
emitter.emit("greet", "Again");   // nothing

emitter.once("login", () => console.log("First login!"));
emitter.emit("login"); // "First login!"
emitter.emit("login"); // nothing

Bonus: emitter.removeAllListeners(event?)`,
    hints: [
      "Store listeners: this.events = {} — key: event name, value: array of listeners",
      "on: push to this.events[event] array (create array if needed)",
      "off: filter out the specific listener from the array",
      "once: wrap listener in a function that calls off after first invocation",
    ],
    evaluation:
      "Evaluate this EventEmitter implementation. Check: on/off/emit correctness, once auto-removal, multiple listeners per event, argument forwarding. Score /10.",
  },
  {
    id: 9,
    title: "groupBy() Utility",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["JS", "Arrays", "FP"],
    category: "JS Logic",
    description: `Implement groupBy(arr, key) — like lodash's _.groupBy.

Takes an array and a key (string or function), returns an object grouping items by that key.

Example 1 — string key:
groupBy([
  { name: "Alice", dept: "Eng" },
  { name: "Bob", dept: "Design" },
  { name: "Carol", dept: "Eng" },
], "dept")
// { Eng: [{Alice...}, {Carol...}], Design: [{Bob...}] }

Example 2 — function key:
groupBy([1.2, 1.8, 2.1, 2.9, 3.0], Math.floor)
// { 1: [1.2, 1.8], 2: [2.1, 2.9], 3: [3.0] }

Requirements:
• Works with string key or function key
• Preserves item order within groups
• Empty array → {}

Bonus: Also write countBy(arr, key) — same but stores count instead of items`,
    hints: [
      "Use reduce: arr.reduce((acc, item) => { ... }, {})",
      "Get the group key: typeof key === 'function' ? key(item) : item[key]",
      "If acc[groupKey] doesn't exist, initialize to []",
      "Push item to acc[groupKey], return acc",
    ],
    evaluation:
      "Evaluate this groupBy implementation. Check: string key, function key, order preservation, empty input. Score /10.",
  },
  {
    id: 10,
    title: "Implement pipe() / compose()",
    difficulty: "Small",
    time: "15 min",
    tags: ["JS", "FP", "Higher-Order"],
    category: "JS Logic",
    description: `Implement pipe() and compose() for function composition.

pipe(f, g, h)(x) = h(g(f(x)))  — left to right
compose(f, g, h)(x) = f(g(h(x))) — right to left

Example:
const double = x => x * 2;
const addOne = x => x + 1;
const square = x => x * x;

pipe(double, addOne, square)(3)
// double(3) = 6, addOne(6) = 7, square(7) = 49

compose(square, addOne, double)(3)
// double(3) = 6, addOne(6) = 7, square(7) = 49

Requirements:
• Accept any number of functions
• Return a new function
• Each fn receives output of previous fn

Bonus: asyncPipe — same but supports async functions (await each step)`,
    hints: [
      "pipe: use reduce — fns.reduce((acc, fn) => fn(acc), initialValue)",
      "Return a function: (...args) => fns.reduce((v, f) => f(v), fns[0](...args))",
      "compose: same but fns.reduceRight() instead of reduce",
      "asyncPipe: use async reduce with await: async (acc, fn) => fn(await acc)",
    ],
    evaluation:
      "Evaluate pipe and compose implementations. Check: correct order, any number of fns, argument passing, async bonus. Score /10.",
  },
  {
    id: 11,
    title: "LRU Cache",
    difficulty: "Medium",
    time: "25 min",
    tags: ["JS", "Data Structure", "OOP"],
    category: "JS Logic",
    description: `Implement an LRU (Least Recently Used) Cache class.

API:
• new LRUCache(capacity) — max items to store
• cache.get(key) — returns value or -1 if not found (counts as recent use)
• cache.put(key, value) — adds/updates item; evicts LRU item if at capacity

Rules:
• get() and put() must be O(1) time
• Most recently used stays, least recently used is evicted first

Example:
const cache = new LRUCache(2);
cache.put(1, 1);   // cache: {1:1}
cache.put(2, 2);   // cache: {1:1, 2:2}
cache.get(1);      // returns 1 — now 1 is most recent
cache.put(3, 3);   // evicts key 2 — cache: {1:1, 3:3}
cache.get(2);      // returns -1 (evicted)

Hint: Use a Map (maintains insertion order) + move accessed items to end`,
    hints: [
      "Use JavaScript Map — it maintains insertion order and is O(1) for get/set/delete",
      "On get: delete the key, re-insert it (moves to end = most recent)",
      "On put: if key exists, delete first. Then set. If size > capacity, delete map.keys().next().value (first = LRU)",
      "map.keys().next().value gets the oldest (first inserted) key",
    ],
    evaluation:
      "Evaluate this LRU Cache implementation. Check: O(1) operations, correct eviction order, get updates recency, capacity enforcement. Score /10.",
  },

  // ── SMALL UI COMPONENTS ───────────────────────────────────────
  {
    id: 12,
    title: "Star Rating Component",
    difficulty: "Tiny",
    time: "15 min",
    tags: ["React", "State", "Events"],
    category: "Small UI",
    description: `Build a reusable StarRating React component.

Props:
• total={5} — number of stars
• defaultValue={0} — initial rating
• onChange={(rating) => {}} — callback on select
• readOnly={false} — disable interaction

Behaviour:
• Hover: highlight stars up to hovered star (preview)
• Click: set rating permanently
• Un-hover: show the selected rating again
• Half-star: not needed

Styling:
• Empty star: ☆ or outlined
• Filled star: ★ or filled, golden color
• Hovered: slightly lighter gold
• Size: at least 28px

Usage demo:
<StarRating total={5} defaultValue={3} onChange={(r) => console.log(r)} />

Bonus: Add label that says "3 out of 5 stars" for accessibility`,
    hints: [
      "State: const [rating, setRating] = useState(defaultValue) and const [hovered, setHovered] = useState(0)",
      "Render array: Array.from({ length: total }, (_, i) => i + 1).map(...)",
      "Each star: onMouseEnter={() => setHovered(i)}, onMouseLeave={() => setHovered(0)}",
      "Star is filled if: i <= (hovered || rating)",
    ],
    evaluation:
      "Evaluate this StarRating component. Check: hover preview, click to set, readOnly prop, correct fill logic, onChange fires. Score /10.",
  },
  {
    id: 13,
    title: "Accordion Component",
    difficulty: "Tiny",
    time: "15 min",
    tags: ["React", "State", "Animation"],
    category: "Small UI",
    description: `Build an Accordion component with expand/collapse behavior.

Data format:
const items = [
  { id: 1, title: "What is React?", content: "React is a JS library..." },
  { id: 2, title: "What is a Hook?", content: "Hooks are functions that..." },
  { id: 3, title: "What is JSX?", content: "JSX is syntax sugar for..." },
];

Requirements:
• Click header → expand that item, show content
• Click again → collapse
• Only ONE item open at a time (like FAQ sections)

Bonus mode — allow multiple open:
• Add allowMultiple prop
• When allowMultiple={true}, any number of items can be open

Styling:
• Arrow icon that rotates 90° or 180° when open
• Smooth height transition on expand/collapse
• Chevron: ▼ / ▲ or > / v

Bonus: Animate content with CSS transition (max-height trick)`,
    hints: [
      "Single open: const [openId, setOpenId] = useState(null)",
      "Toggle: setOpenId(id === openId ? null : id)",
      "Multiple: const [openIds, setOpenIds] = useState(new Set())",
      "Height animation: transition: max-height 0.3s ease — set max-height: 0 or 500px",
    ],
    evaluation:
      "Evaluate this Accordion. Check: single/multiple mode, toggle logic, correct open state tracking, smooth animation, arrow rotation. Score /10.",
  },
  {
    id: 14,
    title: "OTP Input Component",
    difficulty: "Small",
    time: "20 min",
    tags: ["React", "Refs", "UX"],
    category: "Small UI",
    description: `Build a 6-digit OTP input like you see in login flows.

Requirements:
• 6 separate single-character input boxes
• Typing a digit auto-focuses next box
• Backspace on empty box → focus previous box
• Paste: if user pastes "123456", it fills all boxes
• Only numeric input allowed (block letters)
• When all 6 filled → call onComplete(otp) with full OTP string
• Show a "Verify" button that is disabled until all 6 filled

Bonus:
• Auto-select content on focus (so typing replaces it)
• Shake animation on wrong OTP
• Resend OTP countdown timer (60s)`,
    hints: [
      "Use array of refs: const inputRefs = useRef(Array.from({ length: 6 }, () => createRef()))",
      "State: const [otp, setOtp] = useState(Array(6).fill(''))",
      "On change: update index, if value filled → focus inputRefs[i+1]?.current",
      "On keyDown backspace: if otp[i] empty → focus inputRefs[i-1]?.current",
    ],
    evaluation:
      "Evaluate this OTP Input. Check: auto-focus next, backspace focus previous, paste handling, numeric only, onComplete fires correctly. Score /10.",
  },
  {
    id: 15,
    title: "Toast Notification System",
    difficulty: "Small",
    time: "20 min",
    tags: ["React", "State", "Animation"],
    category: "Small UI",
    description: `Build a toast notification system (like react-hot-toast).

API:
• toast.success("Message") — green toast
• toast.error("Message") — red toast
• toast.info("Message") — blue toast
• toast.warning("Message") — yellow toast

Requirements:
• Toasts appear in top-right corner
• Auto-dismiss after 3 seconds
• Show at most 5 toasts at once
• Manual dismiss (× button)
• Stack multiple toasts vertically
• Each toast has icon + message

Bonus:
• Slide-in animation from right
• Progress bar countdown showing time left
• toast(message, { duration: 5000 }) custom duration`,
    hints: [
      "Store toasts: const [toasts, setToasts] = useState([])",
      "Add toast: setToasts(prev => [...prev, { id: Date.now(), type, message }])",
      "Auto-remove: useEffect with setTimeout per toast — remove by id",
      "Position: fixed top-right with position:fixed, top:20, right:20, zIndex:9999",
    ],
    evaluation:
      "Evaluate this Toast system. Check: all 4 types, auto-dismiss, manual dismiss, stacking, no memory leaks in useEffect cleanup. Score /10.",
  },
  {
    id: 16,
    title: "Pagination Component",
    difficulty: "Small",
    time: "20 min",
    tags: ["React", "Math", "State"],
    category: "Small UI",
    description: `Build a reusable Pagination component.

Props:
• totalItems={100}
• itemsPerPage={10}
• onPageChange={(page) => {}}
• currentPage={1}

Display:
• Previous / Next buttons
• Page numbers with smart truncation:
  - If total pages ≤ 7: show all page numbers
  - If more: show [1] ... [4][5][6] ... [10] pattern
• Highlight current page
• Disable Prev on page 1, Next on last page

Demo: Hook it up to a list of 100 dummy items, show 10 per page.

Bonus:
• Jump to page input
• Items per page selector (10 / 25 / 50)`,
    hints: [
      "Total pages: Math.ceil(totalItems / itemsPerPage)",
      "Truncation: always show first, last, and 2 around current; add '...' elsewhere",
      "Build getPageNumbers() that returns array like [1,'...',4,5,6,'...',10]",
      "Disable Prev: currentPage === 1, Disable Next: currentPage === totalPages",
    ],
    evaluation:
      "Evaluate this Pagination. Check: correct page count, truncation logic, Prev/Next disable, onPageChange fires, demo list works. Score /10.",
  },
  {
    id: 17,
    title: "Modal / Dialog Component",
    difficulty: "Tiny",
    time: "15 min",
    tags: ["React", "Portal", "Accessibility"],
    category: "Small UI",
    description: `Build a reusable Modal component.

Props:
• isOpen={true/false}
• onClose={() => {}}
• title="Modal Title"
• children — content inside modal

Requirements:
• Render via React Portal (document.body)
• Dark backdrop overlay (semi-transparent)
• Click outside modal → close
• Escape key → close
• Prevent body scroll when modal is open
• Smooth fade-in animation
• Close button (×) in header

Usage:
<Modal isOpen={show} onClose={() => setShow(false)} title="Confirm Delete">
  <p>Are you sure?</p>
  <button onClick={() => setShow(false)}>Cancel</button>
  <button>Delete</button>
</Modal>

Bonus: Focus trap — tab key stays inside modal`,
    hints: [
      "ReactDOM.createPortal(content, document.body) to render outside root",
      "useEffect to add/remove Escape keydown listener and body overflow:hidden",
      "Backdrop click: onClick on overlay div, but stopPropagation on modal itself",
      "Return null when !isOpen to avoid rendering",
    ],
    evaluation:
      "Evaluate this Modal. Check: Portal usage, backdrop click close, Escape key, scroll lock, animation, cleanup in useEffect. Score /10.",
  },
  {
    id: 18,
    title: "Tabs Component",
    difficulty: "Tiny",
    time: "15 min",
    tags: ["React", "State", "Accessibility"],
    category: "Small UI",
    description: `Build a flexible Tabs component.

Two usage patterns:

Pattern 1 — Uncontrolled (manages own state):
<Tabs defaultTab="profile">
  <Tab id="profile" label="Profile">Profile content</Tab>
  <Tab id="settings" label="Settings">Settings content</Tab>
  <Tab id="billing" label="Billing">Billing content</Tab>
</Tabs>

Pattern 2 — Controlled (parent manages state):
<Tabs activeTab={tab} onTabChange={setTab}>
  ...
</Tabs>

Requirements:
• Active tab highlighted with underline or background
• Smooth transition between tab content
• Keyboard nav: Left/Right arrow keys to switch tabs
• Disabled tab support: <Tab id="x" label="x" disabled>

Bonus:
• Lazy rendering — only render active tab content (not all)
• Vertical tabs variant`,
    hints: [
      "Uncontrolled: const [active, setActive] = useState(defaultTab)",
      "Controlled: use activeTab prop if provided, else internal state",
      "Extract Tab components' props in parent via React.Children.map",
      "Keyboard: onKeyDown on tab buttons — ArrowLeft/Right change index",
    ],
    evaluation:
      "Evaluate this Tabs component. Check: uncontrolled/controlled modes, active highlight, keyboard nav, disabled tab, children API. Score /10.",
  },
  {
    id: 19,
    title: "File Upload with Drag & Drop",
    difficulty: "Small",
    time: "25 min",
    tags: ["React", "File API", "DnD"],
    category: "Small UI",
    description: `Build a drag-and-drop file upload component.

Requirements:
• Click to open file picker OR drag files onto the zone
• Drag-over: highlight the drop zone (dashed border, color change)
• Show preview for image files (thumbnail)
• Non-image files: show icon + filename + size
• Multiple files supported
• Remove individual files (× button)
• File size limit: 5MB per file — show error if exceeded
• Accepted types: images, PDF, .doc (show error for others)

Display per file:
• Thumbnail (if image) or file-type icon
• Filename + size (formatted: 1.2 MB)
• Remove button

Bonus:
• Upload progress bar (simulate with setTimeout)
• Show total size of all selected files`,
    hints: [
      "onDragOver: e.preventDefault() + setDragging(true). onDrop: e.preventDefault(), read e.dataTransfer.files",
      "File preview: URL.createObjectURL(file) for images",
      "File size: (file.size / 1024 / 1024).toFixed(2) + ' MB'",
      "Cleanup: call URL.revokeObjectURL() in useEffect cleanup to avoid memory leaks",
    ],
    evaluation:
      "Evaluate this File Upload. Check: drag & drop works, image preview, size validation, type validation, remove file, multiple files. Score /10.",
  },
  {
    id: 20,
    title: "Progress Bar Component",
    difficulty: "Tiny",
    time: "10 min",
    tags: ["React", "CSS", "Animation"],
    category: "Small UI",
    description: `Build a versatile ProgressBar component with multiple variants.

Variants to implement:
1. Linear Progress — horizontal bar with percentage
2. Circular Progress — SVG circle that fills based on value
3. Step Progress — show step 2 of 5 with dots/segments

Props (linear):
• value={75} — 0 to 100
• color="blue" — accent color
• showLabel={true} — show "75%" text
• animated={true} — animated fill transition
• striped={true} — diagonal stripe pattern

Props (circular):
• value={60}
• size={80}
• strokeWidth={8}

Demo: A button that increments progress by 10% each click, resets at 100%.

Bonus: Indeterminate mode — bouncing animation when value is unknown`,
    hints: [
      "Linear: width: `${value}%` with transition: width 0.4s ease",
      "Circular SVG: use stroke-dasharray and stroke-dashoffset on a circle element",
      "Circumference: 2 * Math.PI * radius. Offset: circumference * (1 - value/100)",
      "Striped: CSS repeating-linear-gradient at 45deg with alternating colors",
    ],
    evaluation:
      "Evaluate all progress bar variants. Check: linear fill logic, SVG circle math, step indicator, animation smoothness, demo works. Score /10.",
  },

  // ── MEDIUM UI ─────────────────────────────────────────────────
  {
    id: 21,
    title: "Infinite Scroll Feed",
    difficulty: "Medium",
    time: "30 min",
    tags: ["React", "IntersectionObserver", "API"],
    category: "Medium UI",
    description: `Build an infinite scroll feed that fetches paginated data.

• Fetch from: https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10
• Load more automatically when user scrolls to bottom
• Loading spinner while fetching
• "No more posts" when all data loaded
• Each card: title, body (truncated 100 chars), user avatar placeholder
• No duplicate fetches (loading guard)

Bonus:
• Back to Top button after 300px scroll
• Debounce scroll listener`,
    hints: [
      "Use IntersectionObserver on a sentinel div placed after the last post",
      "State: const [page, setPage] = useState(1), const [hasMore, setHasMore] = useState(true)",
      "Guard: if (isLoading || !hasMore) return; in the observer callback",
      "Set hasMore=false when API returns fewer items than limit",
    ],
    evaluation:
      "Evaluate this Infinite Scroll. Check: IntersectionObserver, loading guard, hasMore flag, no duplicate fetches, spinner, end message. Score /10.",
  },
  {
    id: 22,
    title: "Typeahead Search",
    difficulty: "Medium",
    time: "25 min",
    tags: ["React", "Debounce", "Keyboard Nav"],
    category: "Medium UI",
    description: `Build a typeahead/autocomplete search with keyboard navigation.

• API: https://dummyjson.com/products/search?q={query}
• Debounce 300ms
• Highlight matched text in results
• Keyboard: Up/Down arrows navigate, Enter selects, Escape closes
• Loading state, empty state
• Click outside to close
• Cache previous results

Bonus: Recent searches stored in localStorage`,
    hints: [
      "Debounce via useEffect: setTimeout + return () => clearTimeout",
      "activeIndex state for keyboard nav, reset to -1 on new query",
      "Highlight: str.split(query) and wrap query with <mark> tag",
      "useRef on container + document click listener for outside click",
    ],
    evaluation:
      "Evaluate this Typeahead. Check: debounce, keyboard nav, text highlight, loading/empty states, outside click, cache. Score /10.",
  },
  {
    id: 23,
    title: "Kanban Board (Drag & Drop)",
    difficulty: "Medium",
    time: "45 min",
    tags: ["React", "DnD", "State"],
    category: "Medium UI",
    description: `Build a Kanban board with drag-and-drop task management.

Columns: "To Do", "In Progress", "Done"
• Drag tasks between columns
• Add task (+ button → input → Enter)
• Delete task (× button)
• Task count badge on column header

Initial data:
• To Do: ["Set up project", "Design DB schema"]
• In Progress: ["Build auth API"]
• Done: ["Init repo"]

Bonus: localStorage persistence, task priority colors`,
    hints: [
      "HTML5 DnD: onDragStart store taskId+sourceCol in dataTransfer",
      "onDragOver: e.preventDefault() to allow drop",
      "onDrop: parse dataTransfer, remove from source, add to target",
      "State: { todo: [], inProgress: [], done: [] } — update immutably",
    ],
    evaluation:
      "Evaluate this Kanban. Check: DnD between columns, add task, delete task, immutable state updates, no bugs. Score /10.",
  },
  {
    id: 24,
    title: "Multi-Step Form with Validation",
    difficulty: "Medium",
    time: "40 min",
    tags: ["React", "Validation", "UX"],
    category: "Medium UI",
    description: `Build a multi-step registration form.

Step 1 — Personal: Name (required), Email (valid), Phone (10 digits)
Step 2 — Address: Street, City, State (dropdown), Pincode (6 digits)
Step 3 — Account: Username (4+ chars, alphanumeric), Password (8+, 1 uppercase, 1 number), Confirm match
Step 4 — Review: show all data + Submit

• Progress bar at top
• Validate before Next
• Inline errors per field
• Back preserves data
• Success screen on submit

Bonus: Slide animation between steps`,
    hints: [
      "Single formData object: const [formData, setFormData] = useState({})",
      "Validate per step returning errors object: {} means valid",
      "Show errors only after first 'Next' attempt: touched state",
      "Progress: (currentStep / totalSteps) * 100 → width of bar",
    ],
    evaluation:
      "Evaluate this Multi-Step Form. Check: validation rules all correct, error display, back preserves data, review step, submit flow. Score /10.",
  },
  {
    id: 25,
    title: "Data Table with Sort, Filter & Pagination",
    difficulty: "Hard",
    time: "50 min",
    tags: ["React", "State", "Performance"],
    category: "Medium UI",
    description: `Build a full-featured data table component.

Use this data: fetch from https://dummyjson.com/users?limit=100

Columns: Name, Email, Age, Company, Department

Features:
• Sort by any column (click header → asc → desc → none)
• Search/filter across all columns
• Pagination: 10 per page, page selector
• Column visibility toggle (show/hide columns)
• Row selection with checkboxes (select all)
• Show count: "Showing 1–10 of 100 results"

Performance:
• useMemo for sorted+filtered data
• Only render visible rows

Bonus: Export selected rows to CSV`,
    hints: [
      "Pipeline: data → filter → sort → paginate (in that order)",
      "useMemo for each step to avoid recompute on unrelated re-renders",
      "Sort state: { column: null, direction: 'asc' | 'desc' }",
      "CSV export: join rows with commas, create Blob, trigger download link",
    ],
    evaluation:
      "Evaluate this Data Table. Check: sort logic, filter correctness, pagination, column toggle, useMemo usage, row selection, export. Score /10.",
  },
  {
    id: 26,
    title: "useDebounce & useFetch Custom Hooks",
    difficulty: "Small",
    time: "20 min",
    tags: ["React", "Custom Hooks", "AbortController"],
    category: "Custom Hooks",
    description: `Build two custom hooks from scratch.

useDebounce(value, delay):
• Returns debounced value after delay ms of inactivity

useFetch(url):
• Returns { data, isLoading, error }
• Aborts previous request on url change (AbortController)
• Re-runs when url changes

Demo: search input → useDebounce → useFetch → render results
API: https://dummyjson.com/users/search?q={query}

Bonus: useLocalStorage(key, initialValue) hook`,
    hints: [
      "useDebounce: store debounced in state, useEffect with setTimeout + cleanup",
      "useFetch: const ctrl = new AbortController(); fetch(url, {signal: ctrl.signal})",
      "Cleanup: return () => ctrl.abort()",
      "Catch AbortError separately — not a real error",
    ],
    evaluation:
      "Evaluate useDebounce and useFetch hooks. Check: timer cleanup, AbortController, race condition safety, all 3 return values, demo works. Score /10.",
  },
  {
    id: 27,
    title: "Real-Time Chat UI",
    difficulty: "Hard",
    time: "60 min",
    tags: ["React", "Socket Simulation", "UX"],
    category: "Medium UI",
    description: `Build a real-time chat UI (mock the socket with setInterval).

• Message bubbles: sent (right, blue) vs received (left, grey)
• Auto-scroll to latest message
• 3 mock users auto-reply after 2–4s with typing indicator
• Emoji picker (10 emojis)
• Unread badge when scrolled up ("↓ 3 new messages")
• Input: Enter to send OR button

Message format: { id, sender, text, timestamp, isOwn }

Bonus:
• Group consecutive messages from same sender
• Sound via Web Audio API`,
    hints: [
      "Use setInterval with random 2000–4000ms to simulate incoming messages",
      "Show typing indicator 1s before the actual message appears",
      "Auto-scroll: useEffect on messages → ref.current.scrollIntoView()",
      "Unread badge: track scroll position with onScroll + isAtBottom flag",
    ],
    evaluation:
      "Evaluate this Chat UI. Check: message styling, auto-scroll, typing indicator, emoji picker, unread badge, clean component structure. Score /10.",
  },
  {
    id: 28,
    title: "Tree View Component",
    difficulty: "Hard",
    time: "40 min",
    tags: ["React", "Recursion", "State"],
    category: "Medium UI",
    description: `Build a recursive Tree View / File Explorer component.

Data format:
const tree = {
  name: "src", type: "folder", children: [
    { name: "components", type: "folder", children: [
      { name: "Button.jsx", type: "file" },
      { name: "Modal.jsx", type: "file" },
    ]},
    { name: "App.jsx", type: "file" },
    { name: "index.js", type: "file" },
  ]
};

Features:
• Expand/collapse folders by clicking
• File icons vs folder icons (▶/▼ for open/closed)
• Indent child nodes visually
• Click on file → highlight it (selected state)
• Expand All / Collapse All buttons
• Search: filter tree to show only matching files (keep parent visible)

Bonus:
• Drag to reorder items within a folder
• Right-click context menu (rename/delete)`,
    hints: [
      "Recursive component: const TreeNode = ({ node, depth }) => ... renders children if expanded",
      "Track expanded nodes: const [expanded, setExpanded] = useState(new Set())",
      "Toggle: setExpanded(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; })",
      "Search filter: DFS to find nodes matching query, mark their ancestors as visible",
    ],
    evaluation:
      "Evaluate this Tree View. Check: recursive rendering, expand/collapse, indentation, file selection, search filter, expand all. Score /10.",
  },

  // ── NODE.JS / BACKEND ─────────────────────────────────────────
  {
    id: 29,
    title: "Rate Limiter Middleware (Express)",
    difficulty: "Medium",
    time: "25 min",
    tags: ["Node.js", "Express", "Middleware"],
    category: "Node.js",
    description: `Build a custom rate limiter middleware for Express.js.

Requirements:
• Limit each IP to 100 requests per 15-minute window
• Return 429 Too Many Requests if exceeded
• Response headers:
  - X-RateLimit-Limit: 100
  - X-RateLimit-Remaining: <number>
  - X-RateLimit-Reset: <timestamp>
• Window slides/resets correctly
• Works per-IP (use req.ip or req.headers['x-forwarded-for'])

Usage:
app.use(rateLimiter({ limit: 100, windowMs: 15 * 60 * 1000 }));

Bonus:
• Different limits per route
• Whitelist certain IPs
• Store hit counts in a Map with automatic cleanup`,
    hints: [
      "Store: const store = new Map() — key: IP, value: { count, resetTime }",
      "On each request: if no entry or resetTime passed → reset. Else increment.",
      "If count > limit → res.status(429).json({ error: 'Too many requests' })",
      "Cleanup: setInterval to delete expired entries from the Map",
    ],
    evaluation:
      "Evaluate this rate limiter middleware. Check: per-IP tracking, window reset, correct headers, 429 response, cleanup logic. Score /10.",
  },
  {
    id: 30,
    title: "JWT Auth Middleware (Express)",
    difficulty: "Medium",
    time: "25 min",
    tags: ["Node.js", "JWT", "Security"],
    category: "Node.js",
    description: `Build JWT authentication and authorization middleware.

Implement:
1. generateToken(payload) — signs JWT with secret, 1h expiry
2. verifyToken middleware — validates JWT from Authorization header
3. authorizeRoles(...roles) middleware — checks user role

Token format: Bearer <token> in Authorization header

Routes to protect:
• GET /profile — any authenticated user
• DELETE /users/:id — admin only
• POST /posts — editor or admin

Error responses:
• 401 — no token or invalid token
• 403 — valid token but wrong role
• Token expiry should return specific message

Bonus:
• Refresh token flow (store refresh tokens in DB/Map)
• Token blacklist for logout`,
    hints: [
      "Use jsonwebtoken package: jwt.sign(payload, secret, { expiresIn: '1h' })",
      "Verify: jwt.verify(token, secret) in try-catch (throws on invalid/expired)",
      "Extract token: req.headers.authorization?.split(' ')[1]",
      "authorizeRoles: return middleware that checks req.user.role against allowed roles",
    ],
    evaluation:
      "Evaluate this JWT auth system. Check: token generation, middleware extraction, error codes (401 vs 403), role checking, expiry handling. Score /10.",
  },
  {
    id: 31,
    title: "Build a REST API (Express + MongoDB)",
    difficulty: "Hard",
    time: "60 min",
    tags: ["Node.js", "Express", "MongoDB", "REST"],
    category: "Node.js",
    description: `Build a complete CRUD REST API for a Blog system.

Models:
• User: { name, email, password (hashed), role }
• Post: { title, content, author (ref User), tags, createdAt }

Endpoints:
POST   /auth/register    — register user
POST   /auth/login       — login, return JWT
GET    /posts            — list all posts (paginated, filterable by tag)
GET    /posts/:id        — get single post
POST   /posts            — create post (auth required)
PUT    /posts/:id        — update (own post only)
DELETE /posts/:id        — delete (own post or admin)

Requirements:
• Input validation (express-validator or manual)
• Password hashing (bcrypt)
• JWT auth middleware
• Pagination: ?page=1&limit=10
• Error handling middleware
• Proper HTTP status codes

Bonus: Add comments sub-resource, search by title`,
    hints: [
      "Hash password: bcrypt.hash(password, 10) on register, bcrypt.compare on login",
      "Pagination: Post.find().skip((page-1)*limit).limit(limit)",
      "Own post only: if (post.author.toString() !== req.user.id && role !== 'admin') → 403",
      "Error middleware: app.use((err, req, res, next) => { ... }) — 4 params",
    ],
    evaluation:
      "Evaluate this REST API. Check: all endpoints correct, auth middleware, ownership check, pagination, bcrypt usage, error handling, status codes. Score /10.",
  },
  {
    id: 32,
    title: "WebSocket Chat Server (Node.js)",
    difficulty: "Hard",
    time: "45 min",
    tags: ["Node.js", "Socket.IO", "Real-time"],
    category: "Node.js",
    description: `Build a real-time chat server with Socket.IO.

Events to implement:
Client → Server:
• connection — user connects
• join_room(roomId, username) — join a chat room
• send_message({ roomId, message }) — send to room
• typing({ roomId, username }) — notify room of typing
• disconnect — user leaves

Server → Client:
• user_joined({ username, users }) — broadcast to room
• receive_message({ username, message, timestamp })
• user_typing({ username })
• user_left({ username })

Requirements:
• Multiple rooms (like Discord channels)
• Store active users per room in memory (Map)
• Broadcast typing only to others in same room
• Send message history (last 20) when user joins room

Bonus:
• Private DMs (socket.to(recipientSocketId).emit)
• Persist messages to MongoDB`,
    hints: [
      "Track rooms: const rooms = new Map() — key: roomId, value: Set of { socketId, username }",
      "Join room: socket.join(roomId); then io.to(roomId).emit('user_joined', ...)",
      "Typing: socket.to(roomId).emit (not io.to — excludes self)",
      "On disconnect: iterate rooms to find and remove the user, notify room",
    ],
    evaluation:
      "Evaluate this Socket.IO server. Check: room management, message broadcast, typing events, disconnect cleanup, history on join. Score /10.",
  },
  {
    id: 33,
    title: "Nested Comments System",
    difficulty: "Medium",
    time: "40 min",
    tags: ["React", "Recursion", "State"],
    category: "Medium UI",
    description: `Build a highly scalable nested comments system like Reddit.

Data format: Array of comment objects:
{ id: 1, text: "Great post!", author: "User1", replies: [{ id: 2, text: "Thanks!", author: "User2", replies: [] }] }

Features:
• Recursive rendering of unlimited depth comments
• "Reply" button opens an inline input field
• "Edit" button allows modifying your own comment
• "Delete" button removes the comment
• Indent replies visually
• Collapsible threads (hide/show replies)

Requirements:
• Maintain the nested state cleanly without excessive re-renders
• Add new comment at root level and reply level

Bonus: Sort by latest/oldest, upvote/downvote counters`,
    hints: [
      "Create a <Comment /> component that calls itself recursively for the replies array",
      "To update state, create a helper function like updateNode(tree, targetId, text) that returns a new immutable tree",
      "Alternatively, keep state flat (normalized by ID) and build the tree structure purely for rendering (easier state management)",
      "Collapsible context: const [collapsed, setCollapsed] = useState(false)",
    ],
    evaluation:
      "Evaluate the Nested Comments system. Check: recursive component logic, state immutability on add/update, visual indent, expand/collapse function. Score /10.",
  },
  {
    id: 34,
    title: "Image Carousel Slider",
    difficulty: "Small",
    time: "30 min",
    tags: ["React", "CSS", "Hooks"],
    category: "Medium UI",
    description: `Build an Image Carousel/Slider component.

Requirements:
• Pass an array of image URLs as props
• Left/Right arrow buttons to navigate
• Dot indicators at the bottom showing active image
• Click a dot to jump to that specific image
• Auto-play functionality (slide every 3s)
• Stop auto-play on hover, resume on mouse leave
• Infinite looping (going right from last image goes to first)

Bonus:
• Smooth CSS transition (sliding effect, not just instant replace)
• Support for touch swipe (basic touch start/end events)`,
    hints: [
      "State: const [currentIndex, setCurrentIndex] = useState(0)",
      "Next logic: setIndex((prev) => (prev + 1) % images.length)",
      "Auto-play: useEffect with setInterval, clear interval on unmount or mouse hover",
      "Slide transition: container with display: flex and transform: translateX(-X%) applied based on index",
    ],
    evaluation:
      "Evaluate the Image Carousel. Check: index handling, infinite loop logic, auto-play interval cleanup, dot indicators, visual effects. Score /10.",
  },
  {
    id: 35,
    title: "Tic-Tac-Toe App",
    difficulty: "Tiny",
    time: "20 min",
    tags: ["React", "State", "Logic"],
    category: "Small UI",
    description: `Build the classic Tic-Tac-Toe game in React.

Features:
• 3x3 grid using 9 buttons
• Two players (X and O) clicking to mark a grid cell
• Calculate winner (check all 8 winning lines)
• Prevent modifying an already played square or playing after a win
• Display "Next player: X/O" or "Winner: X/O" or "Draw"
• Restart game button

Bonus:
• Record move history
• Allow "time travel" to state at a previous move (undo/redo)`,
    hints: [
      "State for the board: const [board, setBoard] = useState(Array(9).fill(null))",
      "State for player: const [isXNext, setIsXNext] = useState(true)",
      "Calculate winner with an array of winning indices combinations ([0,1,2], [3,4,5], etc.)",
      "For history: store an array of board objects instead of a single board",
    ],
    evaluation:
      "Evaluate the Tic-Tac-Toe game. Check: winning logic, state isolation (not mutatable), prevent overwriting moves, UI layout. Score /10.",
  },
];

const CATEGORIES = [
  "All",
  "JS Logic",
  "Small UI",
  "Medium UI",
  "Custom Hooks",
  "Node.js",
];
const DIFFICULTIES = ["All", "Tiny", "Small", "Medium", "Hard"];

const DIFF_STYLE = {
  Tiny: { bg: "#0d2137", text: "#38bdf8", border: "#0c4a6e" },
  Small: { bg: "#1a3a2a", text: "#4ade80", border: "#166534" },
  Medium: { bg: "#3a2a00", text: "#fbbf24", border: "#92400e" },
  Hard: { bg: "#3a1a1a", text: "#f87171", border: "#991b1b" },
};

const CAT_ICONS = {
  "JS Logic": "⚙️",
  "Small UI": "🧩",
  "Medium UI": "🖼️",
  "Custom Hooks": "🪝",
  "Node.js": "🟢",
};

export default function App() {
  const [view, setView] = useState("list"); // list | problem
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [evaluating, setEvaluating] = useState(false);
  const [tab, setTab] = useState("problem");
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);
  const [revealed, setRevealed] = useState([]);
  const [catFilter, setCatFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");
  const timerRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    if (running)
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const fmt = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const filtered = PROBLEMS.filter((p) => {
    if (catFilter !== "All" && p.category !== catFilter) return false;
    if (diffFilter !== "All" && p.difficulty !== diffFilter) return false;
    if (
      search &&
      !p.title.toLowerCase().includes(search.toLowerCase()) &&
      !p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    )
      return false;
    return true;
  });

  const open = (p) => {
    setSelected(p);
    setView("problem");
    setCode("");
    setFeedback(null);
    setRevealed([]);
    setTab("problem");
    setTimer(0);
    setRunning(true);
  };

  const evaluate = async () => {
    if (!code.trim()) return;
    setEvaluating(true);
    setFeedback(null);
    setTab("feedback");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are a senior engineer conducting a machine coding interview. Be concise, specific, and fair.
Format your response exactly as:

SCORE: X/10

✅ STRENGTHS:
- point 1
- point 2

⚠️ BUGS / ISSUES:
- issue 1 (be specific about what line/logic is wrong)

💡 MUST IMPROVE:
- improvement 1

🎯 VERDICT: [Strong Hire / Hire / Borderline / No Hire] — one sentence reason.`,
          messages: [
            {
              role: "user",
              content: `Problem: ${selected.title}\n\nEvaluation criteria: ${selected.evaluation}\n\nCode submitted:\n\`\`\`\n${code}\n\`\`\``,
            },
          ],
        }),
      });
      const d = await res.json();
      setFeedback(d.content?.find((c) => c.type === "text")?.text || "Error.");
    } catch {
      setFeedback("⚠️ Could not connect to evaluator.");
    } finally {
      setEvaluating(false);
    }
  };

  const onTab = (e) => {
    // Retained for compatibility if needed elsewhere, though Editor handles its own tabbing
  };

  // ── LIST VIEW ─────────────────────────────────────────────────
  if (view === "list")
    return (
      <div
        style={{
          fontFamily: "'JetBrains Mono','Fira Code',monospace",
          background: "#080c12",
          minHeight: "100vh",
          color: "#e2e8f0",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#0d1420",
            borderBottom: "1px solid #1e2d42",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 22 }}>⚡</div>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                color: "#60a5fa",
                letterSpacing: 1,
              }}
            >
              MACHINE CODING ARENA
            </div>
            <div style={{ fontSize: 11, color: "#475569" }}>
              {PROBLEMS.length} problems · JavaScript · React · Node.js
            </div>
          </div>
          <div
            style={{
              marginLeft: "auto",
              background: "#0d2137",
              border: "1px solid #1e4976",
              borderRadius: 8,
              padding: "6px 14px",
              fontSize: 12,
              color: "#38bdf8",
            }}
          >
            👤 Avinash Sharma
          </div>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 20px" }}>
          {/* Filters */}
          <div
            style={{
              display: "flex",
              gap: 12,
              marginBottom: 20,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍  Search problems..."
              style={{
                background: "#0d1420",
                border: "1px solid #1e2d42",
                borderRadius: 8,
                padding: "8px 14px",
                color: "#e2e8f0",
                fontSize: 12,
                fontFamily: "inherit",
                outline: "none",
                width: 220,
              }}
            />
            <div style={{ display: "flex", gap: 6 }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCatFilter(c)}
                  style={{
                    background: catFilter === c ? "#1e3a5f" : "transparent",
                    border: `1px solid ${catFilter === c ? "#3b82f6" : "#1e2d42"}`,
                    color: catFilter === c ? "#60a5fa" : "#64748b",
                    borderRadius: 6,
                    padding: "6px 12px",
                    cursor: "pointer",
                    fontSize: 11,
                    fontFamily: "inherit",
                    fontWeight: catFilter === c ? 700 : 400,
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
              {DIFFICULTIES.map((d) => {
                const ds = DIFF_STYLE[d] || {};
                return (
                  <button
                    key={d}
                    onClick={() => setDiffFilter(d)}
                    style={{
                      background:
                        diffFilter === d ? ds.bg || "#1e3a5f" : "transparent",
                      border: `1px solid ${diffFilter === d ? ds.border || "#3b82f6" : "#1e2d42"}`,
                      color:
                        diffFilter === d ? ds.text || "#60a5fa" : "#64748b",
                      borderRadius: 6,
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: 11,
                      fontFamily: "inherit",
                      fontWeight: diffFilter === d ? 700 : 400,
                    }}
                  >
                    {d}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            {[
              { label: "Total", val: filtered.length, color: "#60a5fa" },
              {
                label: "Tiny",
                val: filtered.filter((p) => p.difficulty === "Tiny").length,
                color: "#38bdf8",
              },
              {
                label: "Small",
                val: filtered.filter((p) => p.difficulty === "Small").length,
                color: "#4ade80",
              },
              {
                label: "Medium",
                val: filtered.filter((p) => p.difficulty === "Medium").length,
                color: "#fbbf24",
              },
              {
                label: "Hard",
                val: filtered.filter((p) => p.difficulty === "Hard").length,
                color: "#f87171",
              },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "#0d1420",
                  border: "1px solid #1e2d42",
                  borderRadius: 8,
                  padding: "10px 18px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>
                  {s.val}
                </div>
                <div style={{ fontSize: 10, color: "#475569" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Problem Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 12,
            }}
          >
            {filtered.map((p, idx) => {
              const ds = DIFF_STYLE[p.difficulty];
              return (
                <div
                  key={p.id}
                  onClick={() => open(p)}
                  style={{
                    background: "#0d1420",
                    border: "1px solid #1e2d42",
                    borderRadius: 10,
                    padding: 18,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3b82f6";
                    e.currentTarget.style.background = "#101828";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#1e2d42";
                    e.currentTarget.style.background = "#0d1420";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        background: ds.bg,
                        color: ds.text,
                        border: `1px solid ${ds.border}`,
                        borderRadius: 4,
                        fontSize: 10,
                        padding: "3px 8px",
                        fontWeight: 700,
                      }}
                    >
                      {p.difficulty}
                    </span>
                    <span style={{ fontSize: 11, color: "#475569" }}>
                      ⏱ {p.time}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#e2e8f0",
                      marginBottom: 4,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "#475569", marginBottom: 10 }}
                  >
                    {CAT_ICONS[p.category]} {p.category}
                  </div>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "#0a1929",
                          color: "#38bdf8",
                          border: "1px solid #0c3460",
                          borderRadius: 4,
                          fontSize: 10,
                          padding: "2px 6px",
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 14,
                      fontSize: 32,
                      opacity: 0.05,
                      fontWeight: 900,
                      color: "#60a5fa",
                    }}
                  >
                    {String(p.id).padStart(2, "0")}
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 60, color: "#475569" }}>
              No problems match your filters.
            </div>
          )}

          {/* Strategy box */}
          <div
            style={{
              marginTop: 28,
              background: "#0a1929",
              border: "1px solid #1e4976",
              borderRadius: 10,
              padding: 20,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#60a5fa",
                marginBottom: 12,
              }}
            >
              🎯 Interview Strategy for Avinash
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {[
                "Start with Tiny JS Logic — interviewers test fundamentals first",
                "Talk through your approach before you code (2 min planning)",
                "Handle edge cases explicitly: null, empty, 0, undefined",
                "Build MVP first, add bonuses only after it works",
                "Name variables clearly: isLoading, handleSubmit, userList",
                "Say what you're doing out loud while coding",
                "Know debounce, throttle, closure — asked in 80% of rounds",
                "For React: mention useCallback/useMemo even if you don't use them",
              ].map((tip, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 11,
                    color: "#64748b",
                    display: "flex",
                    gap: 8,
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: "#22c55e", flexShrink: 0 }}>▸</span>
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );

  // ── PROBLEM VIEW ──────────────────────────────────────────────
  const ds = selected ? DIFF_STYLE[selected.difficulty] : {};
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono','Fira Code',monospace",
        background: "#080c12",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        color: "#e2e8f0",
      }}
    >
      {/* Topbar */}
      <div
        style={{
          background: "#0d1420",
          borderBottom: "1px solid #1e2d42",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => {
            setView("list");
            setRunning(false);
          }}
          style={{
            background: "transparent",
            border: "1px solid #1e2d42",
            color: "#64748b",
            borderRadius: 6,
            padding: "5px 12px",
            cursor: "pointer",
            fontSize: 12,
            fontFamily: "inherit",
          }}
        >
          ← Back
        </button>
        <span
          style={{
            background: ds.bg,
            color: ds.text,
            border: `1px solid ${ds.border}`,
            borderRadius: 4,
            fontSize: 10,
            padding: "3px 8px",
            fontWeight: 700,
          }}
        >
          {selected.difficulty}
        </span>
        <span style={{ fontSize: 14, fontWeight: 700 }}>{selected.title}</span>
        <span style={{ fontSize: 11, color: "#475569" }}>
          {CAT_ICONS[selected.category]} {selected.category}
        </span>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: 10,
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: running ? "#0a2515" : "#111",
              border: `1px solid ${running ? "#166534" : "#1e2d42"}`,
              borderRadius: 6,
              padding: "5px 14px",
              fontSize: 13,
              fontWeight: 700,
              color: running ? "#4ade80" : "#475569",
              letterSpacing: 2,
            }}
          >
            ⏱ {fmt(timer)}
          </div>
          <button
            onClick={() => setRunning((r) => !r)}
            style={{
              background: "transparent",
              border: "1px solid #1e2d42",
              color: "#64748b",
              borderRadius: 6,
              padding: "5px 10px",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            {running ? "⏸" : "▶"}
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Left */}
        <div
          style={{
            width: 370,
            minWidth: 370,
            borderRight: "1px solid #1e2d42",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: "#0a0f1a",
          }}
        >
          <div style={{ display: "flex", borderBottom: "1px solid #1e2d42" }}>
            {["problem", "hints", "feedback"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  padding: "10px 0",
                  background: "transparent",
                  border: "none",
                  borderBottom:
                    tab === t ? "2px solid #3b82f6" : "2px solid transparent",
                  color: tab === t ? "#60a5fa" : "#475569",
                  cursor: "pointer",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "inherit",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {t === "hints"
                  ? `Hints (${revealed.length}/${selected.hints.length})`
                  : t}
                {t === "feedback" && feedback && " ●"}
              </button>
            ))}
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
            {tab === "problem" && (
              <div
                style={{
                  fontSize: 12.5,
                  color: "#94a3b8",
                  lineHeight: 1.9,
                  whiteSpace: "pre-wrap",
                  background: "#080c12",
                  borderRadius: 8,
                  padding: 16,
                  border: "1px solid #1e2d42",
                }}
              >
                {selected.description}
              </div>
            )}
            {tab === "hints" && (
              <div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#475569",
                    marginBottom: 14,
                    lineHeight: 1.6,
                  }}
                >
                  Try solving without hints first. Hints are for when you're
                  truly stuck.
                </div>
                {selected.hints.map((h, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    {revealed.includes(i) ? (
                      <div
                        style={{
                          background: "#0a1929",
                          border: "1px solid #1e4976",
                          borderRadius: 8,
                          padding: 14,
                          fontSize: 12,
                          color: "#93c5fd",
                          lineHeight: 1.7,
                        }}
                      >
                        <span style={{ color: "#60a5fa", fontWeight: 700 }}>
                          #{i + 1}{" "}
                        </span>
                        {h}
                      </div>
                    ) : (
                      <button
                        onClick={() => setRevealed((r) => [...r, i])}
                        style={{
                          width: "100%",
                          background: "#0d1420",
                          border: "1px dashed #1e2d42",
                          borderRadius: 8,
                          padding: 12,
                          color: "#475569",
                          cursor: "pointer",
                          fontSize: 11,
                          fontFamily: "inherit",
                          textAlign: "left",
                        }}
                      >
                        🔒 Reveal Hint #{i + 1}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
            {tab === "feedback" &&
              (evaluating ? (
                <div style={{ textAlign: "center", padding: 40 }}>
                  <div style={{ fontSize: 28 }}>🤖</div>
                  <div
                    style={{ color: "#64748b", fontSize: 12, marginTop: 10 }}
                  >
                    Senior engineer reviewing your code...
                  </div>
                </div>
              ) : feedback ? (
                <div
                  style={{
                    fontSize: 12,
                    color: "#94a3b8",
                    lineHeight: 1.8,
                    whiteSpace: "pre-wrap",
                    background: "#080c12",
                    borderRadius: 8,
                    padding: 16,
                    border: "1px solid #1e2d42",
                  }}
                >
                  {feedback}
                </div>
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    padding: 40,
                    color: "#475569",
                    fontSize: 12,
                  }}
                >
                  Write your solution and click Evaluate.
                </div>
              ))}
          </div>
        </div>

        {/* Editor */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "#0d1420",
              borderBottom: "1px solid #1e2d42",
              padding: "8px 16px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              {["#ff5f57", "#ffbd2e", "#28ca41"].map((c) => (
                <div
                  key={c}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 11, color: "#475569" }}>
              solution.{selected.category === "Node.js" ? "js" : "jsx"}
            </span>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              <button
                onClick={() => setCode("")}
                style={{
                  background: "transparent",
                  border: "1px solid #1e2d42",
                  color: "#475569",
                  borderRadius: 5,
                  padding: "4px 10px",
                  cursor: "pointer",
                  fontSize: 11,
                  fontFamily: "inherit",
                }}
              >
                Clear
              </button>
              <button
                onClick={evaluate}
                disabled={evaluating || !code.trim()}
                style={{
                  background:
                    !code.trim() || evaluating ? "#0a1929" : "#1a3a5f",
                  border: `1px solid ${!code.trim() || evaluating ? "#1e2d42" : "#3b82f6"}`,
                  color: !code.trim() || evaluating ? "#475569" : "#60a5fa",
                  borderRadius: 5,
                  padding: "4px 16px",
                  cursor: code.trim() ? "pointer" : "not-allowed",
                  fontSize: 12,
                  fontFamily: "inherit",
                  fontWeight: 700,
                }}
              >
                {evaluating ? "⏳ Evaluating..." : "⚡ Evaluate"}
              </button>
            </div>
          </div>

          {!code && (
            <div
              style={{
                background: "#0a1929",
                borderBottom: "1px solid #1e4976",
                padding: "7px 16px",
                fontSize: 11,
                color: "#38bdf8",
              }}
            >
              💡{" "}
              {selected.category === "Node.js"
                ? "Write your Node.js / Express code below"
                : "Write your React / JavaScript solution below (boilerplate is just a hint)"}
            </div>
          )}

          <div style={{ flex: 1, overflow: "hidden" }}>
            <Editor
              height="100%"
              theme="vs-dark"
              language="javascript"
              value={code}
              onChange={(val) => setCode(val || "")}
              options={{
                minimap: { enabled: true },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                tabSize: 2,
                scrollBeyondLastLine: false,
                padding: { top: 16 },
              }}
            />
          </div>

          <div
            style={{
              background: "#0d1420",
              borderTop: "1px solid #1e2d42",
              padding: "4px 16px",
              display: "flex",
              gap: 20,
            }}
          >
            <span style={{ fontSize: 10, color: "#334155" }}>
              Lines: {code.split("\n").length}
            </span>
            <span style={{ fontSize: 10, color: "#334155" }}>
              Chars: {code.length}
            </span>
            <span
              style={{ fontSize: 10, color: "#334155", marginLeft: "auto" }}
            >
              Tab = 2 spaces
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
