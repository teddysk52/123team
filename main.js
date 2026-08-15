/* ============================================================
   OneTwoThree — interactions, calendar, theme, EN/CS
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- events ----------------
     c: 0 = pink, 1 = purple, 2 = navy
     city: optional, shows under the name       */
  var EVENTS = [
    { start: '2026-09-24', end: '2026-09-25', name: 'Defence Technology Hackathon', city: '', c: 0 },
    { start: '2026-09-30', end: '2026-09-30', name: 'Innovation Day',               city: '', c: 1 },
    { start: '2026-10-09', end: '2026-10-10', name: 'Marketing Hackathon',          city: '', c: 2 },
    { start: '2026-10-17', end: '2026-10-19', name: 'G+SOŠ Rokycany Hackathon',     city: '', c: 0 },
    { start: '2026-11-05', end: '2026-11-07', name: 'Posvit si na budoucnost',      city: '', c: 1 },
    { start: '2026-11-13', end: '2026-11-14', name: 'Epic Tower Hackathon',         city: '', c: 2 }
  ];

  var COLORS = ['var(--pink)', 'var(--purple)', 'var(--navy)'];

  var MONTHS = {
    en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    cs: ['Leden','Únor','Březen','Duben','Květen','Červen','Červenec','Srpen','Září','Říjen','Listopad','Prosinec']
  };
  var MONTHS_SHORT = {
    en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    cs: ['ledna','února','března','dubna','května','června','července','srpna','září','října','listopadu','prosince']
  };
  var WEEKDAYS = {
    en: ['Mo','Tu','We','Th','Fr','Sa','Su'],
    cs: ['Po','Út','St','Čt','Pá','So','Ne']
  };

  /* ---------------- translations ---------------- */
  var I18N = {
    en: {
      'meta.title': 'OneTwoThree — one idea, two days, three people',
      'meta.desc': 'OneTwoThree — three people from Czechia building products under pressure. Hackathons are where we compete, startups are where we keep going.',
      'nav.skip': 'Skip to content',
      'nav.team': 'Team',
      'nav.builds': 'Builds',
      'nav.wins': 'Wins',
      'nav.photos': 'Photos',
      'nav.events': 'Events',
      'nav.contact': 'Contact',

      'hero.l1': 'One idea.',
      'hero.l2': 'Two days.',
      'hero.l3': 'Three people.',
      'hero.lead': 'Three people from Czechia building products under pressure. Hackathons are where we compete — startups are where we keep going.',
      'hero.cta1': 'See what we built',
      'hero.cta2': 'Invite us',

      'team.label': 'Core team',
      'crew.label': 'People we build with',
      'team.r1': 'Hustler',
      'team.r2': 'Hipster',
      'team.r3': 'Hacker',
      'team.r4': 'Pitch &amp; Story',
      'team.r5': 'Tech &amp; Pitch',
      'team.d1': 'Turns chaos into a pitch, keeps the clock moving and makes sure we actually ship.',
      'team.d2': 'Designs it so people want to touch it before they even know what it does.',
      'team.d3': 'Makes the demo work five minutes before the pitch.',
      'team.d4': 'Brainstorms the idea, then pitches it so the jury remembers it.',
      'team.d5': 'Brainstorms hard, builds the tech, then presents it like it was easy.',

      'builds.title': 'Selected builds.',
      'b.d1': 'Finds the best-lit way home — Dijkstra over open street-lighting data.',
      'b.d2': 'Helps Czech students pick the right school. Pitched at Startupuj — 3rd place.',
      'b.d3': 'A trophy you configure in the browser and 3D-print. Built at PrintHack.',
      'b.d4': 'A game built in Godot, playable in the browser.',
      'b.d5': 'Another Godot game, shipped on itch.io.',
      'b.more': "More on Ivan's site",

      'wins.t1': 'hackathons.',
      'wins.t2': 'awards.',
      'wins.n4': 'Open Data Hackathon — Pilsen Region',
      'wins.n9': 'Startupuj — Final',
      'wins.a1': 'Best technical implementation',
      'wins.a2': 'Best Gemini API usage',
      'wins.a3': 'Best hardware usage',
      'wins.a4': 'Two categories — gold and bronze',
      'wins.p1': '1st place',
      'wins.p2': '2nd place',
      'wins.p3': '3rd place',
      'wins.p13': '1st &amp; 3rd place',
      'wins.p4': 'Special award',
      'wins.all': 'View all 13 awards',
      'wins.less': 'Show less',

      'g.p1': '1st place',
      'g.p3': '3rd place',
      'g.p4': 'Special award',
      'g.trophy': 'The trophy',
      'g.jury': 'Pitching to the jury',
      'g.stage': 'On stage',
      'g.pitch': 'Startupuj · pitch',

      'ev.title': 'Where to find us next.',
      'ev.next': 'Next up',
      'ev.past': 'Done',

      'cta.title': 'Got a hackathon, a startup<br>or a slightly stupid idea?',
      'cta.btn1': 'Invite the team',
      'cta.btn2': 'Follow on Instagram',

      'footer.made': 'Made in Czechia'
    },

    cs: {
      'meta.title': 'OneTwoThree — jeden nápad, dva dny, tři lidi',
      'meta.desc': 'OneTwoThree — tři lidi z Česka, kteří staví produkty pod tlakem. Na hackathonech soutěžíme, ve startupech pokračujeme.',
      'nav.skip': 'Přejít na obsah',
      'nav.team': 'Tým',
      'nav.builds': 'Projekty',
      'nav.wins': 'Úspěchy',
      'nav.photos': 'Fotky',
      'nav.events': 'Akce',
      'nav.contact': 'Kontakt',

      'hero.l1': 'Jeden nápad.',
      'hero.l2': 'Dva dny.',
      'hero.l3': 'Tři lidi.',
      'hero.lead': 'Tři lidi z Česka, kteří staví produkty pod tlakem. Na hackathonech soutěžíme — ve startupech pokračujeme.',
      'hero.cta1': 'Co jsme postavili',
      'hero.cta2': 'Pozvi nás',

      'team.label': 'Jádro týmu',
      'crew.label': 'Lidi, se kterými stavíme',
      'team.r1': 'Hustler',
      'team.r2': 'Hipster',
      'team.r3': 'Hacker',
      'team.r4': 'Pitch &amp; Story',
      'team.r5': 'Tech &amp; Pitch',
      'team.d1': 'Z chaosu udělá pitch, hlídá čas a dotáhne to, aby se fakt odevzdalo.',
      'team.d2': 'Navrhne to tak, že si na to lidi chtějí sáhnout dřív, než pochopí, co to dělá.',
      'team.d3': 'Rozjede demo pět minut před pitchem.',
      'team.d4': 'Vymyslí nápad a odprezentuje ho tak, že si ho porota pamatuje.',
      'team.d5': 'Brainstormuje naplno, postaví techniku a pak to podá, jako by nic.',

      'builds.title': 'Vybrané projekty.',
      'b.d1': 'Najde nejlépe osvětlenou cestu domů — Dijkstra nad otevřenými daty o osvětlení.',
      'b.d2': 'Pomáhá studentům vybrat správnou školu. Pitchováno na Startupuj — 3. místo.',
      'b.d3': 'Trofej, kterou si naklikáš v prohlížeči a vytiskneš na 3D tiskárně. Vzniklo na PrintHacku.',
      'b.d4': 'Hra postavená v Godotu, hratelná v prohlížeči.',
      'b.d5': 'Další hra v Godotu, vydaná na itch.io.',
      'b.more': 'Víc na Ivanově webu',

      'wins.t1': 'hackathonů.',
      'wins.t2': 'ocenění.',
      'wins.n4': 'Hackathon otevřených dat — Plzeňský kraj',
      'wins.n9': 'Startupuj — finále',
      'wins.a1': 'Nejlepší technické provedení',
      'wins.a2': 'Nejlepší využití Gemini API',
      'wins.a3': 'Nejlepší využití hardwaru',
      'wins.a4': 'Dvě kategorie — zlato a bronz',
      'wins.p1': '1. místo',
      'wins.p2': '2. místo',
      'wins.p3': '3. místo',
      'wins.p13': '1. a 3. místo',
      'wins.p4': 'Speciální cena',
      'wins.all': 'Zobrazit všech 13 ocenění',
      'wins.less': 'Skrýt',

      'g.p1': '1. místo',
      'g.p3': '3. místo',
      'g.p4': 'Speciální cena',
      'g.trophy': 'Trofej',
      'g.jury': 'Pitch před porotou',
      'g.stage': 'Na pódiu',
      'g.pitch': 'Startupuj · pitch',

      'ev.title': 'Kde nás potkáte.',
      'ev.next': 'Nejbližší',
      'ev.past': 'Proběhlo',

      'cta.title': 'Máš hackathon, startup<br>nebo lehce blbý nápad?',
      'cta.btn1': 'Pozvi tým',
      'cta.btn2': 'Sleduj na Instagramu',

      'footer.made': 'Vyrobeno v Česku'
    }
  };

  var LANG_KEY = '123team.lang';
  var THEME_KEY = '123team.theme';

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#000000');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  function initialTheme() {
    var saved;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved === 'light' || saved === 'dark') return saved;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  }

  applyTheme(initialTheme());

  document.getElementById('themeBtn').addEventListener('click', function () {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });

  /* ---------------- dates ---------------- */
  function toDate(s) {
    var p = s.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function today0() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function rangeLabel(ev, lang) {
    var a = toDate(ev.start), b = toDate(ev.end);
    var m = MONTHS_SHORT[lang][b.getMonth()];

    if (lang === 'cs') {
      return a.getTime() === b.getTime()
        ? a.getDate() + '. ' + m
        : a.getDate() + '.–' + b.getDate() + '. ' + m;
    }
    return a.getTime() === b.getTime()
      ? a.getDate() + ' ' + m
      : a.getDate() + '–' + b.getDate() + ' ' + m;
  }

  /* ---------------- calendar ---------------- */
  var calEl = document.getElementById('cal');
  var listEl = document.getElementById('eventList');

  function renderCalendar(lang) {
    var t = today0();
    var months = [];

    EVENTS.forEach(function (ev) {
      var d = toDate(ev.start);
      var key = d.getFullYear() + '-' + d.getMonth();
      if (months.indexOf(key) === -1) months.push(key);
    });
    months.sort(function (a, b) {
      var x = a.split('-'), y = b.split('-');
      return (+x[0] * 12 + +x[1]) - (+y[0] * 12 + +y[1]);
    });

    calEl.innerHTML = '';

    months.forEach(function (key) {
      var parts = key.split('-'), year = +parts[0], month = +parts[1];

      var box = document.createElement('div');
      box.className = 'cal__month';

      var head = document.createElement('div');
      head.className = 'cal__title';
      head.innerHTML = '<b></b><i>' + year + '</i>';
      head.querySelector('b').textContent = MONTHS[lang][month];
      box.appendChild(head);

      var grid = document.createElement('div');
      grid.className = 'cal__grid';

      WEEKDAYS[lang].forEach(function (w) {
        var el = document.createElement('span');
        el.className = 'cal__wd';
        el.textContent = w;
        grid.appendChild(el);
      });

      var lead = (new Date(year, month, 1).getDay() + 6) % 7;   /* week starts Monday */
      var total = new Date(year, month + 1, 0).getDate();

      for (var i = 0; i < lead; i++) {
        var blank = document.createElement('span');
        blank.className = 'cal__day is-empty';
        grid.appendChild(blank);
      }

      for (var day = 1; day <= total; day++) {
        var date = new Date(year, month, day);
        var cell = document.createElement('span');
        cell.className = 'cal__day';
        cell.textContent = day;

        EVENTS.forEach(function (ev, idx) {
          if (date >= toDate(ev.start) && date <= toDate(ev.end)) {
            cell.classList.add('is-ev');
            cell.style.setProperty('--c', COLORS[ev.c]);
            cell.setAttribute('data-ev', idx);
            cell.title = ev.name;
          }
        });

        if (date.getTime() === t.getTime()) cell.classList.add('is-today');
        if (date < t) cell.classList.add('is-past');

        grid.appendChild(cell);
      }

      box.appendChild(grid);
      calEl.appendChild(box);
    });
  }

  function renderEventList(lang) {
    var dict = I18N[lang];
    var t = today0();
    var nextFound = false;

    listEl.innerHTML = '';

    EVENTS.forEach(function (ev, idx) {
      var past = toDate(ev.end) < t;
      var li = document.createElement('li');
      li.className = 'event' + (past ? ' is-past' : '');
      li.setAttribute('data-ev', idx);

      var tag = '';
      if (past) {
        tag = dict['ev.past'];
      } else if (!nextFound) {
        nextFound = true;
        li.classList.add('is-next');
        tag = dict['ev.next'];
      }

      li.innerHTML =
        '<span class="event__dot" style="--c:' + COLORS[ev.c] + '"></span>' +
        '<span class="event__date"></span>' +
        '<span class="event__body"><span class="event__name"></span>' +
          (ev.city ? '<span class="event__city"></span>' : '') +
        '</span>' +
        '<span class="event__tag"></span>';

      li.querySelector('.event__date').textContent = rangeLabel(ev, lang);
      li.querySelector('.event__name').textContent = ev.name;
      if (ev.city) li.querySelector('.event__city').textContent = ev.city;
      li.querySelector('.event__tag').textContent = tag;

      li.addEventListener('mouseenter', function () { highlight(idx, true); });
      li.addEventListener('mouseleave', function () { highlight(idx, false); });

      listEl.appendChild(li);
    });
  }

  function highlight(idx, on) {
    calEl.querySelectorAll('[data-ev="' + idx + '"]').forEach(function (cell) {
      cell.classList.toggle('is-hl', on);
    });
  }

  /* ---------------- language ---------------- */
  var winToggle = document.getElementById('winToggle');
  var winList = document.getElementById('winList');

  function syncWinToggle(dict) {
    var open = winList.classList.contains('is-open');
    winToggle.querySelector('span').textContent = open ? dict['wins.less'] : dict['wins.all'];
    winToggle.setAttribute('aria-expanded', String(open));
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = dict[el.getAttribute('data-i18n')];
      if (val === undefined) return;

      if (el.tagName === 'TITLE') {
        document.title = val;
      } else if (el.tagName === 'META') {
        el.setAttribute('content', val);
      } else if (val.indexOf('<') !== -1 || val.indexOf('&') !== -1) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    renderCalendar(lang);
    renderEventList(lang);
    syncWinToggle(dict);

    document.documentElement.lang = lang;
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      b.classList.toggle('is-on', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    return dict;
  }

  function initialLang() {
    var saved;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved && I18N[saved]) return saved;
    return (navigator.language || '').toLowerCase().indexOf('cs') === 0 ? 'cs' : 'en';
  }

  var currentDict = applyLang(initialLang());

  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () { currentDict = applyLang(btn.dataset.lang); });
  });

  /* ---------------- wins: show all ---------------- */
  winToggle.addEventListener('click', function () {
    winList.classList.toggle('is-open');
    syncWinToggle(currentDict);
  });

  /* ---------------- sticky header ---------------- */
  var header = document.getElementById('header');
  var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- mobile nav ---------------- */
  var burger = document.querySelector('.burger');
  var mobileNav = document.getElementById('mobileNav');

  function closeNav() {
    mobileNav.classList.remove('is-open');
    mobileNav.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
  }

  burger.addEventListener('click', function () {
    if (burger.getAttribute('aria-expanded') === 'true') {
      closeNav();
    } else {
      mobileNav.hidden = false;
      mobileNav.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
    }
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  /* ---------------- team photo flip ---------------- */
  document.querySelectorAll('.person__photo').forEach(function (btn) {
    if (btn.tagName !== 'BUTTON') return;
    btn.addEventListener('click', function () { btn.classList.toggle('is-flipped'); });
  });

  /* ---------------- photo lightbox ---------------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('.lb__img');
  var lbCap = lb.querySelector('.lb__cap');
  var lbIndex = 0;

  function lbShow(i) {
    lbIndex = (i + shots.length) % shots.length;
    var shot = shots[lbIndex];
    lbImg.src = shot.getAttribute('data-src');
    lbImg.alt = shot.querySelector('img').alt;
    lbCap.textContent = shot.querySelector('.shot__cap b').textContent +
                        ' — ' + shot.querySelector('.shot__cap i').textContent;
  }

  function lbOpen(i) {
    lbShow(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb__close').focus();
  }

  function lbClose() {
    lb.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  shots.forEach(function (shot, i) {
    shot.addEventListener('click', function () { lbOpen(i); });
  });

  lb.querySelector('.lb__close').addEventListener('click', lbClose);
  lb.querySelector('.lb__nav--prev').addEventListener('click', function () { lbShow(lbIndex - 1); });
  lb.querySelector('.lb__nav--next').addEventListener('click', function () { lbShow(lbIndex + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
  });

  /* ---------------- counters ---------------- */
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el) {
    var to = parseInt(el.getAttribute('data-to'), 10);
    if (isNaN(to) || reduced) return;
    var start = null, dur = 1100;
    el.textContent = '0';
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- scroll reveal ---------------- */
  var items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        entry.target.querySelectorAll('.count').forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- year ---------------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
