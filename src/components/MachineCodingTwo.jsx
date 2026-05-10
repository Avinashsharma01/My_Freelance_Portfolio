import { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";

const PROBLEMS = [
  {
    id: 1,
    title: "Infinite Scroll Feed",
    difficulty: "Easy",
    time: "30 min",
    tags: ["React", "API", "UX"],
    category: "UI Component",
    description: `Build an infinite scroll feed that fetches paginated data.

Requirements:
• Fetch posts from: https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10
• Load more posts automatically when user scrolls to the bottom
• Show a loading spinner while fetching
• Show "No more posts" when all data is loaded
• Each post card should show: title, body (truncated to 100 chars), and a user avatar placeholder

Bonus:
• Add a "Back to Top" button that appears after scrolling 300px
• Debounce the scroll event listener`,
    hints: [
      "Use IntersectionObserver API to detect when the last post enters the viewport",
      "Keep track of page number in state: const [page, setPage] = useState(1)",
      "Use a ref on the last post element as the sentinel for IntersectionObserver",
      "Handle edge cases: isLoading guard to prevent duplicate fetches",
    ],
    evaluation: `Evaluate this React code for an Infinite Scroll Feed. Check for:
1. Correct use of IntersectionObserver or scroll event
2. Proper state management (page, posts, isLoading, hasMore)
3. No duplicate fetch calls (loading guard)
4. Clean component structure
5. Error handling
6. UX considerations (spinner, end message)
Give a score out of 10 and detailed feedback on what's good and what needs improvement.`,
  },
  {
    id: 2,
    title: "Kanban Board",
    difficulty: "Medium",
    time: "45 min",
    tags: ["React", "DnD", "State"],
    category: "UI Component",
    description: `Build a Kanban board with drag-and-drop functionality.

Requirements:
• 3 columns: "To Do", "In Progress", "Done"
• Each column shows tasks as cards
• Drag tasks between columns
• Add a new task (click "+" button in any column → input appears → Enter to confirm)
• Delete a task (×  button on each card)
• Task count badge on each column header

Initial data (hardcode this):
• To Do: ["Set up project", "Design DB schema"]
• In Progress: ["Build auth API"]
• Done: ["Init repo"]

Bonus:
• Persist state to localStorage
• Add task priority (color-coded: red/yellow/green)`,
    hints: [
      "Use HTML5 Drag and Drop API: onDragStart, onDragOver, onDrop",
      "Store board as: { todo: [], inProgress: [], done: [] }",
      "On dragStart, store the task id and source column in dataTransfer",
      "On drop, remove from source column and add to target column",
    ],
    evaluation: `Evaluate this React code for a Kanban Board. Check for:
1. Working drag-and-drop between columns
2. State structure and updates (immutability)
3. Add/delete task functionality
4. No state mutation bugs
5. Clean event handling
6. Code organization and readability
Give a score out of 10 and detailed feedback.`,
  },
  {
    id: 3,
    title: "Typeahead Search",
    difficulty: "Easy",
    time: "25 min",
    tags: ["React", "Debounce", "API"],
    category: "UI Component",
    description: `Build a typeahead/autocomplete search component.

Requirements:
• Input field that fetches suggestions as user types
• Use API: https://dummyjson.com/products/search?q={query}
• Show product name + category in dropdown
• Debounce API calls (300ms)
• Highlight the matched text in each suggestion
• Keyboard navigation: arrow up/down to navigate, Enter to select, Escape to close
• Show "No results" when empty
• Loading state while fetching

On select:
• Fill the input with selected item's title
• Close dropdown

Bonus:
• Cache previous search results to avoid redundant API calls`,
    hints: [
      "Debounce: useEffect with setTimeout + cleanup: return () => clearTimeout(id)",
      "Track highlighted index: const [activeIndex, setActiveIndex] = useState(-1)",
      "For text highlighting: split the string on the query and wrap matches in <mark>",
      "Use useRef for the dropdown to handle outside click detection",
    ],
    evaluation: `Evaluate this React code for a Typeahead Search. Check for:
1. Correct debounce implementation
2. Keyboard navigation (up/down/enter/escape)
3. Text highlighting logic
4. Loading and empty states
5. Outside click to close
6. API call management (no race conditions)
Give a score out of 10 and detailed feedback.`,
  },
  {
    id: 4,
    title: "Multi-Step Form",
    difficulty: "Medium",
    time: "40 min",
    tags: ["React", "Validation", "UX"],
    category: "UI Component",
    description: `Build a multi-step registration form with validation.

Steps:
1. Personal Info: Name (required), Email (valid email), Phone (10 digits)
2. Address: Street, City, State (dropdown), Pincode (6 digits)
3. Account Setup: Username (min 4 chars, alphanumeric), Password (min 8, 1 uppercase, 1 number), Confirm Password (must match)
4. Review: Show all entered data in a summary card + Submit button

Requirements:
• Progress bar / step indicator at top
• Validate each step before allowing "Next"
• Show inline error messages per field
• "Back" button to go to previous step (preserve data)
• On submit: show a success screen with entered data
• No page reload

Bonus:
• Animate transitions between steps (slide in/out)
• Save form state to sessionStorage so data persists on refresh`,
    hints: [
      "Store all form data in one state object: const [formData, setFormData] = useState({})",
      "Keep current step as: const [step, setStep] = useState(1)",
      "Validate function per step that returns an errors object",
      "Only show errors after first 'Next' attempt: const [touched, setTouched] = useState(false)",
    ],
    evaluation: `Evaluate this React code for a Multi-Step Form. Check for:
1. Step navigation and progress indicator
2. Field validation logic (all rules correct?)
3. Error message display
4. Data persistence across steps
5. Final review step
6. Submit handler
Give a score out of 10 and detailed feedback.`,
  },
  {
    id: 5,
    title: "Real-Time Chat UI",
    difficulty: "Hard",
    time: "60 min",
    tags: ["React", "Socket.IO", "Node.js"],
    category: "Full Stack",
    description: `Build a real-time chat UI (frontend focus, mock the socket).

Requirements:
• Chat window with message bubbles (sent/received styling)
• Message input + send button (also send on Enter)
• Show sender name, message, and timestamp on each bubble
• Auto-scroll to latest message
• 3 mock "users" that auto-reply with random messages every 2-4 seconds
• Show typing indicator ("John is typing…") before the auto-reply appears
• Emoji picker (at least 10 emojis as clickable buttons)
• Unread badge: if user scrolls up, show "↓ 3 new messages" badge

Message format: { id, sender, text, timestamp, isOwn }

Bonus:
• Group consecutive messages from same sender
• Sound notification for new messages (use Web Audio API)`,
    hints: [
      "Use setInterval to simulate incoming messages from mock users",
      "Auto-scroll: useEffect on messages array + ref.scrollIntoView()",
      "Typing indicator: setTimeout before adding the actual reply message",
      "Track scroll position with onScroll to show the 'new messages' badge",
    ],
    evaluation: `Evaluate this React code for a Real-Time Chat UI. Check for:
1. Message rendering (sent vs received styling)
2. Auto-scroll behavior
3. Typing indicator simulation
4. Emoji picker integration
5. Unread badge logic
6. Code architecture and component breakdown
Give a score out of 10 and detailed feedback.`,
  },
  {
    id: 6,
    title: "useDebounce & useFetch Hooks",
    difficulty: "Easy",
    time: "20 min",
    tags: ["React", "Custom Hooks"],
    category: "Custom Hooks",
    description: `Build two custom React hooks from scratch.

Hook 1 — useDebounce(value, delay):
• Takes a value and delay (ms)
• Returns the debounced value
• Must cancel previous timer on re-render

Hook 2 — useFetch(url):
• Fetches data whenever url changes
• Returns: { data, isLoading, error }
• Abort previous request on url change (use AbortController)
• Handle error state

Demo Component:
• Build a search input that uses both hooks together
• Input → useDebounce → useFetch with debounced query → render results
• Use: https://dummyjson.com/users/search?q={query}
• Show name + email for each result

Bonus:
• Add a useLocalStorage(key, initialValue) hook`,
    hints: [
      "useDebounce: store debounced value in state, clear timer in cleanup",
      "useFetch: const controller = new AbortController(); fetch(url, { signal: controller.signal })",
      "Return () => controller.abort() from useEffect cleanup",
      "Handle AbortError separately — it's not a real error",
    ],
    evaluation: `Evaluate these custom React hooks. Check for:
1. useDebounce: correct timer cleanup, proper state return
2. useFetch: AbortController usage, all 3 return values, error handling
3. Hooks used correctly in demo component
4. Edge cases handled (empty query, unmount)
5. Code reusability and correctness
Give a score out of 10 and detailed feedback.`,
  },
];

const DIFFICULTY_COLORS = {
  Easy: { bg: "#1a3a2a", text: "#4ade80", border: "#166534" },
  Medium: { bg: "#3a2a00", text: "#fbbf24", border: "#92400e" },
  Hard: { bg: "#3a1a1a", text: "#f87171", border: "#991b1b" },
};

export default function MachineCodingPractice() {
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [activeHint, setActiveHint] = useState(null);
  const [revealedHints, setRevealedHints] = useState([]);
  const [tab, setTab] = useState("problem"); // problem | hints | feedback
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
      .toString()
      .padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  const handleSelectProblem = (p) => {
    setSelected(p);
    setCode("");
    setFeedback(null);
    setRevealedHints([]);
    setTab("problem");
    setTimer(0);
    setTimerRunning(true);
  };

  const revealHint = (i) => {
    if (!revealedHints.includes(i)) {
      setRevealedHints((prev) => [...prev, i]);
    }
    setActiveHint(i);
  };

  const handleEvaluate = async () => {
    if (!code.trim()) return;
    setIsEvaluating(true);
    setFeedback(null);
    setTab("feedback");

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `You are a senior frontend engineer evaluating machine coding round submissions. 
Be direct, specific, and constructive. Format your response as:

SCORE: X/10

✅ STRENGTHS (2-3 points):
- ...

⚠️ ISSUES (specific problems found):
- ...

💡 IMPROVEMENTS:
- ...

🎯 VERDICT: One line summary of hire/no-hire recommendation.`,
          messages: [
            {
              role: "user",
              content: `Problem: ${selected.title}
              
${selected.evaluation}

Candidate's Code:
\`\`\`jsx
${code}
\`\`\``,
            },
          ],
        }),
      });

      const data = await response.json();
      const text =
        data.content?.find((c) => c.type === "text")?.text ||
        "Could not evaluate.";
      setFeedback(text);
    } catch (e) {
      setFeedback("⚠️ Error connecting to evaluator. Check your connection.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        background: "#0d1117",
        minHeight: "100vh",
        color: "#e6edf3",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid #21262d",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: "#161b22",
        }}
      >
        <span style={{ fontSize: 20 }}>⚡</span>
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: 1,
              color: "#58a6ff",
            }}
          >
            MACHINE CODING ARENA
          </div>
          <div style={{ fontSize: 11, color: "#6e7681" }}>
            Interview Practice for Avinash Sharma
          </div>
        </div>
        {selected && (
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                background: timerRunning ? "#1f3a1f" : "#1a1a1a",
                border: `1px solid ${timerRunning ? "#238636" : "#30363d"}`,
                borderRadius: 6,
                padding: "4px 14px",
                fontSize: 13,
                color: timerRunning ? "#3fb950" : "#8b949e",
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              ⏱ {formatTime(timer)}
            </div>
            <button
              onClick={() => setTimerRunning((r) => !r)}
              style={{
                background: "transparent",
                border: "1px solid #30363d",
                color: "#8b949e",
                borderRadius: 6,
                padding: "4px 10px",
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              {timerRunning ? "⏸" : "▶"}
            </button>
            <button
              onClick={() => {
                setSelected(null);
                setTimerRunning(false);
                setTimer(0);
              }}
              style={{
                background: "transparent",
                border: "1px solid #30363d",
                color: "#8b949e",
                borderRadius: 6,
                padding: "4px 10px",
                cursor: "pointer",
                fontSize: 12,
              }}
            >
              ← Back
            </button>
          </div>
        )}
      </div>

      {!selected ? (
        // Problem List
        <div
          style={{
            padding: 24,
            maxWidth: 900,
            margin: "0 auto",
            width: "100%",
          }}
        >
          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 6,
                color: "#e6edf3",
              }}
            >
              Pick a Problem
            </div>
            <div style={{ fontSize: 13, color: "#6e7681" }}>
              6 problems across UI components, custom hooks & full-stack
              scenarios
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {PROBLEMS.map((p) => {
              const dc = DIFFICULTY_COLORS[p.difficulty];
              return (
                <div
                  key={p.id}
                  onClick={() => handleSelectProblem(p)}
                  style={{
                    background: "#161b22",
                    border: "1px solid #21262d",
                    borderRadius: 10,
                    padding: 20,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#58a6ff";
                    e.currentTarget.style.background = "#1c2128";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#21262d";
                    e.currentTarget.style.background = "#161b22";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        background: dc.bg,
                        color: dc.text,
                        border: `1px solid ${dc.border}`,
                        borderRadius: 4,
                        fontSize: 11,
                        padding: "2px 8px",
                        fontWeight: 700,
                      }}
                    >
                      {p.difficulty}
                    </span>
                    <span style={{ color: "#6e7681", fontSize: 11 }}>
                      ⏱ {p.time}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      marginBottom: 6,
                      color: "#e6edf3",
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "#8b949e", marginBottom: 12 }}
                  >
                    {p.category}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: "#0d419d22",
                          color: "#58a6ff",
                          border: "1px solid #1f3a6e",
                          borderRadius: 4,
                          fontSize: 10,
                          padding: "2px 7px",
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      right: 0,
                      fontSize: 40,
                      opacity: 0.04,
                      fontWeight: 900,
                      lineHeight: 1,
                      color: "#58a6ff",
                      userSelect: "none",
                    }}
                  >
                    {String(p.id).padStart(2, "0")}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tips Banner */}
          <div
            style={{
              marginTop: 32,
              background: "#0d2137",
              border: "1px solid #1f4e79",
              borderRadius: 10,
              padding: 20,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#58a6ff",
                marginBottom: 10,
              }}
            >
              💡 Machine Coding Round Strategy
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {[
                "Read fully, ask clarifying questions first (2 min)",
                "Design state & component structure before coding",
                "Build a working MVP first, then add bonuses",
                "Comment your logic as you go — evaluators read code",
                "Handle edge cases: empty, loading, error states",
                "Name things clearly: isLoading, handleSubmit, userList",
              ].map((tip, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 12,
                    color: "#8b949e",
                    display: "flex",
                    gap: 8,
                  }}
                >
                  <span style={{ color: "#3fb950" }}>✓</span> {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // Problem View with Editor
        <div
          style={{
            display: "flex",
            flex: 1,
            overflow: "hidden",
            height: "calc(100vh - 57px)",
          }}
        >
          {/* Left Panel */}
          <div
            style={{
              width: 380,
              minWidth: 380,
              borderRight: "1px solid #21262d",
              background: "#161b22",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Tabs */}
            <div style={{ display: "flex", borderBottom: "1px solid #21262d" }}>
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
                      tab === t ? "2px solid #58a6ff" : "2px solid transparent",
                    color: tab === t ? "#58a6ff" : "#6e7681",
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 700,
                    fontFamily: "inherit",
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                  }}
                >
                  {t === "hints"
                    ? `Hints (${revealedHints.length}/${selected.hints.length})`
                    : t}
                  {t === "feedback" && feedback && " ●"}
                </button>
              ))}
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
              {tab === "problem" && (
                <div>
                  <div style={{ marginBottom: 12 }}>
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: "#e6edf3",
                        marginBottom: 4,
                      }}
                    >
                      {selected.title}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 8,
                        flexWrap: "wrap",
                        marginBottom: 12,
                      }}
                    >
                      {selected.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: "#0d419d22",
                            color: "#58a6ff",
                            border: "1px solid #1f3a6e",
                            borderRadius: 4,
                            fontSize: 10,
                            padding: "2px 7px",
                          }}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12.5,
                      color: "#c9d1d9",
                      lineHeight: 1.8,
                      whiteSpace: "pre-wrap",
                      background: "#0d1117",
                      borderRadius: 8,
                      padding: 16,
                      border: "1px solid #21262d",
                    }}
                  >
                    {selected.description}
                  </div>
                </div>
              )}

              {tab === "hints" && (
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#6e7681",
                      marginBottom: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    💡 Hints are here when you're stuck. Try to solve without
                    them first for better learning.
                  </div>
                  {selected.hints.map((hint, i) => (
                    <div key={i} style={{ marginBottom: 10 }}>
                      {revealedHints.includes(i) ? (
                        <div
                          style={{
                            background: "#0d2137",
                            border: "1px solid #1f4e79",
                            borderRadius: 8,
                            padding: 14,
                            fontSize: 12.5,
                            color: "#c9d1d9",
                            lineHeight: 1.7,
                          }}
                        >
                          <span
                            style={{
                              color: "#58a6ff",
                              fontWeight: 700,
                              marginRight: 8,
                            }}
                          >
                            #{i + 1}
                          </span>
                          {hint}
                        </div>
                      ) : (
                        <button
                          onClick={() => revealHint(i)}
                          style={{
                            width: "100%",
                            background: "#1c2128",
                            border: "1px dashed #30363d",
                            borderRadius: 8,
                            padding: 12,
                            color: "#6e7681",
                            cursor: "pointer",
                            fontSize: 12,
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

              {tab === "feedback" && (
                <div>
                  {isEvaluating && (
                    <div style={{ textAlign: "center", padding: 40 }}>
                      <div style={{ fontSize: 28, marginBottom: 10 }}>🤖</div>
                      <div style={{ color: "#8b949e", fontSize: 13 }}>
                        Evaluating your code...
                      </div>
                      <div
                        style={{ color: "#6e7681", fontSize: 11, marginTop: 6 }}
                      >
                        Senior engineer is reviewing
                      </div>
                    </div>
                  )}
                  {!isEvaluating && feedback && (
                    <div
                      style={{
                        fontSize: 12.5,
                        color: "#c9d1d9",
                        lineHeight: 1.8,
                        whiteSpace: "pre-wrap",
                        background: "#0d1117",
                        borderRadius: 8,
                        padding: 16,
                        border: "1px solid #21262d",
                      }}
                    >
                      {feedback}
                    </div>
                  )}
                  {!isEvaluating && !feedback && (
                    <div
                      style={{
                        textAlign: "center",
                        padding: 40,
                        color: "#6e7681",
                        fontSize: 13,
                      }}
                    >
                      Write your solution and click "Evaluate" to get AI
                      feedback.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel — Editor */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Editor Header */}
            <div
              style={{
                background: "#161b22",
                borderBottom: "1px solid #21262d",
                padding: "8px 16px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#ff5f57",
                  }}
                />
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#ffbd2e",
                  }}
                />
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#28ca41",
                  }}
                />
              </div>
              <div style={{ fontSize: 12, color: "#6e7681", marginLeft: 4 }}>
                solution.jsx
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
                <button
                  onClick={() => setCode("")}
                  style={{
                    background: "transparent",
                    border: "1px solid #30363d",
                    color: "#6e7681",
                    borderRadius: 6,
                    padding: "4px 12px",
                    cursor: "pointer",
                    fontSize: 11,
                    fontFamily: "inherit",
                  }}
                >
                  Clear
                </button>
                <button
                  onClick={handleEvaluate}
                  disabled={isEvaluating || !code.trim()}
                  style={{
                    background:
                      code.trim() && !isEvaluating ? "#238636" : "#1a2a1a",
                    border: `1px solid ${code.trim() && !isEvaluating ? "#2ea043" : "#30363d"}`,
                    color: code.trim() && !isEvaluating ? "#fff" : "#6e7681",
                    borderRadius: 6,
                    padding: "4px 16px",
                    cursor: code.trim() ? "pointer" : "not-allowed",
                    fontSize: 12,
                    fontFamily: "inherit",
                    fontWeight: 700,
                    transition: "all 0.15s",
                  }}
                >
                  {isEvaluating ? "⏳ Evaluating..." : "⚡ Evaluate"}
                </button>
              </div>
            </div>

            {/* Boilerplate hint */}
            {!code && (
              <div
                style={{
                  background: "#0d2137",
                  borderBottom: "1px solid #1f4e79",
                  padding: "8px 16px",
                  fontSize: 11,
                  color: "#58a6ff",
                }}
              >
                📝 Start with boilerplate: import React, useState, useEffect...
                then define your component.
              </div>
            )}

            <Editor
              height="100%"
              theme="vs-dark"
              defaultLanguage="javascript"
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                lineHeight: 1.7,
                tabSize: 2,
                scrollBeyondLastLine: false,
                wordWrap: "on",
                padding: { top: 20 },
              }}
            />

            {/* Status bar */}
            <div
              style={{
                background: "#161b22",
                borderTop: "1px solid #21262d",
                padding: "4px 16px",
                display: "flex",
                gap: 20,
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 11, color: "#6e7681" }}>
                Lines: {code.split("\n").length}
              </span>
              <span style={{ fontSize: 11, color: "#6e7681" }}>
                Chars: {code.length}
              </span>
              <span
                style={{ fontSize: 11, color: "#6e7681", marginLeft: "auto" }}
              >
                Tab = 2 spaces
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
