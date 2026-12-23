// =============================================================
// -- Supabase setup --
// =============================================================

const SUPABASE_URL = 'https://ntxqwojhsaxubquhdfzi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_hc960vuEjjelT7Dpef4YIw_UeCeP1QM';

// supabase-js v2 UMD build exposes the factory on window.supabase.
// We name our client supabaseClient to avoid colliding with that global.
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// -- Auth helpers --

// Show the login screen, hide the app
function showLoginScreen() {
  document.getElementById('loginScreen').style.display = 'block';
  document.getElementById('appScreen').style.display   = 'none';
  // Clear the password field each time (email can stay for convenience)
  document.getElementById('authPassword').value = '';
  hideAuthMsg();
  // Clear the entry list so stale data isn't visible after logout
  document.getElementById('entryList').innerHTML    = '';
  document.getElementById('entryListToday').innerHTML = '';
  document.getElementById('todayInLog').innerHTML   = '';
}

// Hide the login screen, show the app, display the user's email, load entries
function showAppScreen(user) {
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('appScreen').style.display   = 'block';
  document.getElementById('userEmail').textContent     = user.email;
  // Navigate to the hash in the URL, or default to #log
  navigateTo(location.hash.replace('#', '') || 'log');
  // Load entries from Supabase now that we have a session
  loadAndRender();
}

// Show a message (error or info) in the auth form
function showAuthMsg(msg, isError) {
  var el = document.getElementById('authMsg');
  el.textContent   = msg;
  el.style.display = 'block';
  // Reuse .error-msg colour for errors; softer colour for info
  el.style.color   = isError ? '#c53030' : '#2b6cb0';
}

function hideAuthMsg() {
  var el = document.getElementById('authMsg');
  el.textContent   = '';
  el.style.display = 'none';
}

// Map raw Supabase error messages to something friendlier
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
  // Fall back to the raw message if we don't recognise it
  return message;
}

// -- Auth event handlers --

document.getElementById('loginBtn').addEventListener('click', async function () {
  var email    = document.getElementById('authEmail').value.trim();
  var password = document.getElementById('authPassword').value;

  if (!email || !password) {
    showAuthMsg('Please enter your email and password.', true);
    return;
  }

  hideAuthMsg();
  this.disabled    = true;
  this.textContent = 'Logging in…';

  var result = await supabaseClient.auth.signInWithPassword({ email: email, password: password });

  this.disabled    = false;
  this.textContent = 'Log in';

  if (result.error) {
    showAuthMsg(friendlyAuthError(result.error.message), true);
  }
  // On success, onAuthStateChange fires and calls showAppScreen()
});

document.getElementById('signupBtn').addEventListener('click', async function () {
  var email    = document.getElementById('authEmail').value.trim();
  var password = document.getElementById('authPassword').value;

  if (!email || !password) {
    showAuthMsg('Please enter your email and password.', true);
    return;
  }

  hideAuthMsg();
  this.disabled    = true;
  this.textContent = 'Signing up…';

  var result = await supabaseClient.auth.signUp({ email: email, password: password });

  this.disabled    = false;
  this.textContent = 'Sign up';

  if (result.error) {
    showAuthMsg(friendlyAuthError(result.error.message), true);
    return;
  }

  // Supabase may require email confirmation before the session is active.
  // If there is no session yet, tell the user to check their inbox.
  if (!result.data.session) {
    showAuthMsg('Account created! Check your email to confirm your address.', false);
  }
  // If email confirmation is disabled, onAuthStateChange fires immediately.
});

document.getElementById('logoutBtn').addEventListener('click', async function () {
  await supabaseClient.auth.signOut();
  // onAuthStateChange fires and calls showLoginScreen()
});

// -- Auth state listener --
// This is the single place that switches screens.
// It fires once on page load with the existing session (or null),
// and again whenever the user signs in or out.
supabaseClient.auth.onAuthStateChange(function (event, session) {
  if (session && session.user) {
    showAppScreen(session.user);
  } else {
    showLoginScreen();
  }
});

// -- Init: check for an existing session on page load --
// onAuthStateChange already fires on load, but getSession() ensures
// we apply the right screen even before that callback runs.
(async function () {
  var result = await supabaseClient.auth.getSession();
  if (result.data.session && result.data.session.user) {
    showAppScreen(result.data.session.user);
  } else {
    showLoginScreen();
  }
})();

// =============================================================
// -- Navigation --
// =============================================================

// Valid page keys and the matching section IDs in the HTML
var PAGE_IDS = ['log', 'today', 'history', 'home', 'progress', 'exercises', 'settings', 'help'];

// Show the requested page, hide all others, update sidebar highlight and URL hash.
function navigateTo(page) {
  // Fall back to 'log' for unknown or empty hashes
  if (PAGE_IDS.indexOf(page) === -1) { page = 'log'; }

  // Show/hide each page section
  PAGE_IDS.forEach(function (id) {
    var section = document.getElementById('page-' + id);
    if (section) {
      if (id === page) {
        section.removeAttribute('hidden');
      } else {
        section.setAttribute('hidden', '');
      }
    }
  });

  // Highlight the matching sidebar link (only sidebar links get .active)
  document.querySelectorAll('.sidebar-link').forEach(function (link) {
    if (link.dataset.page === page) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Keep the URL hash in sync without pushing a new history entry
  if (location.hash !== '#' + page) {
    history.replaceState(null, '', '#' + page);
  }
}

// Handle the browser back/forward buttons and direct URL hash changes
window.addEventListener('hashchange', function () {
  navigateTo(location.hash.replace('#', ''));
});

// Profile dropdown toggle
document.getElementById('profileBtn').addEventListener('click', function () {
  var dropdown = document.getElementById('profileDropdown');
  var open     = !dropdown.hidden;
  dropdown.hidden = open;
  this.setAttribute('aria-expanded', String(!open));
});

// Close the dropdown when clicking anywhere outside it
document.addEventListener('click', function (e) {
  var dropdown = document.getElementById('profileDropdown');
  var btn      = document.getElementById('profileBtn');
  if (!dropdown.hidden && !dropdown.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
    dropdown.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }
});

// =============================================================
// -- Workout app --
// =============================================================

// -- Constants --
const UNIT_KEY = 'workoutUnit';

// -- State --
// null = Add mode; a uuid string = Edit mode
let editingId = null;

// In-memory cache of the entries currently shown in the list.
// Updated after every successful Supabase read/write so that
// startEdit() can look up an entry without an extra network call.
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
// Returns an array of entry objects mapped to the app's field names,
// or null if the request failed.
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

// Insert a new entry. Returns the saved row (with its database-generated id),
// or null if the request failed.
async function insertEntry(entry) {
  var result = await supabaseClient
    .from('workout_entries')
    .insert({
      // id and user_id are set by the database — don't send them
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

  // Return with date mapped back for the app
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

    // "Set N" label
    var lbl       = document.createElement('span');
    lbl.className   = 'set-label';
    lbl.textContent = 'Set ' + (i + 1);

    // Reps input
    var repsInput       = document.createElement('input');
    repsInput.type        = 'number';
    repsInput.className   = 'input-reps';
    repsInput.placeholder = 'Reps';
    repsInput.min         = '1';
    // Restore previously typed value if the row existed before
    repsInput.value       = (preserved[i] && preserved[i].reps) ? preserved[i].reps : '';

    // Weight input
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
//   #todayInLog     — Log page sidebar (today only, no edit/delete actions)
// Called after login and after every successful write.
async function loadAndRender() {
  var entries = await fetchEntries();
  if (entries === null) { return; } // fetchEntries already showed the error
  cachedEntries = entries;

  // History: all entries
  renderList(entries, 'entryList', true);

  // Today page and log sidebar: only today's entries
  var todayEntries = entries.filter(function (e) { return e.date === todayISO(); });
  renderList(todayEntries, 'entryListToday', true);
  renderList(todayEntries, 'todayInLog', false);  // no edit/delete in the sidebar panel
}

// Groups entries by date and renders them into the given container.
// containerId — id of the <div> to render into
// showActions  — whether to include Edit / Delete buttons on each card
function renderList(entries, containerId, showActions) {
  var container = document.getElementById(containerId);
  if (!container) { return; }
  container.innerHTML = '';

  if (!entries || entries.length === 0) {
    container.innerHTML = '<p class="empty-msg">No workouts yet</p>';
    return;
  }

  // Build a map of date -> entries[]
  var groups = {};
  entries.forEach(function (entry) {
    if (!groups[entry.date]) { groups[entry.date] = []; }
    groups[entry.date].push(entry);
  });

  // Dates are already sorted newest-first by the query; preserve that order
  var dates = Object.keys(groups);

  dates.forEach(function (date) {
    var group = document.createElement('div');
    group.className = 'date-group';

    // Label today's group "Today", everything else shows the date string
    var heading       = document.createElement('div');
    heading.className   = 'date-heading';
    heading.textContent = (date === todayISO()) ? 'Today' : date;
    group.appendChild(heading);

    // Entries within a date arrive newest-first from the query already
    groups[date].forEach(function (entry) {
      group.appendChild(renderEntryCard(entry, showActions));
    });

    container.appendChild(group);
  });
}

// Builds one entry card DOM node.
// showActions — if true, include Edit and Delete buttons
function renderEntryCard(entry, showActions) {
  var card = document.createElement('div');
  card.className = 'entry-card';

  // Header row: title + optional action buttons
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

  // Set lines: "1: 10 x 60 kg"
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
  // Look up the entry in the in-memory cache — no network call needed
  var entry = cachedEntries.find(function (e) { return e.id === id; });
  if (!entry) { return; }

  editingId = id;

  // Fill the form fields
  document.getElementById('category').value     = entry.category;
  document.getElementById('exerciseName').value = entry.exercise;
  document.getElementById('unit').value         = entry.unit;
  document.getElementById('numSets').value      = entry.sets.length;

  // Render set rows pre-filled with the entry's values
  renderSetRows(entry.sets.length, entry.sets);

  // Switch to Update mode
  document.getElementById('submitBtn').textContent   = 'Update';
  document.getElementById('cancelBtn').style.display = 'block';

  // Navigate to the Log page so the form is visible, then scroll to it
  navigateTo('log');
  document.getElementById('workoutForm').scrollIntoView({ behavior: 'smooth' });
}

function cancelEdit() {
  editingId = null;
  document.getElementById('workoutForm').reset();
  // Restore unit preference after form.reset() clears the select
  document.getElementById('unit').value    = loadUnit();
  document.getElementById('numSets').value = 1;
  renderSetRows(1, []);
  document.getElementById('submitBtn').textContent   = 'Save';
  document.getElementById('cancelBtn').style.display = 'none';
  hideError();
}

async function deleteEntry(id) {
  var ok = await deleteEntryById(id);
  if (!ok) { return; } // deleteEntryById already showed the error

  // If the deleted entry was open for editing, cancel that too
  if (editingId === id) { cancelEdit(); }

  // Re-fetch and re-render so the list stays in sync with the database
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

// Returns an array of { reps, weight } if valid, or null if validation fails.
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
  if (!sets) { return; } // validation failed

  var unit = document.getElementById('unit').value;
  // Remember the unit choice for next time
  saveUnit(unit);

  // Disable the button and show a saving state while the request runs
  var btn          = document.getElementById('submitBtn');
  btn.disabled     = true;
  btn.textContent  = 'Saving…';

  if (editingId !== null) {
    // Update existing entry in Supabase — keep id and date, overwrite everything else
    var ok = await updateEntry(editingId, {
      category: document.getElementById('category').value,
      exercise: document.getElementById('exerciseName').value.trim(),
      unit:     unit,
      sets:     sets
    });

    btn.disabled    = false;
    btn.textContent = 'Update';

    if (!ok) { return; } // updateEntry already showed the error; leave the form open

    cancelEdit(); // resets button text to 'Save' as well
  } else {
    // Insert new entry into Supabase
    var saved = await insertEntry({
      date:     todayISO(),
      category: document.getElementById('category').value,
      exercise: document.getElementById('exerciseName').value.trim(),
      unit:     unit,
      sets:     sets
    });

    btn.disabled    = false;
    btn.textContent = 'Save';

    if (!saved) { return; } // insertEntry already showed the error; leave the form open

    // Reset form but keep the unit preference
    document.getElementById('workoutForm').reset();
    document.getElementById('unit').value    = unit;
    document.getElementById('numSets').value = 1;
    renderSetRows(1, []);
  }

  // Re-fetch so the list reflects the actual database state
  await loadAndRender();
});

// Cancel button returns to Add mode without saving
document.getElementById('cancelBtn').addEventListener('click', cancelEdit);

// Regenerate set rows when the number-of-sets input changes.
// Collect current values first so they are not lost.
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

// -- Init --

// Apply saved unit preference
document.getElementById('unit').value = loadUnit();

// Render the initial single set row
renderSetRows(1, []);

// Entry list is populated by showAppScreen() once auth is confirmed.
// If there is no session, showLoginScreen() ensures all lists are empty.
