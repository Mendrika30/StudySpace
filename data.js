/* ==========================================================================
   StudySpace – sample data
   All seat layouts and availability are SIMULATED sample data for a
   university HCI prototype. Nothing here comes from a real campus system.

   Each location lists the study types it supports: 'single' and/or 'group'.
   Grid legend (one character = one cell on the seat map)
     S  single seat          s  single seat, out of service
     G  group table          g  group table, out of service
     .  empty space (aisle, walkway)
   ========================================================================== */
(function (w) {
  var UNSPLASH = function (id) {
    return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=1200&q=70';
  };

  w.SS_DATA = {
    openMin: 7 * 60,        // 07:00
    closeMin: 21 * 60,      // 21:00
    holdMinutes: 20,        // temporary reservation countdown
    heroImage: UNSPLASH('1521587760476-6c12a4b040da'),

    locations: [
      {
        id: 'library',
        name: 'University Library',
        short: 'A bright reading hall with long tables, tall windows and a few group tables.',
        zone: 'Zone A',
        types: ['single', 'group'],
        img: UNSPLASH('1481627834876-b7833e8f5570'),
        grad: 'linear-gradient(135deg,#5b3df5,#3b82f6)',
        tags: ['Windows', 'Power outlets', 'Air-conditioned'],
        topBar: { label: 'Window', icon: 'window' },
        entrance: 'left',
        occupancy: 0.2,
        grid: [
          'SSSS.SSSS',
          'SSSS.SSsS',
          'SSsS.SSSS',
          'SSSS.SSSS',
          '.G..G..G.'
        ],
        capacity: function () { return 6; },
        feat: function (r, c) {
          return {
            window: r === 0,
            outlet: [0, 3, 5, 8].indexOf(c) > -1 || r === 4,
            quiet: c >= 5,
            ac: true,
            comfy: r % 2 === 1
          };
        }
      },
      {
        id: 'lounge',
        name: 'Student Lounge',
        short: 'Relaxed sofas and shared tables for casual studying and teamwork.',
        zone: 'Zone B',
        types: ['single', 'group'],
        img: UNSPLASH('1522071820081-009f0129c71c'),
        grad: 'linear-gradient(135deg,#7c3aed,#ec4899)',
        tags: ['Comfortable', 'Group friendly', 'Air-conditioned'],
        topBar: { label: 'Coffee counter', icon: 'coffee' },
        entrance: 'bottom',
        occupancy: 0.22,
        grid: [
          'GG....GG',
          'GG....Gg',
          '.SS..SS.',
          'SSS..SSS'
        ],
        feat: function (r, c, ch) {
          return {
            window: c === 0 || c === 7,
            outlet: ch === 'G' || c % 2 === 1,
            quiet: false,
            ac: true,
            comfy: true
          };
        }
      },
      {
        id: 'lab',
        name: 'Computer Lab',
        short: 'Workstations with fast internet, sockets at every desk and cool air.',
        zone: 'Zone C',
        types: ['single'],
        img: UNSPLASH('1498050108023-c5249f4df085'),
        grad: 'linear-gradient(135deg,#2563eb,#06b6d4)',
        tags: ['Power outlets', 'Fast Wi-Fi', 'Air-conditioned'],
        topBar: { label: 'Instructor screen', icon: 'monitor' },
        entrance: 'bottom',
        occupancy: 0.24,
        grid: [
          'SSSS.SSSS',
          'SSSS.SSSS',
          'SSsS.SSSS',
          'SSSS.SsSS'
        ],
        feat: function (r, c) {
          return {
            window: c === 8,
            outlet: true,
            quiet: r >= 2,
            ac: true,
            comfy: r === 3
          };
        }
      },
      {
        id: 'outdoor',
        name: 'Outdoor Study Area',
        short: 'Garden tables under the trees. Fresh air and natural light.',
        zone: 'Zone D',
        types: ['single', 'group'],
        img: UNSPLASH('1562774053-701939374585'),
        grad: 'linear-gradient(135deg,#16a34a,#3b82f6)',
        tags: ['Fresh air', 'Group tables', 'Open-air'],
        topBar: { label: 'Garden view', icon: 'tree' },
        entrance: 'bottom',
        occupancy: 0.16,
        grid: [
          'S.S.S.S',
          '.G...G.',
          'S.S.S.S',
          '.G.g.G.'
        ],
        capacity: function () { return 4; },
        feat: function (r, c, ch) {
          return {
            window: false,
            outlet: r === 2 || ch === 'G',
            quiet: false,
            ac: false,
            comfy: false
          };
        }
      },
      {
        id: 'room1',
        name: 'Study Room 1',
        short: 'A glass-walled room with six tables, a whiteboard and a wall screen.',
        zone: 'Zone E',
        types: ['group'],
        img: UNSPLASH('1522202176988-66273c2fd55f'),
        grad: 'linear-gradient(135deg,#6d28d9,#2563eb)',
        tags: ['Whiteboard', 'Tables for 4–6', 'Air-conditioned'],
        topBar: { label: 'Whiteboard wall', icon: 'monitor' },
        entrance: 'bottom',
        occupancy: 0.22,
        naming: 'table',
        cellSize: 'lg',
        grid: [
          'GGG',
          'GGG'
        ],
        capacity: function (r, c) { return [[4, 4, 6], [4, 6, 6]][r][c]; },
        feat: function (r, c) {
          return { window: r === 0, outlet: true, quiet: true, ac: true, comfy: c % 2 === 0 };
        }
      },
      {
        id: 'room2',
        name: 'Study Room 2',
        short: 'A larger discussion room with big tables for project teams of 6–10.',
        zone: 'Zone F',
        types: ['group'],
        img: UNSPLASH('1517048676732-d65bc937f952'),
        grad: 'linear-gradient(135deg,#4338ca,#8b5cf6)',
        tags: ['Wall screen', 'Tables for 6–10', 'Air-conditioned'],
        topBar: { label: 'Wall screen', icon: 'monitor' },
        entrance: 'bottom',
        occupancy: 0.2,
        naming: 'table',
        cellSize: 'lg',
        grid: [
          'GG',
          'GG',
          'Gg'
        ],
        capacity: function (r, c) { return [[8, 8], [10, 8], [10, 6]][r][c]; },
        feat: function (r, c) {
          return { window: c === 0, outlet: true, quiet: false, ac: true, comfy: r === 2 };
        }
      }
    ]
  };
})(window);
