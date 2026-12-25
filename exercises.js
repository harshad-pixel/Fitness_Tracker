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
