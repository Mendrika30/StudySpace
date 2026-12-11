/* ==========================================================================
   StudySpace – application logic (jQuery)
   Front-end prototype: seat availability is simulated, bookings are kept in
   localStorage. No real university data or ID verification is used.
   ========================================================================== */
(function ($) {
  'use strict';

  var D = window.SS_DATA;
  var K = { theme: 'ss_theme', bookings: 'ss_bookings', profile: 'ss_profile' };

  /* ------------------------------------------------------------------ icons */
  var P = {
    'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'calendar-check': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-left': '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    'map-pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    window: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 12h18"/>',
    'volume-x': '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>',
    snowflake: '<path d="M12 2v20M4.93 4.93l14.14 14.14M2 12h20M19.07 4.93 4.93 19.07"/>',
    sofa: '<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0z"/><path d="M4 18v2M20 18v2"/>',
    chair: '<path d="M8 3h8a1 1 0 0 1 1 1v7H7V4a1 1 0 0 1 1-1z"/><path d="M5 11h14v3H5zM7 14v7M17 14v7"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4M5 17v4M3 19h4"/>',
    'id-card': '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M13 10h5M13 14h4"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    ticket: '<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M13 5v14" stroke-dasharray="2 3"/>',
    coffee: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    tree: '<path d="M12 22v-5"/><path d="M7 17h10l-3-4h2l-3-4h1l-3-5-3 5h1l-3 4h2z"/>',
    'log-in': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',
    'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>'
  };
  function ic(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }
  function paintIcons(root) {
    $(root || document).find('i[data-icon]').each(function () {
      var $i = $(this);
      $i.replaceWith(ic($i.attr('data-icon')));
    });
  }

  /* ---------------------------------------------------------------- helpers */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmtTime(m) { var h = Math.floor(m / 60), mm = m % 60; return (h % 12 || 12) + ':' + pad(mm) + ' ' + (h >= 12 ? 'PM' : 'AM'); }
  function parseYmd(s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function fmtDate(s) { return parseYmd(s).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }); }
  function fmtDur(m) {
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60), r = m % 60;
    return r ? h + 'h ' + r + 'm' : h + (h === 1 ? ' hour' : ' hours');
  }
  function tsOf(date, min) { var d = parseYmd(date); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, min).getTime(); }
  function nowMin() { var n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  function nextSlot() { return Math.ceil((nowMin() + 1) / 30) * 30; }
  function fmtClock(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); }
  function overlap(s1, d1, s2, d2) { return s1 < s2 + d2 && s2 < s1 + d1; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
  function bookingId() { var c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = 'SS-'; for (var i = 0; i < 6; i++) s += c.charAt(Math.floor(Math.random() * c.length)); return s; }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable: keep in memory only */ } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ------------------------------------------------------------------ state */
  var FEATURES = [
    { key: 'outlet', label: 'Power outlets', icon: 'zap' },
    { key: 'window', label: 'Near a window', icon: 'window' },
    { key: 'quiet', label: 'Quiet environment', icon: 'volume-x' },
    { key: 'ac', label: 'Air-conditioned', icon: 'snowflake' },
    { key: 'comfy', label: 'Comfortable seating', icon: 'sofa' }
  ];
  var DURATIONS = [30, 60, 120, 180];
  var bookings = store.get(K.bookings, []);
  var state = {
    view: 'home', step: 'type', type: null, pre: false, locId: null, selected: null, lastBookingId: null,
    date: '', start: 540, dur: 60,
    filters: { outlet: false, window: false, quiet: false, ac: false, comfy: false }
  };

  function saveBookings() { store.set(K.bookings, bookings); }
  function loc(id) { for (var i = 0; i < D.locations.length; i++) if (D.locations[i].id === id) return D.locations[i]; return null; }
  function curLoc() { return loc(state.locId); }
  function bById(id) { for (var i = 0; i < bookings.length; i++) if (bookings[i].id === id) return bookings[i]; return null; }
  function bookingsActive() { return bookings.filter(function (b) { return b.status === 'held' || b.status === 'checked-in'; }); }
  function activeBooking() { return bookingsActive()[0] || null; }

  /* -------------------------------------------------------------- seat data */
  function buildSeats(l) {
    if (l._built) return l._built;
    var cells = [], list = [], cols = 0, tbl = 0;
    l.grid.forEach(function (row, r) {
      cols = Math.max(cols, row.length);
      var n = 0, line = [];
      row.split('').forEach(function (ch, c) {
        if (ch === '.') { line.push(null); return; }
        var group = ch.toUpperCase() === 'G', off = ch === ch.toLowerCase();
        var f = l.feat(r, c, ch.toUpperCase());
        var id, label;
        n++;
        if (l.naming === 'table') { tbl++; id = 'T' + tbl; label = 'Table ' + tbl; }
        else { id = String.fromCharCode(65 + r) + n; label = (group ? 'Table ' : 'Seat ') + id; }
        var seat = {
          id: id, label: label, group: group, off: off,
          capacity: group ? (typeof l.capacity === 'function' ? l.capacity(r, c) : 4) : 1,
          outlet: !!f.outlet, window: !!f.window, quiet: !!f.quiet, ac: !!f.ac, comfy: !!f.comfy
        };
        line.push(seat); list.push(seat);
      });
      cells.push(line);
    });
    l._built = { cells: cells, list: list, cols: cols };
    return l._built;
  }

  function timeFactor(m) { var h = m / 60; return h < 9 ? 0.6 : h < 10 ? 0.85 : h < 16 ? 1.25 : h < 19 ? 0.95 : 0.6; }
  function sampleOccupied(l, seat, date, start, dur) {
    for (var m = start; m < start + dur; m += 30) {
      var block = Math.floor(m / 60);
      if (hash(l.id + '|' + seat.id + '|' + date + '|' + block) < l.occupancy * timeFactor(m)) return true;
    }
    return false;
  }
  function seatStatus(l, seat, date, start, dur) {
    if (seat.off) return 'unavailable';
    var mine = bookingsActive().some(function (b) {
      return b.locId === l.id && b.seatId === seat.id && b.date === date && overlap(b.startMin, b.dur, start, dur);
    });
    if (mine) return 'mine';
    return sampleOccupied(l, seat, date, start, dur) ? 'occupied' : 'available';
  }
  function seatMatches(seat) {
    var f = state.filters;
    for (var i = 0; i < FEATURES.length; i++) if (f[FEATURES[i].key] && !seat[FEATURES[i].key]) return false;
    return true;
  }
  function findSeat(l, id) {
    var list = buildSeats(l).list;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function defaultSlot() {
    var s = Math.max(D.openMin, nextSlot());
    if (s + 30 > D.closeMin) { var t = new Date(); t.setDate(t.getDate() + 1); return { date: ymd(t), start: 540 }; }
    return { date: ymd(new Date()), start: s };
  }
  function supports(l, t) { return !t || l.types.indexOf(t) > -1; }
  function noun(plural) { var g = state.type === 'group'; return g ? (plural ? 'tables' : 'table') : (plural ? 'seats' : 'seat'); }
  function freeCount(l, type) {
    var slot = defaultSlot(), dur = Math.min(60, D.closeMin - slot.start), free = 0, total = 0;
    buildSeats(l).list.forEach(function (s) {
      if (type && s.group !== (type === 'group')) return;
      total++;
      if (seatStatus(l, s, slot.date, slot.start, dur) === 'available') free++;
    });
    return { free: free, total: total, at: fmtTime(slot.start), today: slot.date === ymd(new Date()) };
  }

  /* ------------------------------------------------------------------ toast */
  function toast(type, title, msg) {
    var icon = type === 'success' ? 'check' : type === 'error' ? 'alert' : 'info';
    var $t = $('<div class="toast ' + type + '" role="status">' + ic(icon) +
      '<div><b>' + esc(title) + '</b>' + (msg ? '<span>' + esc(msg) + '</span>' : '') + '</div>' +
      '<button type="button" aria-label="Dismiss notification">' + ic('x') + '</button></div>');
    $('#toasts').append($t);
    function close() { $t.addClass('out'); setTimeout(function () { $t.remove(); }, 300); }
    $t.find('button').on('click', close);
    setTimeout(close, 5200);
  }

  /* ------------------------------------------------------------------ modal */
  var modalCb = null, modalFocus = null;
  function openModal(o) {
    modalCb = o.onConfirm; modalFocus = document.activeElement;
    $('#modal-title').text(o.title); $('#modal-text').text(o.text);
    $('#modal-cancel').text(o.cancelText || 'Keep it');
    $('#modal-ok').text(o.okText || 'Confirm').toggleClass('btn-primary', !o.danger).toggleClass('btn-danger-solid', !!o.danger);
    $('#modal').prop('hidden', false);
    $('#modal-cancel').trigger('focus');
  }
  function closeModal() {
    $('#modal').prop('hidden', true); modalCb = null;
    if (modalFocus && modalFocus.focus) modalFocus.focus();
  }

  /* ----------------------------------------------------------------- status */
  function refreshStatuses() {
    var changed = false, now = Date.now();
    bookings.forEach(function (b) {
      var end = tsOf(b.date, b.startMin + b.dur);
      if (b.status === 'held' && (now >= b.holdUntil || now >= end)) {
        b.status = 'expired'; b.endedAt = now; changed = true;
        toast('info', 'Reservation expired', b.seatLabel + ' was released because it was not checked in within ' + D.holdMinutes + ' minutes of the scheduled start time.');
      } else if (b.status === 'checked-in' && now >= end) {
        b.status = 'completed'; b.endedAt = now; changed = true;
        toast('info', 'Session finished', 'Your booking for ' + b.seatLabel + ' has ended.');
      }
    });
    if (changed) saveBookings();
    return changed;
  }

  /* ------------------------------------------------------------ location UI */
  function locCard(l, selectedId, type) {
    var f = freeCount(l, type);
    var cls = f.free === 0 ? 'none' : f.free <= 3 ? 'low' : '';
    var what = type === 'group' ? 'tables' : type === 'single' ? 'seats' : 'spots';
    var kinds = l.types.map(function (t) {
      return '<span class="tag tag-type">' + ic(t === 'group' ? 'users' : 'user') + (t === 'group' ? 'Group' : 'Single') + '</span>';
    }).join('');
    return '<article class="loc-card' + (selectedId === l.id ? ' is-selected' : '') + '" role="button" tabindex="0" data-loc="' + l.id + '" aria-label="' + esc(l.name) + ', ' + f.free + ' of ' + f.total + ' ' + what + ' free. Select location">' +
      '<div class="loc-photo" style="background:' + l.grad + '"><img src="' + l.img + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' +
      '<span class="loc-free ' + cls + '">' + f.free + ' free</span></div>' +
      '<div class="loc-body"><h3>' + esc(l.name) + '</h3><p>' + esc(l.short) + '</p>' +
      '<div class="tags">' + kinds + l.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="loc-foot"><span>' + f.free + ' of ' + f.total + ' ' + what + ' free ' + (f.today ? 'at ' : 'tomorrow ') + f.at + '</span><span class="go">Select ' + ic('arrow-right') + '</span></div></div></article>';
  }
  function renderLocations() {
    $('#loc-grid-home').html(D.locations.map(function (l) { return locCard(l, null, null); }).join(''));
    var list = D.locations.filter(function (l) { return supports(l, state.type); });
    $('#loc-grid-book').html(list.map(function (l) { return locCard(l, state.locId, state.type); }).join(''));
    $('#loc-note').html(state.type ? 'Showing locations for <b>' + (state.type === 'group' ? 'group' : 'single') + ' study</b>. <button type="button" class="link-btn" data-act="change-type">Change</button>' : '');
  }
  function renderTypes() {
    var defs = [
      { key: 'single', icon: 'user', title: 'Single study', text: 'One seat just for you. Focus on your own work, assignments or revision.' },
      { key: 'group', icon: 'users', title: 'Group study', text: 'Tables and rooms for teams. Work on projects and discuss together.' }
    ];
    $('#type-grid').html(defs.map(function (d) {
      var n = D.locations.filter(function (l) { return supports(l, d.key); }).length;
      return '<button type="button" class="type-card" data-type="' + d.key + '" aria-pressed="' + (state.type === d.key) + '">' +
        '<span class="tc-ic">' + ic(d.icon) + '</span><h2>' + d.title + '</h2><p>' + d.text + '</p>' +
        '<span class="tc-foot"><span>' + n + ' locations</span><span class="go">Choose ' + ic('arrow-right') + '</span></span></button>';
    }).join(''));
  }

  /* --------------------------------------------------------------- stepper */
  var STEPS = [['type', 'Study type'], ['location', 'Location'], ['seats', 'Seat'], ['details', 'Details'], ['confirm', 'Confirmed']];
  function renderStepper() {
    var idx = STEPS.map(function (s) { return s[0]; }).indexOf(state.step);
    $('#stepper').html(STEPS.map(function (s, i) {
      var cls = i < idx || (state.step === 'confirm' && i === idx) ? 'done' : i === idx ? 'current' : '';
      return '<li class="' + cls + '"' + (i === idx ? ' aria-current="step"' : '') + '><span class="sn">' + (cls === 'done' ? ic('check') : (i + 1)) + '</span><span class="sl">' + s[1] + '</span></li>';
    }).join(''));
  }

  function showStep(name) {
    // guard against missing choices (e.g. page opened mid-flow)
    if (name === 'location' && !state.type) name = 'type';
    if (name === 'seats' && (!state.type || !curLoc())) name = state.type ? 'location' : 'type';
    state.step = name;
    $('.step').removeClass('active');
    $('#step-' + name).addClass('active');
    var subs = {
      type: 'Will you study alone or with a group?',
      location: 'Choose where you would like to study.',
      seats: 'Find and reserve the perfect spot for your study session.',
      details: 'Almost done. Add your details to confirm the reservation.',
      confirm: 'Your ' + noun() + ' is reserved.'
    };
    $('#book-sub').text(subs[name]);
    renderStepper();
    renderBanner();
    if (name === 'type') renderTypes();
    if (name === 'location') renderLocations();
    if (name === 'seats') renderSeatsStep();
    if (name === 'details') renderDetailsStep();
    if (name === 'confirm') renderConfirm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderBanner() {
    var a = activeBooking();
    if (a && state.step !== 'confirm') {
      $('#book-banner').html('<div class="banner warn">' + ic('alert') + '<p>You already have an active reservation (<b>' + esc(a.seatLabel) + '</b>, ' + esc(a.locName) + '). Cancel it in My Bookings before reserving another seat.</p><a class="btn btn-ghost" href="#/bookings">View</a></div>');
    } else { $('#book-banner').empty(); }
  }

  /* ---------------------------------------------------------- seats step */
  function renderSeatsStep() {
    var l = curLoc(), g = state.type === 'group';
    $('#loc-banner').html('<div class="lb-ph" style="background:' + l.grad + '"><img src="' + l.img + '" alt="' + esc(l.name) + '" onerror="this.style.display=\'none\'" style="width:100%;height:100%;object-fit:cover"></div>' +
      '<div class="lb-text"><h2>' + esc(l.name) + '</h2><p>' + esc(l.short) + '</p>' +
      '<div class="type-pill">' + ic(g ? 'users' : 'user') + '<span>' + (g ? 'Group study' : 'Single study') + '</span><button type="button" class="link-btn" data-act="change-type">Change</button></div></div>');
    $('#map-title').text('Available ' + (g ? 'Tables' : 'Seats') + ' · ' + l.zone);
    renderDateOptions(); renderTimeOptions(); renderDurChips(); renderFilters(); renderMap(); renderPanel();
  }

  function renderDateOptions() {
    var html = '', t = new Date();
    for (var i = 0; i < 7; i++) {
      var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
      var label = (i === 0 ? 'Today · ' : i === 1 ? 'Tomorrow · ' : '') + d.toLocaleDateString('en-US', { weekday: i < 2 ? undefined : 'short', month: 'short', day: 'numeric', year: 'numeric' });
      html += '<option value="' + ymd(d) + '"' + (ymd(d) === state.date ? ' selected' : '') + '>' + label + '</option>';
    }
    $('#sel-date').html(html);
  }
  function renderTimeOptions() {
    var today = ymd(new Date());
    var min = state.date === today ? Math.max(D.openMin, nextSlot()) : D.openMin;
    var opts = [];
    for (var m = min; m + state.dur <= D.closeMin; m += 30) opts.push(m);
    if (!opts.length) {
      var tm = new Date(); tm.setDate(tm.getDate() + 1);
      state.date = ymd(tm);
      toast('info', 'No more slots today', 'Switched to tomorrow for a ' + fmtDur(state.dur) + ' session.');
      renderDateOptions();
      return renderTimeOptions();
    }
    if (opts.indexOf(state.start) === -1) {
      var later = opts.filter(function (o) { return o >= state.start; });
      state.start = later.length ? later[0] : opts[opts.length - 1];
    }
    $('#sel-time').html(opts.map(function (o) { return '<option value="' + o + '"' + (o === state.start ? ' selected' : '') + '>' + fmtTime(o) + '</option>'; }).join(''));
  }
  function renderDurChips() {
    $('#dur-chips').html(DURATIONS.map(function (d) {
      return '<button type="button" class="chip" role="radio" aria-checked="' + (d === state.dur) + '" data-dur="' + d + '">' + fmtDur(d) + '</button>';
    }).join(''));
  }
  function renderFilters() {
    $('#filter-chips').html(FEATURES.map(function (f) {
      return '<button type="button" class="chip" aria-pressed="' + state.filters[f.key] + '" data-filter="' + f.key + '">' + ic(f.icon) + f.label + '</button>';
    }).join(''));
    var n = FEATURES.filter(function (f) { return state.filters[f.key]; }).length;
    $('#filter-count').text(n).prop('hidden', !n);
    $('#filters-clear').prop('hidden', !n);
  }

  function renderMap() {
    var l = curLoc(), b = buildSeats(l), isG = state.type === 'group';
    var avail = 0, match = 0, total = 0;
    var html = '<div class="map ent-' + l.entrance + '"><div class="map-entrance">' + ic('log-in') + '<span>Entrance</span></div>' +
      '<div class="map-main"><div class="map-top">' + ic(l.topBar.icon) + esc(l.topBar.label) + '</div>' +
      '<div class="map-grid' + (l.cellSize === 'lg' ? ' lg' : '') + '" style="--cols:' + b.cols + '" role="group" aria-label="' + (isG ? 'Table' : 'Seat') + ' map for ' + esc(l.name) + '">';
    b.cells.forEach(function (row) {
      var any = row.some(function (s) { return s && s.group === isG; });
      if (!any) return;
      for (var c = 0; c < b.cols; c++) {
        var s = row[c];
        if (!s || s.group !== isG) { html += '<span class="seat-gap"></span>'; continue; }
        total++;
        var st = seatStatus(l, s, state.date, state.start, state.dur);
        var ok = seatMatches(s), cls = 'seat st-' + st, icon, stText;
        if (st === 'available') {
          avail++;
          if (ok) match++; else cls += ' dim';
          if (state.selected === s.id) cls += ' is-selected';
        }
        icon = state.selected === s.id && st === 'available' ? 'check' : st === 'occupied' ? 'lock' : st === 'unavailable' ? 'ban' : st === 'mine' ? 'user-check' : (s.group ? 'users' : 'chair');
        stText = st === 'available' ? (ok ? 'available' : 'available but does not match your filters') : st === 'mine' ? 'your booking' : st;
        var feats = FEATURES.filter(function (f) { return s[f.key]; }).map(function (f) { return f.label; }).join(', ');
        var title = s.label + ' · ' + stText + (st === 'available' && feats ? ' · ' + feats : '');
        html += '<button type="button" class="' + cls + '" data-seat="' + s.id + '" title="' + esc(title) + '" aria-label="' + esc(title) + '"' +
          (state.selected === s.id && st === 'available' ? ' aria-pressed="true"' : '') + '>' + ic(icon) +
          '<span>' + (l.naming === 'table' ? s.label : s.id) + '</span>' + (s.group ? '<span class="sc">up to ' + s.capacity + '</span>' : '') + '</button>';
      }
    });
    html += '</div></div></div>';
    $('#seat-map').html(html);
    var filtering = FEATURES.some(function (f) { return state.filters[f.key]; });
    $('#map-count').html(filtering ? '<b>' + match + '</b> of ' + avail + ' available ' + noun(true) + ' match' : '<b>' + avail + '</b> of ' + total + ' ' + noun(true) + ' available');
    $('#map-empty').prop('hidden', !(filtering && match === 0)).text('No available ' + noun() + ' matches all your filters. Try removing one.');
  }

  function renderPanel() {
    var l = curLoc(), s = state.selected ? findSeat(l, state.selected) : null;
    var when = '<div class="sp-row">' + ic('clock') + '<div><b>' + fmtTime(state.start) + ' – ' + fmtTime(state.start + state.dur) + '</b><span>' + fmtDate(state.date) + ' · ' + fmtDur(state.dur) + '</span></div></div>';
    var html;
    if (!s) {
      html = '<div class="sp-title"><span class="sp-check idle">' + ic('check') + '</span>Selected ' + (state.type === 'group' ? 'Table' : 'Seat') + '</div>' +
        '<div class="sp-empty">' + ic(state.type === 'group' ? 'users' : 'chair') + '<strong>No ' + noun() + ' selected yet</strong>Tap a green ' + noun() + ' on the map to see its details.</div>' + when +
        '<button class="btn btn-primary sp-btn" type="button" disabled>Choose a ' + noun() + ' to continue</button>';
    } else {
      html = '<div class="sp-title"><span class="sp-check">' + ic('check') + '</span>Selected ' + (state.type === 'group' ? 'Table' : 'Seat') + '</div>' +
        '<div class="sp-seat">' + ic(s.group ? 'users' : 'chair') + '<div><h3>' + esc(s.label) + '</h3><p>' + esc(l.name) + ' · ' + l.zone + '</p></div></div>' +
        '<div class="ft-list">' + FEATURES.map(function (f) { return '<span class="ft' + (s[f.key] ? '' : ' no') + '">' + ic(f.icon) + f.label + '</span>'; }).join('') +
        '<span class="ft wide">' + ic(s.group ? 'users' : 'user') + (s.group ? 'Group study · up to ' + s.capacity + ' people' : 'Single study · 1 person') + '</span></div>' + when +
        '<button class="btn btn-primary sp-btn" type="button" id="to-details">Continue ' + ic('arrow-right') + '</button>' +
        '<p class="sp-note">' + ic('info') + 'Your seat is reserved for the selected time. Check in within ' + D.holdMinutes + ' minutes after your start time.</p>';
    }
    $('#seat-panel').html(html);
  }

  /* -------------------------------------------------------- details step */
  function renderDetailsStep() {
    var l = curLoc(), s = l && state.selected ? findSeat(l, state.selected) : null;
    if (!s) { showStep('seats'); return; }
    var p = store.get(K.profile, {});
    if (!$('#in-name').val()) $('#in-name').val(p.name || '');
    if (!$('#in-sid').val()) $('#in-sid').val(p.sid || '');
    clearErrors();
    $('#summary-panel').html('<div class="sp-title"><span class="sp-check">' + ic('check') + '</span>Booking summary</div>' +
      '<div class="sp-thumb"><img src="' + l.img + '" alt="" onerror="this.style.display=\'none\'"><div><b>' + esc(l.name) + '</b><br><span class="muted">' + l.zone + '</span></div></div>' +
      '<div class="sp-row">' + ic(s.group ? 'users' : 'chair') + '<div><b>' + esc(s.label) + '</b><span>' + (s.group ? 'Group · up to ' + s.capacity + ' people' : 'Single seat') + '</span></div></div>' +
      '<div class="sp-row">' + ic('calendar') + '<div><b>' + fmtDate(state.date) + '</b><span>Booking date</span></div></div>' +
      '<div class="sp-row">' + ic('clock') + '<div><b>' + fmtTime(state.start) + ' – ' + fmtTime(state.start + state.dur) + '</b><span>' + fmtDur(state.dur) + '</span></div></div>' +
      '<p class="sp-note">' + ic('info') + 'The ' + D.holdMinutes + '-minute check-in window starts at your selected booking time.</p>');
  }

  function validName(v) {
    v = v.trim().replace(/\s+/g, ' ');
    if (!v) return 'Enter your full name.';
    if (v.length < 3) return 'Your name must be at least 3 characters.';
    if (v.length > 60) return 'Your name must be 60 characters or fewer.';
    if (!/^[\p{L}][\p{L} .'\-]*$/u.test(v)) return 'Use letters, spaces, dots, apostrophes or hyphens only.';
    return '';
  }
  function validSid(v) {
    v = v.trim();
    if (!v) return 'Enter your Student ID.';
    if (!/^\d+$/.test(v)) return 'Student ID can only contain numbers. Remove spaces and letters.';
    if (v.length < 8 || v.length > 12) return 'Student ID must be 8 to 12 digits (you entered ' + v.length + ').';
    return '';
  }
  function setErr(field, msg) {
    var $in = $(field === 'name' ? '#in-name' : '#in-sid'), $e = $(field === 'name' ? '#err-name' : '#err-sid');
    $in.toggleClass('invalid', !!msg).attr('aria-invalid', msg ? 'true' : 'false');
    $e.text(msg).toggleClass('show', !!msg);
  }
  function clearErrors() { setErr('name', ''); setErr('sid', ''); }

  /* -------------------------------------------------------------- booking */
  function confirmBooking() {
    var nameErr = validName($('#in-name').val()), sidErr = validSid($('#in-sid').val());
    setErr('name', nameErr); setErr('sid', sidErr);
    if (nameErr || sidErr) {
      $(nameErr ? '#in-name' : '#in-sid').trigger('focus');
      toast('error', 'Check your details', 'Fix the highlighted fields and try again.');
      return;
    }
    var l = curLoc(), s = l && state.selected ? findSeat(l, state.selected) : null;
    if (!s) { toast('error', 'No seat selected', 'Choose a seat first.'); showStep('seats'); return; }
    if (activeBooking()) { toast('error', 'You already have a reservation', 'Cancel it in My Bookings to book another seat.'); return; }
    if (tsOf(state.date, state.start) + 15 * 60000 < Date.now()) {
      toast('error', 'That time has passed', 'Choose a new start time.'); showStep('seats'); return;
    }
    if (seatStatus(l, s, state.date, state.start, state.dur) !== 'available') {
      toast('error', s.label + ' is no longer available', 'Please pick another seat.');
      state.selected = null; showStep('seats'); return;
    }
    var name = $('#in-name').val().trim().replace(/\s+/g, ' '), sid = $('#in-sid').val().trim();
    var b = {
      id: bookingId(), locId: l.id, locName: l.name, zone: l.zone, seatId: s.id, seatLabel: s.label,
      capacity: s.capacity, group: s.group, date: state.date, startMin: state.start, dur: state.dur,
      name: name, studentId: sid, createdAt: Date.now(), holdUntil: tsOf(state.date, state.start) + D.holdMinutes * 60000, status: 'held'
    };
    bookings.unshift(b); saveBookings();
    store.set(K.profile, { name: name, sid: sid });
    state.lastBookingId = b.id; state.selected = null;
    toast('success', 'Reservation confirmed', s.label + ' at ' + l.name + ' is reserved for your selected time. Check in within ' + D.holdMinutes + ' minutes after it starts.');
    showStep('confirm'); renderAll();
  }

  function cancelBooking(id) {
    var b = bById(id); if (!b) return;
    openModal({
      title: 'Cancel this reservation?',
      text: b.seatLabel + ' at ' + b.locName + ' on ' + fmtDate(b.date) + ', ' + fmtTime(b.startMin) + ' will be released for other students.',
      okText: 'Cancel reservation', cancelText: 'Keep reservation', danger: true,
      onConfirm: function () {
        b.status = 'cancelled'; b.endedAt = Date.now(); saveBookings();
        toast('success', 'Reservation cancelled', b.seatLabel + ' is available again.');
        renderAll();
      }
    });
  }
  function checkIn(id) {
    var b = bById(id); if (!b || b.status !== 'held') return;
    if (Date.now() < tsOf(b.date, b.startMin)) { toast('info', 'Check-in is not open yet', 'You can check in from ' + fmtTime(b.startMin) + ' on ' + fmtDate(b.date) + '.'); return; }
    if (Date.now() >= b.holdUntil) { refreshStatuses(); renderAll(); return; }
    b.status = 'checked-in'; b.checkedInAt = Date.now(); saveBookings();
    toast('success', 'Checked in', 'Enjoy your session at ' + b.seatLabel + '.');
    renderAll();
  }

  /* --------------------------------------------------- reservation cards */
  var RING = 339.3; // 2 * PI * 54
  function ringSvg() {
    return '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="cdGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7c4dff"/><stop offset="1" stop-color="#3b8bf5"/></linearGradient></defs>' +
      '<circle class="trk" cx="60" cy="60" r="54"/><circle class="js-ring" cx="60" cy="60" r="54"/></svg>';
  }
  function reservationCard(b, title) {
    var now = Date.now(), startAt = tsOf(b.date, b.startMin), rem = Math.max(0, b.holdUntil - now), held = b.status === 'held', upcoming = held && now < startAt;
    var left;
    if (held && !upcoming) {
      left = '<div class="cd js-cd js-live' + (rem < 180000 ? ' low' : '') + '" data-id="' + b.id + '" role="timer" aria-label="Time left to check in">' + ringSvg() +
        '<div class="cd-in"><span class="cd-time js-cd-text">' + fmtClock(rem) + '</span><span class="cd-lab">left to check in</span></div></div>';
    } else if (upcoming) {
      left = '<div class="state-big ok js-upcoming" data-id="' + b.id + '">' + ic('clock') + '</div>';
    } else if (b.status === 'checked-in') {
      left = '<div class="state-big ok">' + ic('user-check') + '</div>';
    } else if (b.status === 'expired') {
      left = '<div class="state-big bad">' + ic('clock') + '</div>';
    } else if (b.status === 'cancelled') {
      left = '<div class="state-big off">' + ic('x-circle') + '</div>';
    } else { left = '<div class="state-big ok">' + ic('check') + '</div>'; }

    var labels = { held: 'Held', 'checked-in': 'Checked in', cancelled: 'Cancelled', expired: 'Expired', completed: 'Completed' };
    var msg = {
      held: upcoming ? 'Your seat is reserved. Check-in opens at ' + fmtTime(b.startMin) + ' on ' + fmtDate(b.date) + '. You have ' + D.holdMinutes + ' minutes after the start time to check in.' : 'Your check-in window is open. Check in before the ' + D.holdMinutes + '-minute timer ends, or the seat will be released automatically.',
      'checked-in': 'You are checked in. Your seat stays yours until ' + fmtTime(b.startMin + b.dur) + '.',
      cancelled: 'This reservation was cancelled and the seat was released.',
      expired: 'The ' + D.holdMinutes + '-minute hold ended before check-in, so the seat was released.',
      completed: 'This session has finished.'
    }[b.status];
    var actions = '';
    if (held) actions = (upcoming ? '' : '<button class="btn btn-primary" type="button" data-act="checkin" data-id="' + b.id + '">' + ic('check') + 'I\'m here · Check in</button>') + '<button class="btn btn-danger" type="button" data-act="cancel" data-id="' + b.id + '">' + ic('x-circle') + 'Cancel reservation</button>'; 
    else if (b.status === 'checked-in') actions = '<button class="btn btn-danger" type="button" data-act="cancel" data-id="' + b.id + '">' + ic('x-circle') + 'Cancel reservation</button>';
    else actions = '<a class="btn btn-primary" href="#/book" data-act="new">Book another spot</a>';

    return '<article class="card res" data-id="' + b.id + '"><div class="res-top"><h3>' + ic('ticket') + esc(title || 'Booking details') + ' · ' + labels[b.status] + '</h3><span class="res-id">' + b.id + '</span></div>' +
      '<div class="res-body">' + left + '<dl class="res-dl">' +
      '<div><dt>Location</dt><dd>' + esc(b.locName) + '</dd></div>' +
      '<div><dt>' + (b.group ? 'Table' : 'Seat') + '</dt><dd>' + esc(b.seatLabel) + ' · ' + esc(b.zone) + '</dd></div>' +
      '<div><dt>Date</dt><dd>' + fmtDate(b.date) + '</dd></div>' +
      '<div><dt>Time</dt><dd>' + fmtTime(b.startMin) + ' – ' + fmtTime(b.startMin + b.dur) + ' (' + fmtDur(b.dur) + ')</dd></div>' +
      '<div><dt>Name</dt><dd>' + esc(b.name) + '</dd></div>' +
      '<div><dt>Student ID</dt><dd>' + esc(b.studentId) + '</dd></div></dl></div>' +
      '<div class="res-msg">' + ic('info') + '<p>' + msg + '</p></div>' +
      '<div class="res-actions">' + actions + '</div></article>';
  }

  function renderConfirm() {
    var b = state.lastBookingId ? bById(state.lastBookingId) : null;
    if (!b) { $('#confirm-wrap').html(''); return; }
    var ok = b.status === 'held' || b.status === 'checked-in';
    $('#confirm-wrap').html('<div class="confirm-wrap"><div class="success-head">' +
      (ok ? '<div class="success-ic">' + ic('check') + '</div><h2>Reservation confirmed</h2><p>Your seat is reserved for the selected date and time. Check in within ' + D.holdMinutes + ' minutes after your booking starts.</p>'
        : '<h2>Reservation update</h2><p>The status of this booking has changed.</p>') + '</div>' +
      reservationCard(b, 'Booking details') +
      '<div class="res-actions" style="border:0;padding:20px 0 0"><a class="btn btn-ghost" href="#/bookings">Go to My Bookings</a><a class="btn btn-ghost" href="#/home">Back to home</a></div></div>');
  }

  function renderBookingsView() {
    var a = activeBooking();
    $('#bookings-current').html(a ? reservationCard(a, 'Current reservation') :
      '<div class="empty">' + ic('calendar-check') + '<h3>No active reservation</h3><p>Reserve a seat and it will show up here with its countdown.</p><a class="btn btn-primary" href="#/book">Book a Spot ' + ic('arrow-right') + '</a></div>');
    var hist = bookings.filter(function (b) { return b !== a; });
    $('#bookings-history').html(hist.length ? '<div class="hist">' + hist.map(function (b) {
      var labels = { cancelled: 'Cancelled', expired: 'Expired', completed: 'Completed', 'checked-in': 'Checked in', held: 'Held' };
      return '<div class="hist-item"><span class="hist-ic">' + ic(b.group ? 'users' : 'chair') + '</span><div class="hist-main"><b>' + esc(b.seatLabel) + ' · ' + esc(b.locName) + '</b><span>' + fmtDate(b.date) + ' · ' + fmtTime(b.startMin) + ' – ' + fmtTime(b.startMin + b.dur) + ' · ' + b.id + '</span></div><span class="badge s-' + b.status + '">' + labels[b.status] + '</span></div>';
    }).join('') + '</div>' : '<p class="muted">Past reservations will appear here.</p>');
    $('#history-clear').prop('hidden', !hist.length);
  }

  function renderHomeBanner() {
    var a = activeBooking();
    if (!a) { $('#home-active').empty(); return; }
    var now = Date.now(), startAt = tsOf(a.date, a.startMin), upcoming = a.status === 'held' && now < startAt, rem = Math.max(0, a.holdUntil - now);
    $('#home-active').html('<div class="banner-active"><span class="ba-ic">' + ic('ticket') + '</span><div class="ba-t"><b>Active reservation: ' + esc(a.seatLabel) + '</b><span class="s">' + esc(a.locName) + ' · ' + fmtTime(a.startMin) + ' – ' + fmtTime(a.startMin + a.dur) + '</span></div>' +
      (a.status === 'held' ? (upcoming ? '<span class="badge s-held js-upcoming" data-id="' + a.id + '">Upcoming</span>' : '<span class="ba-time js-cd" data-id="' + a.id + '"><span class="js-cd-text">' + fmtClock(rem) + '</span></span>') : '<span class="badge s-checked-in">Checked in</span>') +
      '<a class="btn btn-primary" href="#/bookings">View</a></div>');
  }

  function renderDots() { $('.nav-dot').prop('hidden', !activeBooking()); }

  function renderAll() {
    renderDots(); renderHomeBanner(); renderBookingsView(); renderLocations();
    if (state.view === 'book') {
      renderBanner();
      if (state.step === 'confirm') renderConfirm();
      if (state.step === 'seats') { renderMap(); renderPanel(); }
    }
  }

  function updateCountdowns() {
    var becameReady = false;
    $('.js-upcoming').each(function () {
      var b = bById($(this).data('id'));
      if (b && b.status === 'held' && Date.now() >= tsOf(b.date, b.startMin)) becameReady = true;
    });
    if (becameReady) { renderAll(); return; }
    $('.js-cd').each(function () {
      var $c = $(this), b = bById($c.data('id'));
      if (!b || b.status !== 'held') return;
      if (Date.now() >= tsOf(b.date, b.startMin) && !$c.hasClass('js-live')) { renderAll(); return; }
      var rem = Math.max(0, b.holdUntil - Date.now());
      $c.find('.js-cd-text').text(fmtClock(rem));
      $c.find('.js-ring').css('stroke-dashoffset', RING * (1 - rem / (D.holdMinutes * 60000)));
      $c.toggleClass('low', rem < 180000);
    });
  }

  /* ------------------------------------------------------------- navigation */
  function showView(v) {
    state.view = v;
    $('.view').removeClass('active');
    $('#view-' + v).addClass('active');
    $('[data-nav]').removeClass('active').filter('[data-nav="' + v + '"]').addClass('active').attr('aria-current', 'page');
    $('[data-nav]').not('.active').removeAttr('aria-current');
    document.title = { home: 'StudySpace – Find Your Perfect Study Spot', book: 'Book a Spot – StudySpace', bookings: 'My Bookings – StudySpace' }[v];
    if (v === 'book') showStep(state.step === 'confirm' ? 'type' : state.step);
    else { if (v === 'home') state.pre = false; renderAll(); window.scrollTo({ top: 0 }); }
    updateCountdowns();
  }
  function route() {
    var h = (location.hash || '#/home').replace('#/', '');
    showView(['home', 'book', 'bookings'].indexOf(h) > -1 ? h : 'home');
  }
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  function chooseLocation(id) {
    var l = loc(id); if (!l) return;
    if (state.locId !== id) state.selected = null;
    state.locId = id;
    if (state.view === 'book' && state.step === 'location') {
      state.step = 'seats';                          // type already chosen, location supports it
    } else if (l.types.length === 1) {
      state.type = l.types[0]; state.step = 'seats'; // e.g. Computer Lab = single only
    } else {
      state.pre = true; state.step = 'type';         // from Home: ask single or group, keep this location
    }
    go('#/book');
  }

  /* ------------------------------------------------------------------ theme */
  function applyTheme(t) {
    $('html').attr('data-theme', t);
    $('#theme-toggle').attr('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    $('meta[name="theme-color"]').attr('content', t === 'dark' ? '#120e29' : '#1b1538');
  }

  /* ------------------------------------------------------------------ events */
  function bind() {
    $('#theme-toggle').on('click', function () {
      var t = $('html').attr('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(t);
      try { localStorage.setItem(K.theme, t); } catch (e) {}
    });
    $(window).on('hashchange', route);

    $(document).on('click', '[data-scroll]', function () {
      var $t = $($(this).data('scroll'));
      if ($t.length) $('html,body').animate({ scrollTop: $t.offset().top - 84 }, 450);
    });

    // location cards (home + booking)
    $(document).on('click', '.loc-card', function () { chooseLocation($(this).data('loc')); });
    $(document).on('keydown', '.loc-card', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chooseLocation($(this).data('loc')); }
    });

    // back button
    $('#book-back').on('click', function () {
      if (state.step === 'seats') showStep('location');
      else if (state.step === 'location') { state.locId = null; state.pre = false; showStep('type'); }
      else if (state.step === 'details') showStep('seats');
      else go('#/home');
    });

    // step 1: single or group
    $(document).on('click', '.type-card', function () {
      var t = $(this).data('type');
      if (state.type !== t) state.selected = null;
      state.type = t;
      var l = curLoc();
      if (l && !supports(l, t)) state.locId = null;
      if (state.pre && state.locId) { state.pre = false; showStep('seats'); }
      else { state.pre = false; showStep('location'); }
    });
    $(document).on('click', '[data-act="change-type"]', function () {
      state.pre = state.step === 'seats';
      showStep('type');
    });

    // date / time / duration
    $('#sel-date').on('change', function () { state.date = this.value; renderTimeOptions(); onTimeChanged(); });
    $('#sel-time').on('change', function () { state.start = parseInt(this.value, 10); onTimeChanged(); });
    $('#dur-chips').on('click', '.chip', function () {
      state.dur = parseInt($(this).data('dur'), 10);
      renderDurChips(); renderTimeOptions(); onTimeChanged();
    });
    function onTimeChanged() {
      var l = curLoc();
      if (state.selected) {
        var s = findSeat(l, state.selected);
        if (!s || seatStatus(l, s, state.date, state.start, state.dur) !== 'available') {
          toast('info', 'Seat released from selection', (s ? s.label : 'That seat') + ' is not free at the new time. Pick another.');
          state.selected = null;
        }
      }
      renderMap(); renderPanel();
    }

    // filters
    $('#filter-chips').on('click', '.chip', function () {
      var k = $(this).data('filter');
      state.filters[k] = !state.filters[k];
      afterFilter();
    });
    $('#filters-clear').on('click', function () {
      state.filters = { outlet: false, window: false, quiet: false, ac: false, comfy: false }; afterFilter();
    });
    function afterFilter() {
      var l = curLoc();
      if (state.selected) { var s = findSeat(l, state.selected); if (s && !seatMatches(s)) state.selected = null; }
      renderFilters(); renderMap(); renderPanel();
    }

    // seat selection
    $('#seat-map').on('click', '.seat', function () {
      var l = curLoc(), s = findSeat(l, $(this).data('seat'));
      var st = seatStatus(l, s, state.date, state.start, state.dur);
      if (st === 'occupied') { toast('error', s.label + ' is taken', 'It is occupied at this time. Pick a green seat.'); return; }
      if (st === 'unavailable') { toast('error', s.label + ' is out of service', 'This seat is temporarily unavailable.'); return; }
      if (st === 'mine') { toast('info', 'This is your reservation', 'You already booked ' + s.label + ' for this time.'); return; }
      if (!seatMatches(s)) { toast('info', 'Does not match your filters', s.label + ' is free but is missing a feature you selected.'); return; }
      state.selected = state.selected === s.id ? null : s.id;
      renderMap(); renderPanel();
      if (state.selected && window.matchMedia('(max-width: 960px)').matches) {
        $('html,body').animate({ scrollTop: $('#seat-panel').offset().top - 90 }, 350);
      }
    });

    // continue to details
    $(document).on('click', '#to-details', function () {
      if (activeBooking()) { toast('error', 'You already have a reservation', 'Cancel it in My Bookings to book another seat.'); return; }
      showStep('details');
    });
    $('#details-back').on('click', function () { showStep('seats'); });

    // form validation
    $('#in-name').on('blur', function () { setErr('name', validName(this.value)); }).on('input', function () { if ($(this).hasClass('invalid')) setErr('name', validName(this.value)); });
    $('#in-sid').on('blur', function () { setErr('sid', validSid(this.value)); }).on('input', function () { if ($(this).hasClass('invalid')) setErr('sid', validSid(this.value)); });
    $('#booking-form').on('submit', function (e) { e.preventDefault(); confirmBooking(); });

    // reservation actions
    $(document).on('click', '[data-act="cancel"]', function () { cancelBooking($(this).data('id')); });
    $(document).on('click', '[data-act="checkin"]', function () { checkIn($(this).data('id')); });
    $(document).on('click', '[data-act="new"]', function () { state.step = 'type'; state.type = null; state.locId = null; state.selected = null; });

    // history & reset
    $('#history-clear').on('click', function () {
      openModal({ title: 'Clear booking history?', text: 'Past reservations will be removed from this browser. Your active reservation is kept.', okText: 'Clear history', cancelText: 'Cancel', danger: true,
        onConfirm: function () { bookings = bookings.filter(function (b) { return b.status === 'held' || b.status === 'checked-in'; }); saveBookings(); renderAll(); toast('success', 'History cleared'); } });
    });
    $('#reset-demo').on('click', function () {
      openModal({ title: 'Reset demo data?', text: 'This removes all reservations and saved details from this browser and returns StudySpace to its starting state.', okText: 'Reset demo', cancelText: 'Cancel', danger: true,
        onConfirm: function () {
          bookings = []; store.del(K.bookings); store.del(K.profile);
          state.selected = null; state.lastBookingId = null; state.step = 'type'; state.type = null; state.locId = null; state.pre = false; $('#in-name, #in-sid').val('');
          toast('success', 'Demo data reset'); go('#/home'); renderAll();
        } });
    });

    // modal
    $('#modal-ok').on('click', function () { var cb = modalCb; closeModal(); if (cb) cb(); });
    $('#modal-cancel').on('click', closeModal);
    $('#modal').on('click', function (e) { if (e.target === this) closeModal(); });
    $(document).on('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').prop('hidden')) closeModal(); });
  }

  /* -------------------------------------------------------------------- init */
  $(function () {
    $('#hero-img').attr('src', D.heroImage);
    paintIcons();
    applyTheme($('html').attr('data-theme') || 'light');
    var slot = defaultSlot(); state.date = slot.date; state.start = slot.start;
    refreshStatuses();
    bind();
    route();
    setInterval(function () {
      if (refreshStatuses()) renderAll(); else updateCountdowns();
    }, 1000);
  });
})(jQuery);
