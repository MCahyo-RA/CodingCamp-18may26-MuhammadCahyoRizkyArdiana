/* ============================================================
   app.js — To-Do List Life Dashboard
   All application logic, organized by feature section:
     1. Utilities & shared helpers
     2. Theme Manager
     3. Clock & Greeting
     4. Pomodoro Timer
     5. Task Manager
     6. Quick Links Manager
     7. Initialization (DOMContentLoaded)
   ============================================================ */

/* ============================================================
   SECTION 2: Theme Manager
   Handles Light / Dark theme toggling and persistence.
   Requirements: 5.1, 5.2, 5.4, 5.5, 5.6
   localStorage key: "tld_theme"
   ============================================================ */

/**
 * applyTheme(theme)
 * Sets the data-theme attribute on <body> to the given theme value
 * ("light" or "dark"), which drives all CSS variable overrides.
 * Also updates the toggle button label to reflect the current state.
 *
 * @param {string} theme - "light" or "dark"
 */
function applyTheme(theme) {
  document.body.dataset.theme = theme;

  // Update the toggle button text so it always shows the *opposite* action
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    if (theme === 'dark') {
      btn.textContent = '☀️ Light Mode';
    } else {
      btn.textContent = '🌙 Dark Mode';
    }
  }
}

/**
 * toggleTheme()
 * Reads the current theme from <body>, flips it to the opposite value,
 * applies the new theme via applyTheme(), and persists the choice to
 * localStorage under the key "tld_theme".
 * Satisfies Requirements 5.1, 5.2, 5.4.
 */
function toggleTheme() {
  const currentTheme = document.body.dataset.theme || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';

  applyTheme(newTheme);

  try {
    localStorage.setItem('tld_theme', newTheme);
  } catch (err) {
    // localStorage unavailable — theme change still applies for this session
    console.warn('Theme Manager: localStorage unavailable, theme will not persist.', err);
  }
}

/**
 * loadTheme()
 * Reads the saved theme preference from localStorage ("tld_theme").
 * Defaults to "light" if no preference is stored (Requirement 5.6).
 * Calls applyTheme() to restore the UI to the saved state (Requirement 5.5).
 */
function loadTheme() {
  let savedTheme = 'light'; // default per Requirement 5.6

  try {
    const stored = localStorage.getItem('tld_theme');
    if (stored === 'light' || stored === 'dark') {
      savedTheme = stored;
    }
  } catch (err) {
    // localStorage unavailable — fall back to default light theme
    console.warn('Theme Manager: localStorage unavailable, defaulting to light theme.', err);
  }

  applyTheme(savedTheme);
}

/* ============================================================
   SECTION 3: Clock & Greeting
   Displays live time, date, and a time-sensitive personalized greeting.
   Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8
   localStorage key: "tld_custom_name"
   ============================================================ */

/**
 * getGreetingPhrase(hour)
 * Returns the appropriate greeting phrase based on the hour of the day.
 *
 * - "Good Morning"   → 05:00–11:59  (hours 5–11)
 * - "Good Afternoon" → 12:00–17:59  (hours 12–17)
 * - "Good Evening"   → 18:00–04:59  (hours 18–23 and 0–4)
 *
 * @param {number} hour - Integer in range [0, 23]
 * @returns {string} One of "Good Morning", "Good Afternoon", "Good Evening"
 */
function getGreetingPhrase(hour) {
  if (hour >= 5 && hour <= 11) {
    return 'Good Morning';
  } else if (hour >= 12 && hour <= 17) {
    return 'Good Afternoon';
  } else {
    return 'Good Evening';
  }
}

/**
 * updateGreeting()
 * Reads the current hour, determines the greeting phrase, reads the saved
 * custom name from localStorage, and updates the #greeting element.
 *
 * If a custom name is stored under "tld_custom_name", the greeting becomes
 * e.g. "Good Morning, Cahyo". Otherwise it shows just "Good Morning".
 * Satisfies Requirements 1.3, 1.4, 1.5, 1.6, 1.8.
 */
function updateGreeting() {
  const hour = new Date().getHours();
  const phrase = getGreetingPhrase(hour);

  let name = '';
  try {
    name = localStorage.getItem('tld_custom_name') || '';
  } catch (err) {
    console.warn('Clock & Greeting: localStorage unavailable, name will not be read.', err);
  }

  const greetingEl = document.getElementById('greeting');
  if (greetingEl) {
    greetingEl.textContent = name.trim() ? `${phrase}, ${name.trim()}` : phrase;
  }
}

/**
 * startClock()
 * Starts a 1-second interval that:
 *   1. Updates #clock with the current local time in HH:MM:SS format.
 *   2. Updates the #clock datetime attribute with an ISO timestamp (accessibility).
 *   3. Updates #date with a human-readable date string (e.g. "Monday, January 1, 2025").
 *   4. Calls updateGreeting() so the phrase stays in sync as midnight passes.
 *
 * Also performs an immediate update before the first tick.
 * Satisfies Requirements 1.1, 1.2.
 */
function startClock() {
  function tick() {
    const now = new Date();

    // --- Update #clock (HH:MM:SS, zero-padded) ---
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const timeString = `${hh}:${mm}:${ss}`;

    const clockEl = document.getElementById('clock');
    if (clockEl) {
      clockEl.textContent = timeString;
      clockEl.setAttribute('datetime', now.toISOString());
    }

    // --- Update #date (human-readable, e.g. "Monday, January 1, 2025") ---
    const dateString = now.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const dateEl = document.getElementById('date');
    if (dateEl) {
      dateEl.textContent = dateString;
    }

    // --- Keep greeting phrase in sync ---
    updateGreeting();
  }

  // Run immediately so there is no blank display on load
  tick();

  // Then update every second
  setInterval(tick, 1000);
}

/**
 * saveName()
 * Reads the value from #name-input, trims whitespace, saves it to
 * localStorage under "tld_custom_name", and calls updateGreeting() to
 * reflect the change immediately.
 * Satisfies Requirements 1.6, 1.7.
 */
function saveName() {
  const nameInput = document.getElementById('name-input');
  if (!nameInput) return;

  const name = nameInput.value.trim();

  try {
    localStorage.setItem('tld_custom_name', name);
  } catch (err) {
    console.warn('Clock & Greeting: localStorage unavailable, name will not persist.', err);
  }

  updateGreeting();
}

/**
 * loadGreeting()
 * Called once on DOMContentLoaded to immediately render the correct greeting
 * (with or without a saved name) before the first clock tick fires.
 * Satisfies Requirement 1.8.
 */
function loadGreeting() {
  updateGreeting();
}

/* ============================================================
   SECTION 7: Initialization
   Single DOMContentLoaded listener that bootstraps all features.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Theme Manager setup ---
  // Restore the previously saved theme (or default to light)
  loadTheme();

  // Attach the toggle button click handler (Requirement 5.1)
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // --- Clock & Greeting setup ---
  // Render the greeting immediately with any saved name (Requirement 1.8)
  loadGreeting();

  // Start the live clock (updates every second) (Requirements 1.1, 1.2)
  startClock();

  // Save name when the user clicks the Save button (Requirements 1.6, 1.7)
  const nameSaveBtn = document.getElementById('name-save-btn');
  if (nameSaveBtn) {
    nameSaveBtn.addEventListener('click', saveName);
  }

  // Additional feature initializations will be added here as each
  // section is implemented (Timer, Tasks, Quick Links).
});
