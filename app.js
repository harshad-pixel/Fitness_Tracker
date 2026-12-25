// =============================================================
// -- Supabase setup --
// =============================================================

const SUPABASE_URL = 'https://ntxqwojhsaxubquhdfzi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_hc960vuEjjelT7Dpef4YIw_UeCeP1QM';

// supabase-js v2 UMD build exposes the factory on window.supabase.
// We name our client supabaseClient to avoid colliding with that global.
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =============================================================
// -- Page & auth state --
// =============================================================

// Pages that require a logged-in session
var PROTECTED_PAGES = ['log', 'today', 'history'];

// Pages that are always public
var PUBLIC_PAGES = ['home', 'exercises', 'progress', 'settings', 'help'];

// All page keys known to the router
var PAGE_IDS = PUBLIC_PAGES.concat(PROTECTED_PAGES);

// The last public page the user was on — used when closing the auth popup
// without logging in, so we can send them back somewhere sensible.
var lastPublicPage = 'exercises';

// Currently signed-in Supabase user object, or null if logged out.
var currentUser = null;

// =============================================================
// -- Navigation --
// =============================================================

// Show the requested page, hide all others, update the sidebar highlight
// and URL hash. If the page is protected and the user is logged out,
// open the auth popup instead (page content stays hidden).
function navigateTo(page) {
  // Fall back to a safe default for unknown or empty hashes
  if (PAGE_IDS.indexOf(page) === -1) {
    page = 'exercises';
  }

  // If the requested page is protected and there is no session, intercept:
  // remember which page was asked for, open the auth popup, and stop here.
  if (PROTECTED_PAGES.indexOf(page) !== -1 && !currentUser) {
    openAuthModal(page);
    return;
  }

  // Track the last public page so the popup close button can return there
  if (PUBLIC_PAGES.indexOf(page) !== -1) {
    lastPublicPage = page;
  }

  // Show only the target section
  PAGE_IDS.forEach(function (id) {
    var section = document.getElementById('page-' + id);
    if (!section) { return; }
    if (id === page) {
      section.removeAttribute('hidden');
    } else {
      section.setAttribute('hidden', '');
    }
  });

  // Highlight the matching sidebar link
  document.querySelectorAll('.sidebar-link').forEach(function (link) {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Keep the URL hash in sync (no extra history entry)
  if (location.hash !== '#' + page) {
    history.replaceState(null, '', '#' + page);
  }
}

// Handle browser back/forward and direct hash edits
window.addEventListener('hashchange', function () {
  navigateTo(location.hash.replace('#', ''));
});

// =============================================================
// -- Top-bar: login button vs. profile dropdown --
// =============================================================

// Update the top-bar right corner to reflect auth state.
// Logged out: show "Log in" button, hide profile.
// Logged in:  hide "Log in" button, show profile with email.
function updateTopBar(user) {
  var loginBtn       = document.getElementById('topbarLoginBtn');
  var profileBtn     = document.getElementById('profileBtn');
  var profileDropdown = document.getElementById('profileDropdown');

  if (user) {
    loginBtn.hidden    = true;
    profileBtn.hidden  = false;
    document.getElementById('userEmail').textContent = user.email;
  } else {
    loginBtn.hidden    = false;
    profileBtn.hidden  = true;
    // Make sure the dropdown is closed too
    profileDropdown.hidden = true;
    profileBtn.setAttribute('aria-expanded', 'false');
  }
}

// Top-bar "Log in" button — opens the popup with no specific destination;
// after login, the user stays on the current page.
document.getElementById('topbarLoginBtn').addEventListener('click', function () {
  openAuthModal(null);
});

// Profile dropdown toggle (logged-in state)
document.getElementById('profileBtn').addEventListener('click', function () {
  var dropdown = document.getElementById('profileDropdown');
  var open     = !dropdown.hidden;
  dropdown.hidden = open;
  this.setAttribute('aria-expanded', String(!open));
});

// Close the dropdown on outside click
document.addEventListener('click', function (e) {
  var dropdown = document.getElementById('profileDropdown');
  var btn      = document.getElementById('profileBtn');
  if (!dropdown.hidden &&
      !dropdown.contains(e.target) &&
      e.target !== btn &&
      !btn.contains(e.target)) {
    dropdown.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }
});

// Log out
document.getElementById('logoutBtn').addEventListener('click', async function () {
  await supabaseClient.auth.signOut();
  // onAuthStateChange fires → handleAuthChange(null) clears everything
});

// =============================================================
// -- Auth popup --
// =============================================================

// Which page the user was trying to reach when the popup opened.
// null means they clicked "Log in" from a public page (no redirect needed).
var authDestinationPage = null;

// Current popup mode: 'login' or 'signup'
var authMode = 'login';

// Open the auth popup. destinationPage is the protected page they asked
// for, or null if they just clicked "Log in" from a public page.
function openAuthModal(destinationPage) {
  authDestinationPage = destinationPage;

  // Reset to login mode and clear fields / messages each time
  setAuthMode('login');
  document.getElementById('authEmail').value    = '';
  document.getElementById('authPassword').value = '';
  hideAuthMsg();

  // Show the popup, lock page scroll, focus the email field
  document.getElementById('authModal').removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('authEmail').focus();
}

// Close the popup and restore scroll.
// If the user cancelled (no login), navigate back to the last public page.
function closeAuthModal(cancelled) {
  document.getElementById('authModal').setAttribute('hidden', '');
  document.body.style.overflow = '';

  if (cancelled) {
    // Send them back to wherever they were before trying a protected page
    navigateTo(lastPublicPage);
  }
}

// Switch the popup between 'login' and 'signup' modes.
function setAuthMode(mode) {
  authMode = mode;

  var loginToggle  = document.getElementById('authModeLogin');
  var signupToggle = document.getElementById('authModeSignup');
  var submitBtn    = document.getElementById('authSubmitBtn');

  loginToggle.classList.toggle('active', mode === 'login');
  signupToggle.classList.toggle('active', mode === 'signup');

  submitBtn.textContent = (mode === 'login') ? 'Log in' : 'Sign up';

  // Update autocomplete hint on the password field
  document.getElementById('authPassword').autocomplete =
    (mode === 'login') ? 'current-password' : 'new-password';

  hideAuthMsg();
}

// Mode toggle buttons
document.getElementById('authModeLogin').addEventListener('click', function () {
  setAuthMode('login');
});
document.getElementById('authModeSignup').addEventListener('click', function () {
  setAuthMode('signup');
});

// Show/hide password toggle
document.getElementById('authPwToggle').addEventListener('click', function () {
  var input = document.getElementById('authPassword');
  var showing = input.type === 'text';
  input.type       = showing ? 'password' : 'text';
  this.textContent = showing ? 'Show' : 'Hide';
  this.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
});

// X button closes the popup (cancelled = true → return to last public page)
document.getElementById('authModalClose').addEventListener('click', function () {
  closeAuthModal(true);
});

// Click on the dark backdrop (but not inside the white box) also closes it
document.getElementById('authModal').addEventListener('click', function (e) {
  if (e.target === this) { closeAuthModal(true); }
});

// Esc key closes the popup
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    var modal = document.getElementById('authModal');
    if (!modal.hidden) { closeAuthModal(true); }
  }
});

// Show a message inside the popup (error or info)
function showAuthMsg(msg, isError) {
  var el = document.getElementById('authMsg');
  el.textContent   = msg;
  el.style.display = 'block';
  el.style.color   = isError ? '#c53030' : '#2b6cb0';
}

function hideAuthMsg() {
  var el = document.getElementById('authMsg');
  el.textContent   = '';
  el.style.display = 'none';
}

// Map raw Supabase error strings to something user-friendly
function friendlyAuthError(message) {
  if (!message) { return 'Something went wrong. Please try again.'; }
  var m = message.toLowerCase();
  if (m.includes('invalid login credentials') || m.includes('invalid credentials')) {
    return 'Incorrect email or password.';
  }
  if (m.includes('email not confirmed')) {
    return 'Please confirm your email address before logging in.';
  }
  if (m.includes('user already registered') || m.includes('already been registered')) {
    return 'An account with that email already exists.';
  }
  if (m.includes('password should be at least') || m.includes('weak password')) {
    return 'Password must be at least 6 characters.';
  }
  if (m.includes('unable to validate email address')) {
    return 'Please enter a valid email address.';
  }
  return message;
}

// Main submit handler — runs signIn or signUp depending on current mode
document.getElementById('authSubmitBtn').addEventListener('click', async function () {
  var email    = document.getElementById('authEmail').value.trim();
  var password = document.getElementById('authPassword').value;

  if (!email || !password) {
    showAuthMsg('Please enter your email and password.', true);
    return;
  }

  hideAuthMsg();

  // Loading state
  this.disabled    = true;
  this.textContent = 'Please wait…';

  var result;

  if (authMode === 'login') {
    result = await supabaseClient.auth.signInWithPassword({ email: email, password: password });
  } else {
    result = await supabaseClient.auth.signUp({ email: email, password: password });
  }

  // Restore button text to match current mode (in case of error)
  this.disabled    = false;
  this.textContent = (authMode === 'login') ? 'Log in' : 'Sign up';

  if (result.error) {
    showAuthMsg(friendlyAuthError(result.error.message), true);
    return;
  }

  // Sign-up with email confirmation pending — no session yet
  if (authMode === 'signup' && !result.data.session) {
    showAuthMsg('Check your email to confirm your account.', false);
    return;
  }

  // Success — onAuthStateChange fires → handleAuthChange() takes over
  // (closes the popup and navigates to the destination)
});

// =============================================================
// -- Auth state handling --
// =============================================================

// Called whenever the session changes (login, logout, page reload).
// This is the single place that reacts to auth state.
function handleAuthChange(user) {
  currentUser = user;
  updateTopBar(user);

  if (user) {
    // User just logged in (or already had a session on page load)
    closeAuthModal(false); // close without redirecting to lastPublicPage

    // Navigate to the page they were trying to reach, or the default
    var dest = authDestinationPage || (location.hash.replace('#', '') || 'log');
    authDestinationPage = null; // clear so it isn't reused
    navigateTo(dest);

    // Load their workout data
    loadAndRender();
  } else {
    // User logged out or has no session
    // Clear workout data from all list containers
    document.getElementById('entryList').innerHTML      = '';
    document.getElementById('entryListToday').innerHTML = '';
    document.getElementById('todayInLog').innerHTML     = '';

    // Navigate to exercises (public) if currently on a protected page
    var current = location.hash.replace('#', '');
    if (PROTECTED_PAGES.indexOf(current) !== -1) {
      navigateTo('exercises');
    }
  }
}

// Supabase listener — fires on every auth event and once on page load
supabaseClient.auth.onAuthStateChange(function (event, session) {
  handleAuthChange(session ? session.user : null);
});

// =============================================================
// -- Init --
// =============================================================

(async function () {
  // Apply saved unit preference before anything renders
  document.getElementById('unit').value = loadUnit();
  renderSetRows(1, []);

  // Check for an existing session
  var result = await supabaseClient.auth.getSession();
  var user   = result.data.session ? result.data.session.user : null;

  currentUser = user;
  updateTopBar(user);

  // Decide the starting page
  var hash = location.hash.replace('#', '');

  if (!hash) {
    // No hash: always open Exercises
    navigateTo('exercises');
  } else {
    // Hash present — navigateTo handles the protected-page check
    navigateTo(hash);
  }

  // If logged in, load data
  if (user) { loadAndRender(); }
})();

// =============================================================
// -- Workout app --
// =============================================================

// -- Constants --
const UNIT_KEY = 'workoutUnit';

// -- State --
// null = Add mode; a uuid string = Edit mode
let editingId = null;

// In-memory cache of entries — updated after every successful Supabase call
// so startEdit() can look up an entry without an extra network round-trip.
let cachedEntries = [];

// -- Unit preference (stays in localStorage) --

function saveUnit(unit) {
  localStorage.setItem(UNIT_KEY, unit);
}

function loadUnit() {
  return localStorage.getItem(UNIT_KEY) || 'kg';
}

// -- Supabase storage layer --

// Fetch all entries for the logged-in user, ordered newest first.
// Returns an array of entry objects, or null if the request failed.
async function fetchEntries() {
  var result = await supabaseClient
    .from('workout_entries')
    .select('id, entry_date, category, exercise, unit, sets')
    .order('entry_date', { ascending: false })
    .order('created_at', { ascending: false });

  if (result.error) {
    showError('Could not load workouts: ' + result.error.message);
    return null;
  }

  // Map entry_date -> date so the rest of the app doesn't need to change
  return result.data.map(function (row) {
    return {
      id:       row.id,
      date:     row.entry_date,
      category: row.category,
      exercise: row.exercise,
      unit:     row.unit,
      sets:     row.sets
    };
  });
}

// Insert a new entry. Returns the saved row or null on failure.
async function insertEntry(entry) {
  var result = await supabaseClient
    .from('workout_entries')
    .insert({
      entry_date: entry.date,
      category:   entry.category,
      exercise:   entry.exercise,
      unit:       entry.unit,
      sets:       entry.sets
    })
    .select('id, entry_date, category, exercise, unit, sets')
    .single();

  if (result.error) {
    showError('Could not save workout: ' + result.error.message);
    return null;
  }

  var row = result.data;
  return {
    id:       row.id,
    date:     row.entry_date,
    category: row.category,
    exercise: row.exercise,
    unit:     row.unit,
    sets:     row.sets
  };
}

// Update an existing entry by id. Returns true on success, false on failure.
async function updateEntry(id, fields) {
  var result = await supabaseClient
    .from('workout_entries')
    .update({
      category: fields.category,
      exercise: fields.exercise,
      unit:     fields.unit,
      sets:     fields.sets
    })
    .eq('id', id);

  if (result.error) {
    showError('Could not update workout: ' + result.error.message);
    return false;
  }
  return true;
}

// Delete an entry by id. Returns true on success, false on failure.
async function deleteEntryById(id) {
  var result = await supabaseClient
    .from('workout_entries')
    .delete()
    .eq('id', id);

  if (result.error) {
    showError('Could not delete workout: ' + result.error.message);
    return false;
  }
  return true;
}

// -- Helpers --

// Returns today as YYYY-MM-DD in local time
function todayISO() {
  const d  = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + mm + '-' + dd;
}

// Snapshots current reps/weight values from the rendered set rows
// so they can be restored when the row count changes
function collectSetValues() {
  const rows = document.querySelectorAll('.set-row');
  return Array.from(rows).map(function (row) {
    return {
      reps:   row.querySelector('.input-reps').value,
      weight: row.querySelector('.input-weight').value
    };
  });
}

// -- Set rows --

// Rebuilds the per-set input rows.
// preserved = array of { reps, weight } from the previous render (keeps typed values).
function renderSetRows(count, preserved) {
  preserved = preserved || [];
  const container = document.getElementById('setsContainer');
  container.innerHTML = '';

  for (var i = 0; i < count; i++) {
    var row = document.createElement('div');
    row.className = 'set-row';

    var lbl       = document.createElement('span');
    lbl.className   = 'set-label';
    lbl.textContent = 'Set ' + (i + 1);

    var repsInput       = document.createElement('input');
    repsInput.type        = 'number';
    repsInput.className   = 'input-reps';
    repsInput.placeholder = 'Reps';
    repsInput.min         = '1';
    repsInput.value       = (preserved[i] && preserved[i].reps) ? preserved[i].reps : '';

    var weightInput       = document.createElement('input');
    weightInput.type        = 'number';
    weightInput.className   = 'input-weight';
    weightInput.placeholder = 'Weight';
    weightInput.min         = '0';
    weightInput.step        = '0.5';
    weightInput.value       = (preserved[i] && preserved[i].weight) ? preserved[i].weight : '';

    row.appendChild(lbl);
    row.appendChild(repsInput);
    row.appendChild(weightInput);
    container.appendChild(row);
  }
}

// -- Rendering --

// Fetches entries from Supabase and populates all three list containers:
//   #entryList      — History page (all entries)
//   #entryListToday — Today page  (today only)
//   #todayInLog     — Log page sidebar (today only, no edit/delete)
// Called after login and after every successful write.
async function loadAndRender() {
  var entries = await fetchEntries();
  if (entries === null) { return; }
  cachedEntries = entries;

  renderList(entries, 'entryList', true);

  var todayEntries = entries.filter(function (e) { return e.date === todayISO(); });
  renderList(todayEntries, 'entryListToday', true);
  renderList(todayEntries, 'todayInLog', false);
}

// Groups entries by date and renders them into containerId.
// showActions controls whether Edit / Delete buttons appear on each card.
function renderList(entries, containerId, showActions) {
  var container = document.getElementById(containerId);
  if (!container) { return; }
  container.innerHTML = '';

  if (!entries || entries.length === 0) {
    container.innerHTML = '<p class="empty-msg">No workouts yet</p>';
    return;
  }

  var groups = {};
  entries.forEach(function (entry) {
    if (!groups[entry.date]) { groups[entry.date] = []; }
    groups[entry.date].push(entry);
  });

  // Dates arrive newest-first from the query; Object.keys preserves insertion order
  Object.keys(groups).forEach(function (date) {
    var group = document.createElement('div');
    group.className = 'date-group';

    var heading       = document.createElement('div');
    heading.className   = 'date-heading';
    heading.textContent = (date === todayISO()) ? 'Today' : date;
    group.appendChild(heading);

    groups[date].forEach(function (entry) {
      group.appendChild(renderEntryCard(entry, showActions));
    });

    container.appendChild(group);
  });
}

// Builds one entry card DOM node.
function renderEntryCard(entry, showActions) {
  var card = document.createElement('div');
  card.className = 'entry-card';

  var header = document.createElement('div');
  header.className = 'entry-header';

  var info = document.createElement('div');

  var title       = document.createElement('div');
  title.className   = 'entry-title';
  title.textContent = entry.exercise;

  var cat       = document.createElement('div');
  cat.className   = 'entry-category';
  cat.textContent = entry.category;

  info.appendChild(title);
  info.appendChild(cat);
  header.appendChild(info);

  if (showActions) {
    var actions = document.createElement('div');
    actions.className = 'entry-actions';

    var editBtn       = document.createElement('button');
    editBtn.type        = 'button';
    editBtn.className   = 'btn-edit';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', function () { startEdit(entry.id); });

    var deleteBtn       = document.createElement('button');
    deleteBtn.type        = 'button';
    deleteBtn.className   = 'btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () { deleteEntry(entry.id); });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    header.appendChild(actions);
  }

  card.appendChild(header);

  var setsDiv     = document.createElement('div');
  setsDiv.className = 'entry-sets';
  entry.sets.forEach(function (s, i) {
    var line = document.createElement('div');
    line.textContent = (i + 1) + ': ' + s.reps + ' x ' + s.weight + ' ' + entry.unit;
    setsDiv.appendChild(line);
  });

  card.appendChild(setsDiv);
  return card;
}

// -- Edit / Delete --

function startEdit(id) {
  var entry = cachedEntries.find(function (e) { return e.id === id; });
  if (!entry) { return; }

  editingId = id;

  document.getElementById('category').value     = entry.category;
  document.getElementById('exerciseName').value = entry.exercise;
  document.getElementById('unit').value         = entry.unit;
  document.getElementById('numSets').value      = entry.sets.length;

  renderSetRows(entry.sets.length, entry.sets);

  document.getElementById('submitBtn').textContent   = 'Update';
  document.getElementById('cancelBtn').style.display = 'block';

  navigateTo('log');
  document.getElementById('workoutForm').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  editingId = null;
  document.getElementById('workoutForm').reset();
  document.getElementById('unit').value    = loadUnit();
  document.getElementById('numSets').value = 1;
  renderSetRows(1, []);
  document.getElementById('submitBtn').textContent   = 'Save';
  document.getElementById('cancelBtn').style.display = 'none';
  hideError();
}

async function deleteEntry(id) {
  var ok = await deleteEntryById(id);
  if (!ok) { return; }
  if (editingId === id) { cancelEdit(); }
  await loadAndRender();
}

// -- Validation --

function showError(msg) {
  var el = document.getElementById('errorMsg');
  el.textContent   = msg;
  el.style.display = 'block';
}

function hideError() {
  var el = document.getElementById('errorMsg');
  el.textContent   = '';
  el.style.display = 'none';
}

// Returns an array of { reps, weight } or null if validation fails.
function validateForm() {
  var category = document.getElementById('category').value;
  var exercise = document.getElementById('exerciseName').value.trim();
  var numSets  = parseInt(document.getElementById('numSets').value, 10);

  if (!category) { showError('Please select a category.'); return null; }
  if (!exercise) { showError('Please enter an exercise name.'); return null; }
  if (!numSets || numSets < 1) { showError('Please enter at least 1 set.'); return null; }

  var rows = document.querySelectorAll('.set-row');
  var sets = [];

  for (var i = 0; i < rows.length; i++) {
    var reps   = rows[i].querySelector('.input-reps').value;
    var weight = rows[i].querySelector('.input-weight').value;

    if (!reps || !weight) {
      showError('Set ' + (i + 1) + ': reps and weight are required.');
      return null;
    }

    sets.push({ reps: Number(reps), weight: Number(weight) });
  }

  return sets;
}

// -- Form submission --

document.getElementById('workoutForm').addEventListener('submit', async function (event) {
  event.preventDefault();
  hideError();

  var sets = validateForm();
  if (!sets) { return; }

  var unit = document.getElementById('unit').value;
  saveUnit(unit);

  var btn         = document.getElementById('submitBtn');
  btn.disabled    = true;
  btn.textContent = 'Saving…';

  if (editingId !== null) {
    var ok = await updateEntry(editingId, {
      category: document.getElementById('category').value,
      exercise: document.getElementById('exerciseName').value.trim(),
      unit:     unit,
      sets:     sets
    });

    btn.disabled    = false;
    btn.textContent = 'Update';

    if (!ok) { return; }
    cancelEdit();
  } else {
    var saved = await insertEntry({
      date:     todayISO(),
      category: document.getElementById('category').value,
      exercise: document.getElementById('exerciseName').value.trim(),
      unit:     unit,
      sets:     sets
    });

    btn.disabled    = false;
    btn.textContent = 'Save';

    if (!saved) { return; }

    document.getElementById('workoutForm').reset();
    document.getElementById('unit').value    = unit;
    document.getElementById('numSets').value = 1;
    renderSetRows(1, []);
  }

  await loadAndRender();
});

// Cancel button
document.getElementById('cancelBtn').addEventListener('click', cancelEdit);

// Regenerate set rows when the sets count changes
document.getElementById('numSets').addEventListener('input', function () {
  var count = parseInt(this.value, 10);
  if (!count || count < 1) { return; }
  var preserved = collectSetValues();
  renderSetRows(count, preserved);
});

// Remember unit choice immediately when changed
document.getElementById('unit').addEventListener('change', function () {
  saveUnit(this.value);
});
