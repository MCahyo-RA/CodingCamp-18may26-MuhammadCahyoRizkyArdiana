# Design Document: To-Do List Life Dashboard

## Overview

The To-Do List Life Dashboard is a single-page web application (SPA) built entirely with vanilla HTML, CSS, and JavaScript. It requires no build tools, no backend, and no external dependencies. All user data is persisted via the Browser Local Storage API.

The application is structured as a single HTML file (`index.html`) that loads one CSS file (`css/style.css`) and one JavaScript file (`js/app.js`). The JavaScript module is organized into clearly separated, well-commented sections — one per feature — with shared utility functions at the top.

The dashboard is designed to be used as a browser new-tab replacement or a standalone web page. It is fully responsive and works across Chrome, Firefox, Edge, and Safari.

---

## Architecture

The application follows a **module-per-feature** pattern within a single JS file. There is no framework, no virtual DOM, and no build step. State is held in memory as plain JavaScript objects and arrays, and is synced to Local Storage on every mutation.

```
index.html
├── css/
│   └── style.css          ← All styles, CSS variables for theming
└── js/
    └── app.js             ← All logic, organized by feature section
```

### Data Flow

```
User Interaction
      │
      ▼
Event Listener (in app.js)
      │
      ▼
State Mutation (in-memory JS object/array)
      │
      ├──► Local Storage Write (persist)
      │
      └──► DOM Re-render (update UI)
```

### Initialization Flow

```
DOMContentLoaded
      │
      ├── loadTheme()
      ├── loadGreeting()
      ├── startClock()
      ├── loadTimerDuration()
      ├── loadTasks()
      ├── loadQuickLinks()
      └── attachAllEventListeners()
```

---

## Components and Interfaces

### 1. Clock & Greeting Component

**Responsibility**: Display live time, date, and a personalized greeting.

**DOM Elements**:
- `#clock` — displays HH:MM:SS
- `#date` — displays full date string
- `#greeting` — displays "Good Morning/Afternoon/Evening, [Name]"
- `#name-input` — text input for custom name
- `#name-save-btn` — button to save the name

**Functions**:
```js
startClock()           // Sets interval to update #clock and #date every second
updateGreeting()       // Reads hour, sets greeting text + appends saved name
saveName()             // Reads #name-input, saves to localStorage, calls updateGreeting()
loadGreeting()         // Reads name from localStorage, calls updateGreeting()
getGreetingPhrase(hour) // Returns "Good Morning" | "Good Afternoon" | "Good Evening"
```

### 2. Pomodoro Timer Component

**Responsibility**: Countdown timer with configurable duration, start/pause/stop/reset controls.

**State** (in-memory):
```js
timerState = {
  durationSeconds: 1500,   // default 25 min
  remainingSeconds: 1500,
  intervalId: null,
  isRunning: false
}
```

**DOM Elements**:
- `#timer-display` — shows MM:SS
- `#timer-start-btn`, `#timer-pause-btn`, `#timer-stop-btn`, `#timer-reset-btn`
- `#timer-preset-btns` — preset duration buttons (25, 45, 60 min)
- `#timer-custom-input` — custom minutes input
- `#timer-custom-save-btn` — saves custom duration
- `#timer-error` — validation error message

**Functions**:
```js
startTimer()           // Starts setInterval countdown
pauseTimer()           // Clears interval, retains remainingSeconds
stopTimer()            // Clears interval, resets remainingSeconds to durationSeconds
resetTimer()           // Same as stopTimer but does not start
tickTimer()            // Decrements remainingSeconds, updates display, checks for zero
setTimerDuration(mins) // Validates, sets durationSeconds, saves to localStorage, resets
formatTime(seconds)    // Returns "MM:SS" string
loadTimerDuration()    // Reads duration from localStorage, calls setTimerDuration
onTimerComplete()      // Stops timer, shows notification
```

### 3. Task Manager Component

**Responsibility**: CRUD operations on tasks with sorting and duplicate detection.

**State** (in-memory):
```js
tasks = [
  {
    id: "uuid-string",
    description: "Buy groceries",
    completed: false,
    createdAt: 1700000000000   // Date.now() timestamp
  }
]
```

**DOM Elements**:
- `#task-input` — new task text input
- `#task-add-btn` — add task button
- `#task-list` — `<ul>` container for task items
- `#task-sort-select` — sort order `<select>`
- `#task-error` — validation/duplicate warning message

**Functions**:
```js
addTask()              // Validates, checks duplicates, pushes to tasks[], saves, renders
editTask(id)           // Enables inline edit for a task item
saveTaskEdit(id)       // Validates edited text, updates tasks[], saves, renders
deleteTask(id)         // Removes from tasks[], saves, renders
toggleTask(id)         // Flips completed boolean, saves, renders
renderTasks()          // Sorts tasks per current sort order, builds DOM list
sortTasks(tasks, order) // Returns sorted copy of tasks array
saveTasks()            // JSON.stringify(tasks) → localStorage
loadTasks()            // Parses localStorage, populates tasks[], calls renderTasks()
generateId()           // Returns a unique string ID (crypto.randomUUID or fallback)
isDuplicateTask(desc)  // Returns true if description exists (case-insensitive)
```

### 4. Quick Links Component

**Responsibility**: Add, display, open, and delete URL shortcut cards.

**State** (in-memory):
```js
quickLinks = [
  {
    id: "uuid-string",
    label: "YouTube",
    url: "https://youtube.com"
  }
]
```

**DOM Elements**:
- `#link-url-input` — URL text input
- `#link-label-input` — optional label input
- `#link-add-btn` — add link button
- `#links-container` — grid/flex container for link cards
- `#link-error` — validation error message

**Functions**:
```js
addQuickLink()         // Validates URL, pushes to quickLinks[], saves, renders
deleteQuickLink(id)    // Removes from quickLinks[], saves, renders
renderQuickLinks()     // Builds DOM cards from quickLinks[]
saveQuickLinks()       // JSON.stringify(quickLinks) → localStorage
loadQuickLinks()       // Parses localStorage, populates quickLinks[], calls renderQuickLinks()
isValidUrl(str)        // Returns true if str is a valid URL (uses URL constructor)
```

### 5. Theme Manager Component

**Responsibility**: Toggle and persist Light/Dark theme.

**DOM Elements**:
- `#theme-toggle-btn` — toggle button (icon or text)
- `<body>` — receives `data-theme="dark"` or `data-theme="light"` attribute

**Functions**:
```js
toggleTheme()          // Flips theme, updates body attribute, saves to localStorage
loadTheme()            // Reads theme from localStorage, applies to body
applyTheme(theme)      // Sets body data-theme attribute
```

---

## Data Models

All data is stored in `localStorage` under the following keys:

| Key | Type | Description |
|---|---|---|
| `tld_tasks` | JSON array | Array of Task objects |
| `tld_quick_links` | JSON array | Array of QuickLink objects |
| `tld_timer_duration` | Number (string) | Timer duration in minutes |
| `tld_custom_name` | String | User's custom greeting name |
| `tld_theme` | String | `"light"` or `"dark"` |

### Task Object Schema
```json
{
  "id": "string (unique)",
  "description": "string (non-empty)",
  "completed": "boolean",
  "createdAt": "number (Unix ms timestamp)"
}
```

### QuickLink Object Schema
```json
{
  "id": "string (unique)",
  "label": "string (display name, may equal hostname if not provided)",
  "url": "string (valid URL)"
}
```

### Theme Value
A plain string: `"light"` or `"dark"`.

### Timer Duration Value
A plain integer stored as a string (e.g., `"25"`), representing minutes.

### Custom Name Value
A plain string (e.g., `"Cahyo"`).

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Task addition round-trip

*For any* non-empty task description, after adding the task and reading back from Local Storage, the stored task list SHALL contain an entry whose description matches the original input.

**Validates: Requirements 3.1, 6.2**

### Property 2: Whitespace task rejection

*For any* string composed entirely of whitespace characters, attempting to add it as a task SHALL leave the task list unchanged.

**Validates: Requirements 3.3**

### Property 3: Duplicate task rejection

*For any* task description already present in the task list (compared case-insensitively), attempting to add the same description again SHALL leave the task list unchanged.

**Validates: Requirements 3.2**

### Property 4: Task completion toggle round-trip

*For any* task in the list, toggling its completion status twice SHALL return the task to its original completion state.

**Validates: Requirements 3.4**

### Property 5: Task sort — completed status ordering

*For any* task list containing both completed and incomplete tasks, sorting by "Completed status" SHALL produce a list where all incomplete tasks appear before all completed tasks.

**Validates: Requirements 3.8**

### Property 6: Task sort — alphabetical ordering

*For any* task list, sorting by "Alphabetical order" SHALL produce a list where every adjacent pair of tasks satisfies `tasks[i].description.toLowerCase() <= tasks[i+1].description.toLowerCase()`.

**Validates: Requirements 3.9**

### Property 7: Task sort — chronological ordering

*For any* task list, sorting by "Oldest first" SHALL produce a list where every adjacent pair satisfies `tasks[i].createdAt <= tasks[i+1].createdAt`.

**Validates: Requirements 3.11**

### Property 8: Quick Link URL validation

*For any* string that is not a valid URL (as determined by the URL constructor), attempting to add it as a Quick Link SHALL leave the Quick Links list unchanged.

**Validates: Requirements 4.2**

### Property 9: Quick Link addition round-trip

*For any* valid URL and label, after adding the Quick Link and reading back from Local Storage, the stored Quick Links list SHALL contain an entry with the matching URL.

**Validates: Requirements 4.1, 6.2**

### Property 10: Theme toggle round-trip

*For any* current theme value, toggling the theme twice SHALL restore the Dashboard to the original theme.

**Validates: Requirements 5.2**

### Property 11: Timer duration persistence round-trip

*For any* valid positive integer duration in minutes, after saving the duration and reloading from Local Storage, the Pomodoro Timer SHALL display the same duration.

**Validates: Requirements 2.10, 6.2**

### Property 12: Greeting phrase correctness

*For any* hour value in [0, 23], the greeting phrase returned SHALL be exactly one of "Good Morning" (05–11), "Good Afternoon" (12–17), or "Good Evening" (18–04).

**Validates: Requirements 1.3, 1.4, 1.5**

---

## Error Handling

| Scenario | Handling |
|---|---|
| Empty task input | Show inline validation message; do not add task |
| Duplicate task | Show inline warning; do not add task |
| Invalid timer duration | Show inline error; retain previous duration |
| Invalid Quick Link URL | Show inline validation error; do not add link |
| Empty task edit | Reject save; show validation message |
| Local Storage unavailable | Gracefully degrade — app works in-session without persistence; log warning to console |
| `crypto.randomUUID` unavailable | Fall back to `Math.random()`-based ID generator |

---

## Testing Strategy

> **Note**: Per project constraints, no test files or testing framework setup is required. The correctness properties and testing strategy below are provided as a reference for manual verification and future automated testing if desired.

### Dual Approach

**Unit / Example Tests** (manual or future automated):
- Verify `getGreetingPhrase(hour)` returns correct string for boundary hours (0, 5, 12, 18, 23).
- Verify `isValidUrl()` correctly accepts valid URLs and rejects invalid strings.
- Verify `formatTime(seconds)` returns correct `MM:SS` for edge values (0, 59, 60, 3600).
- Verify `isDuplicateTask()` is case-insensitive.
- Verify `sortTasks()` for each of the four sort modes with a known fixture.

**Property-Based Tests** (reference only — not implemented in this project):
Each correctness property above maps to a property-based test that would generate random inputs and assert the universal invariant. The properties are numbered to match the Correctness Properties section.

### Manual Verification Checklist

- [~] Clock updates every second without drift.
- [~] Greeting changes at 05:00, 12:00, and 18:00 boundaries.
- [~] Custom name persists after page refresh.
- [~] Timer counts down accurately; notification fires at zero.
- [~] Timer duration persists after page refresh.
- [~] Tasks persist after page refresh.
- [~] Duplicate task warning appears; list unchanged.
- [~] Whitespace-only task is rejected.
- [~] All four sort orders produce correct ordering.
- [~] Quick Links open in new tab.
- [ ] Invalid URL is rejected with error message.
- [~] Quick Links persist after page refresh.
- [~] Theme toggle switches styles; persists after refresh.
- [~] Layout is usable on mobile (≤ 375px width) and desktop (≥ 1280px width).
- [~] App works offline (no network requests).
