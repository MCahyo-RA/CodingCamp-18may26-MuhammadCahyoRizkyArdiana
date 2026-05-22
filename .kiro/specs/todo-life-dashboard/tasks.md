# Implementation Plan: To-Do List Life Dashboard

## Overview

Implement the To-Do List Life Dashboard as a single-page vanilla HTML/CSS/JS web application. The implementation is broken into incremental steps: project scaffolding, then one feature at a time, each wired into the page before moving on. No build tools, no frameworks, no test files.

---

## Tasks

- [x] 1. Scaffold project structure and base HTML
  - Create `index.html` with semantic HTML5 boilerplate (`<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>`)
  - Add `<link>` to `css/style.css` and `<script src="js/app.js" defer>` in `index.html`
  - Create `css/style.css` with an empty file and `js/app.js` with an empty file
  - Add semantic landmark elements: `<header>`, `<main>`, `<section>` for each feature area, `<footer>`
  - Add `id` attributes matching the component DOM element list in the design document
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 2. Implement CSS foundation and theme system
  - [x] 2.1 Define CSS custom properties (variables) for Light and Dark themes
    - Declare `:root` variables for background, surface, text, accent, border colors
    - Declare `[data-theme="dark"]` overrides for all color variables
    - Add `transition: background-color 0.3s, color 0.3s` to `body` for smooth theme switching
    - _Requirements: 5.3, 7.5_
  - [x] 2.2 Implement base layout with Flexbox/Grid
    - Style `body` with a centered column layout
    - Use CSS Grid for the main dashboard grid (greeting + timer in one row, tasks + links in another)
    - Add responsive breakpoints so layout stacks vertically on screens ≤ 768px
    - _Requirements: 7.5, 7.6_
  - [x] 2.3 Implement Theme Manager in `js/app.js`
    - Write `applyTheme(theme)` — sets `document.body.dataset.theme`
    - Write `toggleTheme()` — flips between `"light"` and `"dark"`, calls `applyTheme`, saves to `localStorage` under key `tld_theme`
    - Write `loadTheme()` — reads `tld_theme` from `localStorage`; defaults to `"light"` if absent; calls `applyTheme`
    - Attach click listener to `#theme-toggle-btn` → `toggleTheme()`
    - Call `loadTheme()` on `DOMContentLoaded`
    - _Requirements: 5.1, 5.2, 5.4, 5.5, 5.6_

- [-] 3. Implement Clock and Greeting Section
  - [-] 3.1 Build Clock & Greeting HTML structure
    - Add `<time id="clock">`, `<p id="date">`, `<h1 id="greeting">` inside the greeting `<section>`
    - Add `<input id="name-input" type="text">` and `<button id="name-save-btn">` for custom name entry
    - _Requirements: 1.1, 1.2, 1.6_
  - [~] 3.2 Implement clock and greeting logic in `js/app.js`
    - Write `getGreetingPhrase(hour)` — returns `"Good Morning"` for hours 5–11, `"Good Afternoon"` for 12–17, `"Good Evening"` for 18–23 and 0–4
    - Write `updateGreeting()` — reads current hour, calls `getGreetingPhrase`, reads `tld_custom_name` from `localStorage`, sets `#greeting` text
    - Write `startClock()` — calls `setInterval` every 1000ms to update `#clock` (HH:MM:SS) and `#date`, and calls `updateGreeting()`
    - Write `saveName()` — reads `#name-input` value, trims it, saves to `localStorage` under `tld_custom_name`, calls `updateGreeting()`
    - Write `loadGreeting()` — calls `updateGreeting()` on load
    - Attach click listener to `#name-save-btn` → `saveName()`
    - Call `startClock()` and `loadGreeting()` on `DOMContentLoaded`
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8_

- [~] 4. Implement Pomodoro Timer
  - [~] 4.1 Build Timer HTML structure
    - Add `<div id="timer-display">` showing `MM:SS`
    - Add buttons: `#timer-start-btn`, `#timer-pause-btn`, `#timer-stop-btn`, `#timer-reset-btn`
    - Add preset buttons for 25, 45, 60 minutes (`#timer-preset-btns` group)
    - Add `<input id="timer-custom-input" type="number">` and `<button id="timer-custom-save-btn">`
    - Add `<p id="timer-error">` for validation messages
    - _Requirements: 2.1, 2.7, 2.8_
  - [~] 4.2 Implement Timer logic in `js/app.js`
    - Declare `timerState` object with `durationSeconds`, `remainingSeconds`, `intervalId`, `isRunning`
    - Write `formatTime(seconds)` — returns `"MM:SS"` string
    - Write `updateTimerDisplay()` — sets `#timer-display` text using `formatTime(timerState.remainingSeconds)`
    - Write `tickTimer()` — decrements `remainingSeconds`, calls `updateTimerDisplay()`, calls `onTimerComplete()` if zero
    - Write `startTimer()` — sets `isRunning = true`, starts `setInterval(tickTimer, 1000)`, stores interval ID
    - Write `pauseTimer()` — clears interval, sets `isRunning = false`, retains `remainingSeconds`
    - Write `stopTimer()` — clears interval, resets `remainingSeconds` to `durationSeconds`, calls `updateTimerDisplay()`
    - Write `resetTimer()` — same as `stopTimer()` but does not start
    - Write `onTimerComplete()` — calls `stopTimer()`, shows browser `alert` or updates a status element
    - Write `setTimerDuration(mins)` — validates positive integer, sets `durationSeconds = mins * 60`, resets timer, saves `mins` to `localStorage` under `tld_timer_duration`
    - Write `loadTimerDuration()` — reads `tld_timer_duration` from `localStorage`, calls `setTimerDuration`; defaults to 25 if absent
    - Attach listeners: Start → `startTimer`, Pause → `pauseTimer`, Stop → `stopTimer`, Reset → `resetTimer`
    - Attach listeners to preset buttons → `setTimerDuration(25/45/60)`
    - Attach listener to `#timer-custom-save-btn` → reads `#timer-custom-input`, validates, calls `setTimerDuration` or shows `#timer-error`
    - Call `loadTimerDuration()` on `DOMContentLoaded`
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10_

- [ ] 5. Checkpoint — verify clock, greeting, and timer
  - Ensure all tests pass, ask the user if questions arise.

- [~] 6. Implement Task Manager
  - [~] 6.1 Build Task List HTML structure
    - Add `<input id="task-input" type="text">` and `<button id="task-add-btn">`
    - Add `<select id="task-sort-select">` with options: Completed status, Alphabetical, Newest first, Oldest first
    - Add `<ul id="task-list">` as the task container
    - Add `<p id="task-error">` for validation/duplicate messages
    - _Requirements: 3.1, 3.8, 3.9, 3.10, 3.11_
  - [ ] 6.2 Implement Task Manager core logic in `js/app.js`
    - Declare `tasks` array in module scope
    - Write `generateId()` — returns `crypto.randomUUID()` or a `Math.random()`-based fallback
    - Write `isDuplicateTask(desc)` — returns `true` if any task's description matches `desc` case-insensitively
    - Write `saveTasks()` — `localStorage.setItem('tld_tasks', JSON.stringify(tasks))`
    - Write `loadTasks()` — parses `tld_tasks` from `localStorage`, populates `tasks[]`, calls `renderTasks()`
    - Write `addTask()` — trims input, validates non-empty, checks duplicate, pushes new Task object, calls `saveTasks()` and `renderTasks()`
    - Write `deleteTask(id)` — filters `tasks` by id, calls `saveTasks()` and `renderTasks()`
    - Write `toggleTask(id)` — finds task by id, flips `completed`, calls `saveTasks()` and `renderTasks()`
    - Write `editTask(id)` — replaces task list item with an inline edit input pre-filled with current description
    - Write `saveTaskEdit(id, newDesc)` — validates non-empty/non-whitespace, updates task description, calls `saveTasks()` and `renderTasks()`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.12_
  - [ ] 6.3 Implement task sorting and rendering in `js/app.js`
    - Write `sortTasks(tasks, order)` — returns a sorted copy of the array for each of the four sort modes
    - Write `renderTasks()` — reads current sort order from `#task-sort-select`, calls `sortTasks`, builds `<li>` elements with complete toggle, edit button, delete button, appends to `#task-list`
    - Attach listener to `#task-add-btn` → `addTask()`
    - Attach listener to `#task-sort-select` change → `renderTasks()`
    - Call `loadTasks()` on `DOMContentLoaded`
    - _Requirements: 3.8, 3.9, 3.10, 3.11_

- [~] 7. Implement Quick Links Manager
  - [ ] 7.1 Build Quick Links HTML structure
    - Add `<input id="link-url-input" type="url">` and `<input id="link-label-input" type="text">`
    - Add `<button id="link-add-btn">`
    - Add `<div id="links-container">` as the card grid
    - Add `<p id="link-error">` for validation messages
    - _Requirements: 4.1, 4.2_
  - [ ] 7.2 Implement Quick Links logic in `js/app.js`
    - Declare `quickLinks` array in module scope
    - Write `isValidUrl(str)` — attempts `new URL(str)`, returns `true` if no error, `false` otherwise
    - Write `saveQuickLinks()` — `localStorage.setItem('tld_quick_links', JSON.stringify(quickLinks))`
    - Write `loadQuickLinks()` — parses `tld_quick_links` from `localStorage`, populates `quickLinks[]`, calls `renderQuickLinks()`
    - Write `addQuickLink()` — reads URL and label inputs, validates URL with `isValidUrl`, pushes new QuickLink object, calls `saveQuickLinks()` and `renderQuickLinks()`
    - Write `deleteQuickLink(id)` — filters `quickLinks` by id, calls `saveQuickLinks()` and `renderQuickLinks()`
    - Write `renderQuickLinks()` — builds `<a>` card elements with `target="_blank"` and a delete button, appends to `#links-container`
    - Attach listener to `#link-add-btn` → `addQuickLink()`
    - Call `loadQuickLinks()` on `DOMContentLoaded`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 8. Checkpoint — verify tasks and quick links
  - Ensure all tests pass, ask the user if questions arise.

- [~] 9. Apply component styles in `css/style.css`
  - [ ] 9.1 Style the Greeting section
    - Large clock display, readable date, prominent greeting heading
    - Style the name input and save button inline
    - _Requirements: NFR-3_
  - [ ] 9.2 Style the Pomodoro Timer section
    - Large `MM:SS` display with monospace font
    - Style control buttons (Start/Pause/Stop/Reset) as a button group
    - Style preset duration buttons distinctly from control buttons
    - Style error message text in a warning color
    - _Requirements: NFR-3_
  - [ ] 9.3 Style the Task List section
    - Style task input and add button inline
    - Style each task `<li>` with checkbox, description text, edit and delete buttons
    - Apply strikethrough and muted color to completed tasks
    - Style the sort `<select>` element
    - _Requirements: NFR-3_
  - [ ] 9.4 Style the Quick Links section
    - Style `#links-container` as a CSS Grid with auto-fill columns
    - Style each link card with padding, border-radius, hover effect
    - Style the delete button on each card
    - _Requirements: NFR-3_
  - [ ] 9.5 Style the theme toggle button
    - Position in the page header
    - Show a sun/moon icon or Light/Dark label
    - _Requirements: 5.1, NFR-3_

- [ ] 10. Wire all initialization calls and finalize `js/app.js`
  - Add a single `DOMContentLoaded` event listener at the bottom of `js/app.js`
  - Inside the listener, call in order: `loadTheme()`, `loadGreeting()`, `startClock()`, `loadTimerDuration()`, `loadTasks()`, `loadQuickLinks()`
  - Attach all remaining event listeners inside the same `DOMContentLoaded` callback
  - Review `js/app.js` for any duplicated code; extract shared logic into utility functions
  - Add descriptive comments to each section of `js/app.js`
  - _Requirements: 6.3, 7.1, 7.4_

- [~] 11. Responsive design and cross-browser polish
  - [~] 11.1 Add responsive CSS media queries
    - At ≤ 768px: stack all sections vertically, full-width inputs and buttons
    - At ≤ 480px: reduce font sizes, adjust padding
    - Ensure no horizontal scrolling at any viewport width
    - _Requirements: 7.6_
  - [ ] 11.2 Verify cross-browser compatibility
    - Check that `localStorage`, `crypto.randomUUID` (with fallback), `URL` constructor, and CSS custom properties are used with appropriate fallbacks
    - Ensure `<input type="url">` and `<input type="number">` degrade gracefully in older browsers
    - _Requirements: 7.7_

- [ ] 12. Final checkpoint — full integration review
  - Ensure all tests pass, ask the user if questions arise.
  - Verify the manual verification checklist from the design document:
    - Clock updates every second
    - Greeting changes at correct hour boundaries
    - All data persists after page refresh
    - Duplicate task warning works
    - All four sort orders produce correct results
    - Quick Links open in new tab
    - Invalid URL is rejected
    - Theme toggle persists after refresh
    - Layout is usable on mobile and desktop
    - App works offline

---

## Task Dependency Graph

```json
{
  "waves": [
    { "wave": 1, "tasks": ["1"] },
    { "wave": 2, "tasks": ["2"] },
    { "wave": 3, "tasks": ["3"] },
    { "wave": 4, "tasks": ["4"] },
    { "wave": 5, "tasks": ["5"] },
    { "wave": 6, "tasks": ["6"] },
    { "wave": 7, "tasks": ["7"] },
    { "wave": 8, "tasks": ["8"] },
    { "wave": 9, "tasks": ["9"] },
    { "wave": 10, "tasks": ["10"] },
    { "wave": 11, "tasks": ["11"] },
    { "wave": 12, "tasks": ["12"] }
  ]
}
```

---

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP (none in this project — no test files per project constraints)
- Each task references specific requirements for traceability
- Checkpoints at tasks 5, 8, and 12 ensure incremental validation
- All state mutations must call the corresponding `save*()` function immediately to satisfy Requirement 6.2
- The `tld_` prefix on all localStorage keys avoids collisions with other apps on the same origin
