// -- Constants --
const STORAGE_KEY = 'workoutEntries';
const UNIT_KEY    = 'workoutUnit';

// -- State --
// null = Add mode; a numeric id = Edit mode
let editingId = null;

// -- Storage layer --
// Swap these two functions if you move to a server or different store later.

function loadEntries() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

// Persist the user's chosen unit so it pre-selects on next visit
function saveUnit(unit) {
  localStorage.setItem(UNIT_KEY, unit);
}

function loadUnit() {
  return localStorage.getItem(UNIT_KEY) || 'kg';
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

// Groups entries by date and renders them newest-date first.
function renderList() {
  var container = document.getElementById('entryList');
  var entries   = loadEntries();

  container.innerHTML = '';

  if (entries.length === 0) {
    container.innerHTML = '<p class="empty-msg">No workouts yet</p>';
    return;
  }

  // Build a map of date -> entries[]
  var groups = {};
  entries.forEach(function (entry) {
    if (!groups[entry.date]) { groups[entry.date] = []; }
    groups[entry.date].push(entry);
  });

  // Sort dates newest first
  var dates = Object.keys(groups).sort().reverse();

  dates.forEach(function (date) {
    var group = document.createElement('div');
    group.className = 'date-group';

    // Label today's group "Today", everything else shows the date string
    var heading       = document.createElement('div');
    heading.className   = 'date-heading';
    heading.textContent = (date === todayISO()) ? 'Today' : date;
    group.appendChild(heading);

    // Entries for this date, newest id first
    groups[date].slice().reverse().forEach(function (entry) {
      group.appendChild(renderEntryCard(entry));
    });

    container.appendChild(group);
  });
}

// Builds one entry card DOM node.
function renderEntryCard(entry) {
  var card = document.createElement('div');
  card.className = 'entry-card';

  // Header row: title + action buttons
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

  header.appendChild(info);
  header.appendChild(actions);

  // Set lines: "1: 10 x 60 kg"
  var setsDiv     = document.createElement('div');
  setsDiv.className = 'entry-sets';
  entry.sets.forEach(function (s, i) {
    var line = document.createElement('div');
    line.textContent = (i + 1) + ': ' + s.reps + ' x ' + s.weight + ' ' + entry.unit;
    setsDiv.appendChild(line);
  });

  card.appendChild(header);
  card.appendChild(setsDiv);
  return card;
}

// -- Edit / Delete --

function startEdit(id) {
  var entry = loadEntries().find(function (e) { return e.id === id; });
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

  // Scroll the form into view on mobile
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

function deleteEntry(id) {
  var entries = loadEntries().filter(function (e) { return e.id !== id; });
  saveEntries(entries);
  renderList();
  // If the deleted entry was open for editing, cancel that too
  if (editingId === id) { cancelEdit(); }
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

document.getElementById('workoutForm').addEventListener('submit', function (event) {
  event.preventDefault();
  hideError();

  var sets = validateForm();
  if (!sets) { return; } // validation failed

  var unit = document.getElementById('unit').value;
  // Remember the unit choice for next time
  saveUnit(unit);

  var entries = loadEntries();

  if (editingId !== null) {
    // Update existing entry — keep id and date, overwrite everything else
    var index = entries.findIndex(function (e) { return e.id === editingId; });
    if (index !== -1) {
      entries[index].category = document.getElementById('category').value;
      entries[index].exercise = document.getElementById('exerciseName').value.trim();
      entries[index].unit     = unit;
      entries[index].sets     = sets;
    }
    saveEntries(entries);
    cancelEdit();
  } else {
    // Add new entry
    var entry = {
      id:       Date.now(),
      date:     todayISO(),
      category: document.getElementById('category').value,
      exercise: document.getElementById('exerciseName').value.trim(),
      unit:     unit,
      sets:     sets
    };
    entries.push(entry);
    saveEntries(entries);

    // Reset form but keep the unit preference
    document.getElementById('workoutForm').reset();
    document.getElementById('unit').value    = unit;
    document.getElementById('numSets').value = 1;
    renderSetRows(1, []);
  }

  renderList();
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

// Render the saved entries list
renderList();
