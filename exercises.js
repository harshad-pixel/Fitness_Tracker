// exercises.js
// All Exercises page logic.
// Depends on: exercises-data.js (global EXERCISES array), loaded first.
// Touches only elements inside #page-exercises and #ex-modal.
// Does not modify any workout-logging, auth or Supabase code.

// =============================================================
// -- Sub-tab switching (Exercise Library / Planners / …) --
// =============================================================

// Show the panel whose data-tab matches `tabKey`, hide the others.
// Also update the active class on the sub-tab buttons.
function exShowTab(tabKey) {
  // Update tab button states
  document.querySelectorAll('.ex-tab').forEach(function (btn) {
    var active = btn.dataset.tab === tabKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  // Show the matching panel, hide the rest
  var panels = ['library', 'planners', 'muscles', 'warmup'];
  panels.forEach(function (key) {
    var panel = document.getElementById('ex-panel-' + key);
    if (panel) { panel.hidden = (key !== tabKey); }
  });

  // Ensure the selected tab's content is rendered
  if (tabKey === 'muscles' && typeof mgRenderGrid === 'function') {
    mgRenderGrid();
  } else if (tabKey === 'warmup' && typeof wuRenderGrid === 'function') {
    wuRenderGrid();
  }
}

// Wire sub-tab click events
document.querySelectorAll('.ex-tab').forEach(function (btn) {
  btn.addEventListener('click', function () {
    exShowTab(this.dataset.tab);
  });
});

// =============================================================
// -- Type filter tabs (Chest / Back / Legs / …) --
// =============================================================

// Currently selected exercise type (matches EXERCISES[n].type)
var exCurrentType = 'Chest';

// Switch to a different type, re-render the grid.
function exSelectType(type) {
  exCurrentType = type;

  // Update pill tab states
  document.querySelectorAll('.ex-type-tab').forEach(function (btn) {
    var active = btn.dataset.type === type;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  exRenderGrid(type);
}

// Wire type-tab click events
document.querySelectorAll('.ex-type-tab').forEach(function (btn) {
  btn.addEventListener('click', function () {
    exSelectType(this.dataset.type);
  });
});

// =============================================================
// -- Exercise card grid --
// =============================================================

// Render exercise cards for the given type into #ex-grid.
function exRenderGrid(type) {
  var grid = document.getElementById('ex-grid');
  grid.innerHTML = '';

  // Filter the global EXERCISES array by type
  var filtered = EXERCISES.filter(function (ex) { return ex.type === type; });

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="empty-msg">No exercises yet</p>';
    return;
  }

  filtered.forEach(function (ex) {
    grid.appendChild(exBuildCard(ex));
  });
}

// Build and return one exercise card <button> element.
function exBuildCard(ex) {
  var card = document.createElement('button');
  card.type      = 'button';
  card.className = 'ex-card';
  card.setAttribute('aria-label', ex.name);

  // Image (with lazy loading + error fallback) or grey placeholder
  if (ex.image) {
    var img = document.createElement('img');
    img.src     = ex.image;
    img.alt     = ex.name;
    img.className  = 'ex-card-img';
    img.loading    = 'lazy';
    // On error, replace the broken image with the grey placeholder div
    img.addEventListener('error', function () {
      var ph = document.createElement('div');
      ph.className = 'ex-card-img-placeholder';
      card.replaceChild(ph, img);
    });
    card.appendChild(img);
  } else {
    var placeholder = document.createElement('div');
    placeholder.className = 'ex-card-img-placeholder';
    card.appendChild(placeholder);
  }

  // Text body: name + muscle chips
  var body = document.createElement('div');
  body.className = 'ex-card-body';

  var name = document.createElement('div');
  name.className   = 'ex-card-name';
  name.textContent = ex.name;
  body.appendChild(name);

  // Primary muscle chips
  var chips = document.createElement('div');
  chips.className = 'ex-chips';
  ex.primaryMuscles.forEach(function (muscle) {
    var chip = document.createElement('span');
    chip.className   = 'ex-chip';
    chip.textContent = muscle;
    chips.appendChild(chip);
  });
  body.appendChild(chips);

  card.appendChild(body);

  // Open the detail modal on click
  card.addEventListener('click', function () { exOpenModal(ex); });

  return card;
}

// =============================================================
// -- Detail modal --
// =============================================================

// Open the modal and populate it with data from the given exercise object.
// Layout: landscape two-column — images on the left, all text on the right.
function exOpenModal(ex) {
  var body = document.getElementById('ex-modal-body');
  body.innerHTML = '';

  // -- Left column: images --
  var leftCol = document.createElement('div');
  leftCol.className = 'ex-modal-left';

  var imageList = (ex.images && ex.images.length) ? ex.images : [];

  if (imageList.length > 0) {
    imageList.forEach(function (src) {
      var img = document.createElement('img');
      img.src       = src;
      img.alt       = ex.name;
      img.className = 'ex-modal-image';
      img.loading   = 'lazy';
      // On error swap the broken img for a placeholder div
      img.addEventListener('error', function () {
        var ph = document.createElement('div');
        ph.className = 'ex-modal-img-placeholder';
        leftCol.replaceChild(ph, img);
      });
      leftCol.appendChild(img);
    });
  } else {
    var imgPh = document.createElement('div');
    imgPh.className = 'ex-modal-img-placeholder';
    leftCol.appendChild(imgPh);
  }

  // -- Right column: all text data --
  var rightCol = document.createElement('div');
  rightCol.className = 'ex-modal-right';

  // Name (also the aria-labelledby target)
  var nameEl = document.createElement('h2');
  nameEl.id          = 'ex-modal-name';
  nameEl.className   = 'ex-modal-name';
  nameEl.textContent = ex.name;
  rightCol.appendChild(nameEl);

  // Meta row: type · equipment · difficulty
  var meta = document.createElement('div');
  meta.className = 'ex-modal-meta';
  meta.innerHTML =
    'Type: <span>' + ex.type + '</span>' +
    '&nbsp;&nbsp;Equipment: <span>' + ex.equipment + '</span>' +
    '&nbsp;&nbsp;Difficulty: <span>' + ex.difficulty + '</span>';
  rightCol.appendChild(meta);

  // Primary muscles
  exModalSection(rightCol, 'Primary muscles', ex.primaryMuscles.join(', '), 'desc');

  // Secondary muscles (only if present)
  if (ex.secondaryMuscles && ex.secondaryMuscles.length) {
    exModalSection(rightCol, 'Secondary muscles', ex.secondaryMuscles.join(', '), 'desc');
  }

  // Description
  exModalSection(rightCol, 'Description', ex.description, 'desc');

  // Steps (numbered list)
  exModalSection(rightCol, 'How to do it', ex.steps, 'ol');

  // Tips (bullet list)
  if (ex.tips && ex.tips.length) {
    exModalSection(rightCol, 'Tips', ex.tips, 'ul');
  }

  // Common mistakes (bullet list)
  if (ex.mistakes && ex.mistakes.length) {
    exModalSection(rightCol, 'Common mistakes', ex.mistakes, 'ul');
  }

  body.appendChild(leftCol);
  body.appendChild(rightCol);

  // Show the modal and lock page scroll
  var modal = document.getElementById('ex-modal');
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  // Move focus to the close button for accessibility
  document.getElementById('ex-modal-close').focus();
}

// Helper: append a labelled section to the modal body.
// mode: 'desc' renders a <p>, 'ol' renders an ordered list, 'ul' renders a bullet list.
function exModalSection(parent, title, content, mode) {
  var heading = document.createElement('div');
  heading.className   = 'ex-modal-section-title';
  heading.textContent = title;
  parent.appendChild(heading);

  if (mode === 'desc') {
    var p = document.createElement('p');
    p.className   = 'ex-modal-desc';
    p.textContent = content;
    parent.appendChild(p);
  } else {
    var list = document.createElement(mode);  // 'ol' or 'ul'
    list.className = mode === 'ol' ? 'ex-modal-steps' : 'ex-modal-bullets';
    content.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });
    parent.appendChild(list);
  }
}

// Close the modal and restore page scroll.
function exCloseModal() {
  var modal = document.getElementById('ex-modal');
  modal.setAttribute('hidden', '');
  document.body.style.overflow = '';
}

// X button
document.getElementById('ex-modal-close').addEventListener('click', exCloseModal);

// Click on the dark backdrop (but not inside the white box) closes the modal
document.getElementById('ex-modal').addEventListener('click', function (e) {
  if (e.target === this) { exCloseModal(); }
});

// Esc key closes the modal
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    var modal = document.getElementById('ex-modal');
    if (!modal.hidden) { exCloseModal(); }
  }
});

// =============================================================
// -- Init: render the default view when the page first loads --
// =============================================================

// Show the Exercise Library sub-tab (it's already marked active in the HTML,
// but call the function so the panel visibility state is consistent).
exShowTab('library');

// Render Chest cards by default (matches the active type tab in the HTML).
exRenderGrid('Chest');

// Render the Weekly Planners grid (hidden until the tab is clicked).
plRenderGrid();

// =============================================================
// -- Weekly Planners --
// =============================================================

// Render all plan cards into #ex-plans-grid.
// Depends on the global PLANS array from plans-data.js.
function plRenderGrid() {
  var grid = document.getElementById('ex-plans-grid');
  if (!grid) { return; }
  grid.innerHTML = '';

  PLANS.forEach(function (plan) {
    grid.appendChild(plBuildCard(plan));
  });
}

// Build and return one plan card <button> element.
// Reuses .ex-card, .ex-card-body from the exercise card styles.
function plBuildCard(plan) {
  var card = document.createElement('button');
  card.type      = 'button';
  card.className = 'ex-card';
  card.setAttribute('aria-label', plan.name);

  // Gradient header (replaces the image area used by exercise cards)
  var header = document.createElement('div');
  header.className        = 'ex-plan-card-header';
  header.style.background = plan.color;

  var headerTitle = document.createElement('div');
  headerTitle.className   = 'ex-plan-card-header-title';
  headerTitle.textContent = plan.name;
  header.appendChild(headerTitle);
  card.appendChild(header);

  // Text body: summary + badges
  var body = document.createElement('div');
  body.className = 'ex-card-body';

  var summary = document.createElement('div');
  summary.className   = 'ex-plan-summary';
  summary.textContent = plan.summary;
  body.appendChild(summary);

  // Badges: days per week, level, goal
  var badges = document.createElement('div');
  badges.className = 'ex-plan-badges';

  [
    plan.daysPerWeek + ' days/week',
    plan.level,
    plan.goal
  ].forEach(function (label) {
    var badge = document.createElement('span');
    badge.className   = 'ex-plan-badge';
    badge.textContent = label;
    badges.appendChild(badge);
  });

  body.appendChild(badges);
  card.appendChild(body);

  // Open the shared modal on click
  card.addEventListener('click', function () { plOpenModal(plan); });

  return card;
}

// Open the shared exercise modal populated with plan data.
// Uses the same two-column layout: left = gradient banner, right = all details.
function plOpenModal(plan) {
  var body = document.getElementById('ex-modal-body');
  body.innerHTML = '';

  // -- Left column: gradient colour panel (no images for plans) --
  var leftCol = document.createElement('div');
  leftCol.className        = 'ex-modal-left';
  leftCol.style.background = plan.color;
  leftCol.style.justifyContent = 'center';
  leftCol.style.alignItems     = 'center';

  var leftTitle = document.createElement('div');
  leftTitle.style.cssText = 'color:#fff;font-size:1.1rem;font-weight:700;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,0.3);padding:1rem;line-height:1.4;';
  leftTitle.textContent   = plan.name;
  leftCol.appendChild(leftTitle);

  // -- Right column: all text data --
  var rightCol = document.createElement('div');
  rightCol.className = 'ex-modal-right';

  // Name
  var nameEl = document.createElement('h2');
  nameEl.id          = 'ex-modal-name';
  nameEl.className   = 'ex-modal-name';
  nameEl.textContent = plan.name;
  rightCol.appendChild(nameEl);

  // Meta: days, level, goal, best for
  var meta = document.createElement('div');
  meta.className = 'ex-modal-meta';
  meta.innerHTML =
    'Days/week: <span>' + plan.daysPerWeek + '</span>' +
    '&nbsp;&nbsp;Level: <span>' + plan.level + '</span>' +
    '&nbsp;&nbsp;Goal: <span>' + plan.goal + '</span>';
  rightCol.appendChild(meta);

  var bestFor = document.createElement('p');
  bestFor.className   = 'ex-modal-desc';
  bestFor.textContent = 'Best for: ' + plan.bestFor;
  rightCol.appendChild(bestFor);

  // Summary
  exModalSection(rightCol, 'Overview', plan.summary, 'desc');

  // Pros
  exModalSection(rightCol, 'Pros', plan.pros, 'ul');

  // Cons
  exModalSection(rightCol, 'Cons', plan.cons, 'ul');

  // Week table
  var tableHeading = document.createElement('div');
  tableHeading.className   = 'ex-modal-section-title';
  tableHeading.textContent = 'Weekly schedule';
  rightCol.appendChild(tableHeading);

  var table = document.createElement('table');
  table.className = 'ex-plan-table';

  // Header row
  var thead = document.createElement('thead');
  thead.innerHTML = '<tr><th>Day</th><th>Focus</th><th>Exercises</th></tr>';
  table.appendChild(thead);

  var tbody = document.createElement('tbody');
  plan.week.forEach(function (dayObj) {
    var tr = document.createElement('tr');
    var isRest = dayObj.focus === 'Rest';
    if (isRest) { tr.className = 'rest-row'; }

    // Day cell
    var tdDay = document.createElement('td');
    tdDay.textContent = dayObj.day;
    tr.appendChild(tdDay);

    // Focus cell
    var tdFocus = document.createElement('td');
    tdFocus.textContent = dayObj.focus;
    tr.appendChild(tdFocus);

    // Exercises cell
    var tdEx = document.createElement('td');
    if (isRest || dayObj.exercises.length === 0) {
      tdEx.textContent = 'Rest';
    } else {
      var ul = document.createElement('ul');
      ul.className = 'ex-plan-exercise-list';
      dayObj.exercises.forEach(function (ex) {
        var li = document.createElement('li');
        li.textContent = ex.name + ' — ' + ex.sets + ' x ' + ex.reps;
        ul.appendChild(li);
      });
      tdEx.appendChild(ul);
    }
    tr.appendChild(tdEx);

    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  rightCol.appendChild(table);

  // Disclaimer note
  var note = document.createElement('p');
  note.className   = 'ex-plan-note';
  note.textContent = 'General guidance only. Adjust to your level and recovery.';
  rightCol.appendChild(note);

  body.appendChild(leftCol);
  body.appendChild(rightCol);

  // Show the modal and lock page scroll
  var modal = document.getElementById('ex-modal');
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  document.getElementById('ex-modal-close').focus();
}

// =============================================================
// -- Muscle Guide --
// =============================================================

var MG_GROUP_ORDER = [
  'Chest and Shoulders',
  'Back',
  'Arms',
  'Core',
  'Legs and Glutes'
];

var MG_GROUP_COLORS = {
  'Chest and Shoulders': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'Back':                'linear-gradient(135deg, #2b6cb0 0%, #4fd1c5 100%)',
  'Arms':                'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
  'Core':                'linear-gradient(135deg, #38a169 0%, #68d391 100%)',
  'Legs and Glutes':     'linear-gradient(135deg, #805ad5 0%, #d53f8c 100%)'
};

// Render all muscle cards grouped under the 5 section headings into #ex-muscles-container.
// Depends on the global MUSCLES array from muscles-data.js and EXERCISES from exercises-data.js.
function mgRenderGrid() {
  var container = document.getElementById('ex-muscles-container');
  if (!container) { return; }
  container.innerHTML = '';

  MG_GROUP_ORDER.forEach(function (groupName) {
    var groupMuscles = MUSCLES.filter(function (m) { return m.group === groupName; });
    if (groupMuscles.length === 0) { return; }

    var section = document.createElement('div');
    section.className = 'ex-muscle-group-section';

    var heading = document.createElement('h2');
    heading.className   = 'ex-muscle-group-heading';
    heading.textContent = groupName;
    section.appendChild(heading);

    var grid = document.createElement('div');
    grid.className = 'ex-grid';
    groupMuscles.forEach(function (muscle) {
      grid.appendChild(mgBuildCard(muscle));
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

// Build and return one muscle guide card <button> element.
function mgBuildCard(muscle) {
  var card = document.createElement('button');
  card.type      = 'button';
  card.className = 'ex-card';
  card.setAttribute('aria-label', muscle.name);

  var gradient = MG_GROUP_COLORS[muscle.group] || 'linear-gradient(135deg, #4299e1 0%, #2b6cb0 100%)';

  // Gradient header with muscle name
  var header = document.createElement('div');
  header.className        = 'ex-plan-card-header';
  header.style.background = gradient;

  var headerTitle = document.createElement('div');
  headerTitle.className   = 'ex-plan-card-header-title';
  headerTitle.textContent = muscle.name;
  header.appendChild(headerTitle);
  card.appendChild(header);

  // Body: one-line summary + primary exercise count badge
  var body = document.createElement('div');
  body.className = 'ex-card-body';

  var summary = document.createElement('div');
  summary.className   = 'ex-plan-summary';
  summary.textContent = muscle.summary;
  body.appendChild(summary);

  var primaryCount = EXERCISES.filter(function (ex) {
    return ex.primaryMuscles && ex.primaryMuscles.indexOf(muscle.name) !== -1;
  }).length;

  var badges = document.createElement('div');
  badges.className = 'ex-plan-badges';

  var badge = document.createElement('span');
  badge.className   = 'ex-plan-badge';
  badge.textContent = primaryCount === 1 ? '1 exercise' : primaryCount + ' exercises';
  badges.appendChild(badge);

  body.appendChild(badges);
  card.appendChild(body);

  card.addEventListener('click', function () { mgOpenModal(muscle); });

  return card;
}

// Open the shared modal populated with Muscle Guide details.
function mgOpenModal(muscle) {
  var body = document.getElementById('ex-modal-body');
  body.innerHTML = '';

  var gradient = MG_GROUP_COLORS[muscle.group] || 'linear-gradient(135deg, #4299e1 0%, #2b6cb0 100%)';

  // -- Left column: gradient banner --
  var leftCol = document.createElement('div');
  leftCol.className            = 'ex-modal-left';
  leftCol.style.background     = gradient;
  leftCol.style.justifyContent = 'center';
  leftCol.style.alignItems     = 'center';

  var leftTitle = document.createElement('div');
  leftTitle.style.cssText = 'color:#fff;font-size:1.15rem;font-weight:700;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,0.3);padding:1rem;line-height:1.4;';
  leftTitle.textContent   = muscle.name;
  leftCol.appendChild(leftTitle);

  // -- Right column: muscle info + linked exercises --
  var rightCol = document.createElement('div');
  rightCol.className = 'ex-modal-right';

  var nameEl = document.createElement('h2');
  nameEl.id          = 'ex-modal-name';
  nameEl.className   = 'ex-modal-name';
  nameEl.textContent = muscle.name;
  rightCol.appendChild(nameEl);

  var meta = document.createElement('div');
  meta.className = 'ex-modal-meta';
  meta.innerHTML = 'Group: <span>' + muscle.group + '</span>';
  rightCol.appendChild(meta);

  exModalSection(rightCol, 'What it does', muscle.function, 'desc');
  exModalSection(rightCol, 'Everyday movement example', muscle.everydayExample, 'desc');
  exModalSection(rightCol, 'Training tips', muscle.tips, 'ul');
  exModalSection(rightCol, 'Typical recovery', muscle.recovery, 'desc');

  // Primary & secondary exercises from EXERCISES
  var primaryExercises = EXERCISES.filter(function (ex) {
    return ex.primaryMuscles && ex.primaryMuscles.indexOf(muscle.name) !== -1;
  });
  var secondaryExercises = EXERCISES.filter(function (ex) {
    return ex.secondaryMuscles && ex.secondaryMuscles.indexOf(muscle.name) !== -1;
  });

  mgAppendExerciseLinks(rightCol, 'Primary exercises', primaryExercises);
  mgAppendExerciseLinks(rightCol, 'Secondary exercises', secondaryExercises);

  body.appendChild(leftCol);
  body.appendChild(rightCol);

  var modal = document.getElementById('ex-modal');
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  document.getElementById('ex-modal-close').focus();
}

// Helper: render a list of clickable exercise buttons (or empty message) in the Muscle Guide modal.
function mgAppendExerciseLinks(parent, title, list) {
  var heading = document.createElement('div');
  heading.className   = 'ex-modal-section-title';
  heading.textContent = title;
  parent.appendChild(heading);

  if (list.length === 0) {
    var empty = document.createElement('p');
    empty.className   = 'ex-muscle-empty';
    empty.textContent = 'No exercises in the library yet';
    parent.appendChild(empty);
    return;
  }

  var wrap = document.createElement('div');
  wrap.className = 'ex-muscle-exercise-list';

  list.forEach(function (ex) {
    var btn = document.createElement('button');
    btn.type        = 'button';
    btn.className   = 'ex-muscle-exercise-btn';
    btn.textContent = ex.name;
    btn.addEventListener('click', function () {
      exCloseModal();
      exOpenModal(ex);
    });
    wrap.appendChild(btn);
  });

  parent.appendChild(wrap);
}

// =============================================================
// -- Warm-up & Stretching --
// =============================================================

var WU_COLORS = {
  'Before workout': 'linear-gradient(135deg, #ed8936 0%, #f56565 100%)',
  'After workout':  'linear-gradient(135deg, #319795 0%, #4299e1 100%)'
};

// Render all warm-up and stretching routine cards into #ex-warmup-grid.
// Depends on the global WARMUPS array from warmups-data.js.
function wuRenderGrid() {
  var grid = document.getElementById('ex-warmup-grid');
  if (!grid) { return; }
  grid.innerHTML = '';

  WARMUPS.forEach(function (routine) {
    grid.appendChild(wuBuildCard(routine));
  });
}

// Build and return one warm-up / stretching card <button> element.
function wuBuildCard(routine) {
  var card = document.createElement('button');
  card.type      = 'button';
  card.className = 'ex-card';
  card.setAttribute('aria-label', routine.name);

  var gradient = WU_COLORS[routine.when] || 'linear-gradient(135deg, #4299e1 0%, #2b6cb0 100%)';

  // Gradient header with routine name
  var header = document.createElement('div');
  header.className        = 'ex-plan-card-header';
  header.style.background = gradient;

  var headerTitle = document.createElement('div');
  headerTitle.className   = 'ex-plan-card-header-title';
  headerTitle.textContent = routine.name;
  header.appendChild(headerTitle);
  card.appendChild(header);

  // Body: one-line summary + duration & timing badges
  var body = document.createElement('div');
  body.className = 'ex-card-body';

  var summary = document.createElement('div');
  summary.className   = 'ex-plan-summary';
  summary.textContent = routine.summary;
  body.appendChild(summary);

  var badges = document.createElement('div');
  badges.className = 'ex-plan-badges';

  var durationBadge = document.createElement('span');
  durationBadge.className   = 'ex-plan-badge';
  durationBadge.textContent = routine.durationMin + ' min';
  badges.appendChild(durationBadge);

  var whenBadge = document.createElement('span');
  whenBadge.className   = 'ex-plan-badge ' + (routine.when === 'Before workout' ? 'ex-badge-before' : 'ex-badge-after');
  whenBadge.textContent = routine.when;
  badges.appendChild(whenBadge);

  body.appendChild(badges);
  card.appendChild(body);

  card.addEventListener('click', function () { wuOpenModal(routine); });

  return card;
}

// Open the shared modal populated with Warm-up / Stretching routine details.
function wuOpenModal(routine) {
  var body = document.getElementById('ex-modal-body');
  body.innerHTML = '';

  var gradient = WU_COLORS[routine.when] || 'linear-gradient(135deg, #4299e1 0%, #2b6cb0 100%)';

  // -- Left column: gradient banner --
  var leftCol = document.createElement('div');
  leftCol.className            = 'ex-modal-left';
  leftCol.style.background     = gradient;
  leftCol.style.justifyContent = 'center';
  leftCol.style.alignItems     = 'center';

  var leftTitle = document.createElement('div');
  leftTitle.style.cssText = 'color:#fff;font-size:1.15rem;font-weight:700;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,0.3);padding:1rem;line-height:1.4;';
  leftTitle.textContent   = routine.name;
  leftCol.appendChild(leftTitle);

  // -- Right column: routine details --
  var rightCol = document.createElement('div');
  rightCol.className = 'ex-modal-right';

  var nameEl = document.createElement('h2');
  nameEl.id          = 'ex-modal-name';
  nameEl.className   = 'ex-modal-name';
  nameEl.textContent = routine.name;
  rightCol.appendChild(nameEl);

  var meta = document.createElement('div');
  meta.className = 'ex-modal-meta';
  meta.innerHTML =
    'Duration: <span>' + routine.durationMin + ' min</span>' +
    '&nbsp;&nbsp;When: <span>' + routine.when + '</span>';
  rightCol.appendChild(meta);

  exModalSection(rightCol, 'Purpose', routine.purpose, 'desc');

  // Numbered steps: movement name, time or reps, and short cue
  var stepsHeading = document.createElement('div');
  stepsHeading.className   = 'ex-modal-section-title';
  stepsHeading.textContent = 'Steps';
  rightCol.appendChild(stepsHeading);

  var ol = document.createElement('ol');
  ol.className = 'ex-warmup-steps';

  routine.steps.forEach(function (step) {
    var li = document.createElement('li');
    li.className = 'ex-warmup-step';

    var stepHeader = document.createElement('div');
    stepHeader.className = 'ex-warmup-step-header';

    var stepName = document.createElement('span');
    stepName.className   = 'ex-warmup-step-name';
    stepName.textContent = step.name;
    stepHeader.appendChild(stepName);

    var stepDetail = document.createElement('span');
    stepDetail.className   = 'ex-warmup-step-detail';
    stepDetail.textContent = step.detail;
    stepHeader.appendChild(stepDetail);

    li.appendChild(stepHeader);

    var stepCue = document.createElement('div');
    stepCue.className   = 'ex-warmup-step-cue';
    stepCue.textContent = step.cue;
    li.appendChild(stepCue);

    ol.appendChild(li);
  });

  rightCol.appendChild(ol);

  if (routine.tips && routine.tips.length) {
    exModalSection(rightCol, 'Tips', routine.tips, 'ul');
  }

  var caution = document.createElement('p');
  caution.className   = 'ex-caution';
  caution.textContent = 'Stop if you feel sharp pain. General guidance only.';
  rightCol.appendChild(caution);

  body.appendChild(leftCol);
  body.appendChild(rightCol);

  var modal = document.getElementById('ex-modal');
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  document.getElementById('ex-modal-close').focus();
}

// Render Muscle Guide and Warm-up & Stretching after their config vars are initialized.
mgRenderGrid();
wuRenderGrid();
