# Requirements Document

## Introduction

The To-Do List Life Dashboard is a modern productivity web application built with vanilla HTML, CSS, and JavaScript. It runs entirely in the browser with no backend server, using the Browser Local Storage API for data persistence. The dashboard combines a greeting section, a Pomodoro focus timer, a to-do list manager, quick links, and a theme system into a single clean interface — suitable for use as a standalone web app or a browser new-tab replacement.

## Glossary

- **Dashboard**: The single-page web application described in this document.
- **Task**: A to-do item created by the user, consisting of a text description and a completion status.
- **Quick Link**: A user-defined URL shortcut displayed as a clickable card or button.
- **Pomodoro Timer**: A countdown timer used for focused work sessions, defaulting to 25 minutes.
- **Local Storage**: The Browser Local Storage API used to persist all user data client-side.
- **Theme**: The visual color scheme of the Dashboard (Light or Dark).
- **Greeting**: The time-sensitive salutation displayed at the top of the Dashboard.
- **Custom Name**: A user-provided name appended to the Greeting (e.g., "Good Morning, Cahyo").

---

## Requirements

### Requirement 1: Greeting Section

**User Story:** As a user, I want to see the current time, date, and a personalized greeting, so that I feel welcomed and oriented when I open the Dashboard.

#### Acceptance Criteria

1. THE Dashboard SHALL display the current local time, updated every second.
2. THE Dashboard SHALL display the current local date in a human-readable format.
3. WHEN the local time is between 05:00 and 11:59, THE Dashboard SHALL display the greeting "Good Morning".
4. WHEN the local time is between 12:00 and 17:59, THE Dashboard SHALL display the greeting "Good Afternoon".
5. WHEN the local time is between 18:00 and 04:59, THE Dashboard SHALL display the greeting "Good Evening".
6. WHEN a Custom Name has been saved, THE Dashboard SHALL append the Custom Name to the greeting (e.g., "Good Morning, Cahyo").
7. WHEN a user submits a new Custom Name, THE Dashboard SHALL save the Custom Name to Local Storage and update the greeting immediately.
8. IF Local Storage does not contain a Custom Name, THEN THE Dashboard SHALL display the greeting without a name suffix.

---

### Requirement 2: Focus Timer (Pomodoro Timer)

**User Story:** As a user, I want a configurable countdown timer, so that I can manage focused work sessions using the Pomodoro technique.

#### Acceptance Criteria

1. THE Pomodoro_Timer SHALL default to a 25-minute countdown duration on first load.
2. WHEN the user presses the Start button, THE Pomodoro_Timer SHALL begin counting down from the current duration.
3. WHEN the user presses the Pause button during an active countdown, THE Pomodoro_Timer SHALL pause the countdown and retain the remaining time.
4. WHEN the user presses the Stop button, THE Pomodoro_Timer SHALL stop the countdown and reset to the current configured duration.
5. WHEN the user presses the Reset button, THE Pomodoro_Timer SHALL reset the countdown to the current configured duration without starting.
6. WHEN the countdown reaches zero, THE Pomodoro_Timer SHALL stop and provide a visual or audio notification to the user.
7. WHEN the user selects a preset duration (25, 45, or 60 minutes), THE Pomodoro_Timer SHALL update the configured duration and reset the countdown to the new duration.
8. WHEN the user enters a custom duration in minutes, THE Pomodoro_Timer SHALL validate that the value is a positive integer and update the configured duration accordingly.
9. IF the user enters an invalid custom duration (non-numeric or less than 1), THEN THE Pomodoro_Timer SHALL display an error message and retain the previous duration.
10. WHEN a valid custom duration is saved, THE Pomodoro_Timer SHALL persist the duration to Local Storage so it is restored on next page load.

---

### Requirement 3: To-Do List

**User Story:** As a user, I want to manage a list of tasks, so that I can track what I need to accomplish and mark progress.

#### Acceptance Criteria

1. WHEN a user submits a non-empty task description, THE Task_Manager SHALL add the task to the list and persist it to Local Storage.
2. WHEN a user attempts to add a task with a description that already exists in the list (case-insensitive), THE Task_Manager SHALL display a warning message and not add the duplicate task.
3. WHEN a user attempts to add a task with an empty or whitespace-only description, THE Task_Manager SHALL prevent the addition and display a validation message.
4. WHEN a user clicks the complete toggle on a task, THE Task_Manager SHALL toggle the task's completion status and persist the updated state to Local Storage.
5. WHEN a user initiates an edit on a task, THE Task_Manager SHALL allow the user to modify the task description and save the updated description to Local Storage.
6. IF a user saves an edited task with an empty or whitespace-only description, THEN THE Task_Manager SHALL reject the edit and display a validation message.
7. WHEN a user deletes a task, THE Task_Manager SHALL remove the task from the list and update Local Storage.
8. WHEN the user selects "Completed status" sort, THE Task_Manager SHALL display incomplete tasks before completed tasks.
9. WHEN the user selects "Alphabetical order" sort, THE Task_Manager SHALL display tasks sorted A–Z by description.
10. WHEN the user selects "Newest first" sort, THE Task_Manager SHALL display tasks in reverse chronological order of creation.
11. WHEN the user selects "Oldest first" sort, THE Task_Manager SHALL display tasks in chronological order of creation.
12. THE Task_Manager SHALL restore all tasks from Local Storage on page load.

---

### Requirement 4: Quick Links

**User Story:** As a user, I want to save and access my favorite website links, so that I can navigate to frequently used sites quickly from the Dashboard.

#### Acceptance Criteria

1. WHEN a user submits a valid URL and an optional label, THE Quick_Links_Manager SHALL add the link as a clickable card and persist it to Local Storage.
2. IF a user submits a URL that is not a valid URL format, THEN THE Quick_Links_Manager SHALL display a validation error and not add the link.
3. WHEN a user clicks a Quick Link card, THE Quick_Links_Manager SHALL open the associated URL in a new browser tab.
4. WHEN a user deletes a Quick Link, THE Quick_Links_Manager SHALL remove the card from the display and update Local Storage.
5. THE Quick_Links_Manager SHALL restore all saved Quick Links from Local Storage on page load.

---

### Requirement 5: Theme System

**User Story:** As a user, I want to switch between Light and Dark modes, so that I can use the Dashboard comfortably in different lighting conditions.

#### Acceptance Criteria

1. THE Theme_Manager SHALL provide a toggle button to switch between Light Mode and Dark Mode.
2. WHEN the user activates the theme toggle, THE Theme_Manager SHALL switch the active theme and apply the new visual styles to the entire Dashboard.
3. WHEN the theme changes, THE Theme_Manager SHALL apply a smooth CSS transition so the visual change is not abrupt.
4. WHEN the user changes the theme, THE Theme_Manager SHALL persist the selected theme to Local Storage.
5. WHEN the Dashboard loads, THE Theme_Manager SHALL restore the previously saved theme from Local Storage.
6. IF no theme preference is saved in Local Storage, THEN THE Theme_Manager SHALL default to Light Mode.

---

### Requirement 6: Data Persistence

**User Story:** As a user, I want all my settings and data to be saved automatically, so that I do not lose my tasks, links, or preferences after closing or refreshing the browser.

#### Acceptance Criteria

1. THE Dashboard SHALL use the Browser Local Storage API as the sole persistence mechanism.
2. WHEN any user data changes (tasks, links, timer duration, custom name, theme), THE Dashboard SHALL write the updated data to Local Storage immediately.
3. WHEN the Dashboard loads, THE Dashboard SHALL read all persisted data from Local Storage and restore the UI to the previous state.
4. THE Dashboard SHALL function correctly without any backend server or network connection.

---

### Requirement 7: Technical Constraints and Code Quality

**User Story:** As a developer, I want the codebase to follow strict technology and structure constraints, so that the project remains simple, maintainable, and beginner-friendly.

#### Acceptance Criteria

1. THE Dashboard SHALL be implemented using only HTML, CSS, and vanilla JavaScript — no third-party frameworks or libraries.
2. THE Dashboard SHALL use semantic HTML elements throughout the markup.
3. THE Dashboard SHALL use a single CSS file located at `css/style.css`.
4. THE Dashboard SHALL use a single JavaScript file located at `js/app.js`.
5. THE Dashboard SHALL use CSS Flexbox or Grid for responsive layout.
6. THE Dashboard SHALL be usable on desktop and mobile screen sizes without horizontal scrolling.
7. THE Dashboard SHALL be compatible with Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari.
8. THE Dashboard SHALL load and render correctly without any build tools, bundlers, or package managers.
