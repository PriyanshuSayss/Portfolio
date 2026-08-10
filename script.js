/* ═══════════════════════════════════════════
   INITIALIZATION
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initCardReveal();
  initTypedText();
  initClock();
  initTerminal();
  initTilt();
  initMobileNav();
  injectTiltGlows();

  // New Interactive Features
  initThemeSwitcher();
  initTechFilter();
  initProjectModals();
  initCommandPalette();
  initQuickMessage();
});


/* ═══════════════════════════════════════════
   CARD REVEAL
   ═══════════════════════════════════════════ */
function initCardReveal() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 70}ms`;
    card.style.transitionDuration = '0.6s';
  });

  requestAnimationFrame(() => {
    setTimeout(() => {
      cards.forEach(card => card.classList.add('visible'));
    }, 100);
  });
}


/* ═══════════════════════════════════════════
   TYPED TEXT
   ═══════════════════════════════════════════ */
function initTypedText() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'pursuing MCA @ Lovely Professional Univ',
    'building AI-powered platforms',
    'crafting React & Angular web apps',
    'certified in Node.js Backend Dev',
    'published researcher in AI waste tech',
  ];

  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) {
        deleting = true;
        return setTimeout(tick, 2200);
      }
      return setTimeout(tick, 50 + Math.random() * 35);
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        return setTimeout(tick, 350);
      }
      return setTimeout(tick, 25);
    }
  }

  setTimeout(tick, 1000);
}


/* ═══════════════════════════════════════════
   LIVE CLOCK
   ═══════════════════════════════════════════ */
function initClock() {
  const timeEl = document.getElementById('clock-time');
  const dateEl = document.getElementById('clock-date');
  if (!timeEl || !dateEl) return;

  function update() {
    const now = new Date();
    const opts = { timeZone: 'Asia/Kolkata' };

    timeEl.textContent = now.toLocaleTimeString('en-IN', {
      ...opts, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });

    dateEl.textContent = now.toLocaleDateString('en-IN', {
      ...opts, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    });
  }

  update();
  setInterval(update, 1000);
}


/* ═══════════════════════════════════════════
   INTERACTIVE TERMINAL
   ═══════════════════════════════════════════ */
function initTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const body = document.getElementById('terminal-body');
  if (!input || !output) return;

  const history = [];
  let histIdx = -1;

  const commands = {
    help: () => [
      '<span class="term-accent">Available commands:</span>',
      '  <span class="term-cyan">whoami</span>      — bio & status',
      '  <span class="term-cyan">skills</span>      — tech stack summary',
      '  <span class="term-cyan">projects</span>    — list 5 major projects',
      '  <span class="term-cyan">education</span>   — MCA, BCA & certs',
      '  <span class="term-cyan">theme</span>       — change theme color',
      '  <span class="term-cyan">contact</span>     — phone, email & socials',
      '  <span class="term-cyan">clear</span>       — reset console',
      '  <span class="term-cyan">secret</span>      — 🤫 hidden command',
      '',
    ],

    whoami: () => [
      '<span class="term-accent">Priyanshu Verma</span>',
      'Software Engineer | MCA Student @ Lovely Professional University',
      '',
      'Specializing in React.js, Angular, TypeScript, Node.js & AI/ML concepts.',
      'Published researcher in AI-driven waste management.',
      '',
    ],

    skills: () => [
      '<span class="term-accent">// Frontend:</span> React.js, Angular, TypeScript, RxJS, Tailwind, HTML5, CSS3',
      '<span class="term-accent">// Backend:</span>  Node.js (LinkedIn Certified), REST APIs, Express concepts',
      '<span class="term-accent">// Database:</span> MongoDB, MySQL, IndexedDB, localStorage',
      '<span class="term-accent">// Core:</span>     C++, C, Git, GitHub, Vite',
      '',
    ],

    projects: () => [
      '<span class="term-accent">1. Smart Waste Hub</span> (React, TS, AI/ML) — Published Research',
      '<span class="term-accent">2. Price Tracker</span> (Angular, RxJS) — Real-time price monitoring',
      '<span class="term-accent">3. MONK</span> (JS, MongoDB, iTunes API) — Dark glassmorphism music app',
      '<span class="term-accent">4. AgriTech Store</span> (React.js) — Smart agricultural e-commerce',
      '<span class="term-accent">5. Hostel Manager</span> (HTML, CSS, JS) — Operations automation',
      '',
    ],

    education: () => [
      '🎓 <span class="term-accent">MCA</span> — Lovely Professional University (2025–Present)',
      '🎓 <span class="term-green">BCA</span> — LPU, CGPA 8.00 (2023–2025)',
      '📜 Node.js Backend Certificate (LinkedIn Learning)',
      '📜 AI Crash Course (Udemy) & C Programming (Coursera)',
      '',
    ],

    theme: () => [
      'Available themes: <span class="term-cyan">gold</span>, <span class="term-cyan">cyan</span>, <span class="term-cyan">green</span>, <span class="term-cyan">purple</span>',
      'Use the topbar color dots to switch instantly!',
      '',
    ],

    contact: () => [
      '📧 Email: priyanshutu1520@gmail.com',
      '📱 Phone: +91-8171176263',
      '🔗 LinkedIn: linkedin.com/in/priyanshuverma7',
      '🐙 GitHub: github.com/PriyanshuSayss',
      '',
    ],

    secret: () => [
      '🚀 <span class="term-accent">SYSTEM STATUS: ALL SYSTEMS GO</span>',
      'Ready to contribute to production-grade software teams.',
      'Drop an email to schedule an interview! ☕',
      '',
    ],

    clear: () => 'CLEAR',
  };

  function addLines(lines) {
    for (const line of lines) {
      const p = document.createElement('p');
      p.className = 'term-line';
      p.innerHTML = line || '&nbsp;';
      output.appendChild(p);
    }
    output.scrollTop = output.scrollHeight;
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value.trim();
      if (val) {
        history.unshift(val);
        histIdx = -1;
        const echo = document.createElement('p');
        echo.className = 'term-line';
        echo.innerHTML = `<span class="term-accent">➜</span> <span class="term-cyan">~</span> ${escapeHtml(val)}`;
        output.appendChild(echo);

        const cmd = val.toLowerCase();
        if (commands[cmd]) {
          const res = commands[cmd]();
          if (res === 'CLEAR') output.innerHTML = '';
          else addLines(res);
        } else {
          addLines([
            `<span class="term-red">command not found:</span> ${escapeHtml(val)}`,
            `<span class="term-muted">Type</span> <span class="term-cmd">help</span> <span class="term-muted">for available commands.</span>`,
            '',
          ]);
        }
      }
      input.value = '';
    }
  });

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  body.addEventListener('click', () => input.focus());
}


/* ═══════════════════════════════════════════
   3D TILT EFFECT
   ═══════════════════════════════════════════ */
function initTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;

      const rotY = ((x - midX) / midX) * 4;
      const rotX = ((midY - y) / midY) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.01)`;

      const glow = card.querySelector('.tilt-glow');
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, var(--accent-glow) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glow = card.querySelector('.tilt-glow');
      if (glow) glow.style.opacity = '0';
    });
  });
}

function injectTiltGlows() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    const glow = document.createElement('div');
    glow.className = 'tilt-glow';
    card.prepend(glow);
  });
}


/* ═══════════════════════════════════════════
   THEME SWITCHER
   ═══════════════════════════════════════════ */
function initThemeSwitcher() {
  const dots = document.querySelectorAll('.theme-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const theme = dot.dataset.setTheme;
      document.body.setAttribute('data-theme', theme);
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
}


/* ═══════════════════════════════════════════
   TECH STACK FILTERING
   ═══════════════════════════════════════════ */
function initTechFilter() {
  const pills = document.querySelectorAll('#tech-cloud .tech-pill');
  const projItems = document.querySelectorAll('.proj-item');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;

      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      projItems.forEach(item => {
        const tags = item.dataset.tags || '';
        if (filter === 'all' || tags.toLowerCase().includes(filter.toLowerCase())) {
          item.classList.remove('dimmed');
          item.classList.add('highlighted');
          setTimeout(() => item.classList.remove('highlighted'), 1500);
        } else {
          item.classList.add('dimmed');
        }
      });
    });
  });
}


/* ═══════════════════════════════════════════
   PROJECT INTERACTIVE MODALS & PREVIEWS
   ═══════════════════════════════════════════ */
const projectData = {
  smartwaste: {
    title: 'Smart Waste Hub',
    subtitle: 'AI-Driven Waste Segregation System (April 2026)',
    tags: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'AI/ML Concepts'],
    description: `
      <p>Engineered an AI-powered waste management platform featuring automated waste segregation, real-time compliance scoring, and geotagged reporting.</p>
      <ul style="margin: 10px 0 15px 20px; color: var(--text-secondary); font-size: 0.88rem;">
        <li>Architected role-based dashboards for admins and end-users with gamified engagement mechanisms.</li>
        <li>Applied AI/ML classification concepts for automated waste categorization, reducing manual intervention.</li>
        <li><strong>Research Paper:</strong> Selected and presented at a national Research Conclave (April 2026).</li>
      </ul>
    `,
    demoWidget: `
      <div class="demo-widget">
        <h5>🤖 Live Interactive AI Classifier Demo</h5>
        <p style="font-size:0.8rem; color:var(--text-secondary);">Click a sample waste item to run simulated AI classification:</p>
        <div class="interactive-waste-sim">
          <button class="sim-btn" data-item="Plastic Bottle">🍾 Plastic Bottle</button>
          <button class="sim-btn" data-item="Apple Core">🍎 Apple Core</button>
          <button class="sim-btn" data-item="Battery">🔋 Lithium Battery</button>
          <button class="sim-btn" data-item="Cardboard Box">📦 Cardboard Box</button>
        </div>
        <div id="ai-result" style="margin-top:12px; font-family:var(--font-mono); font-size:0.8rem; padding:10px; background:rgba(0,0,0,0.4); border-radius:6px; min-height:45px;">
          <span style="color:var(--text-muted);">Select an item above to inspect AI confidence...</span>
        </div>
      </div>
    `,
  },
  pricetracker: {
    title: 'Price Tracking Web Application',
    subtitle: 'Real-Time Ticket Price Monitor (November 2025)',
    tags: ['Angular', 'TypeScript', 'RxJS', 'REST APIs', 'HTML5', 'CSS3'],
    description: `
      <p>Developed a real-time ticket price tracking system using Angular and TypeScript, enabling users to monitor dynamic price fluctuations with zero page reloads.</p>
      <ul style="margin: 10px 0 15px 20px; color: var(--text-secondary); font-size: 0.88rem;">
        <li>Integrated third-party REST APIs and leveraged Angular services and RxJS observables.</li>
        <li>Implemented reactive routing and dynamic chart visualization for asynchronous data streams.</li>
      </ul>
    `,
    demoWidget: `
      <div class="demo-widget">
        <h5>📈 Price Tracker Live Simulation</h5>
        <div style="display:flex; justify-content:space-between; align-items:center; font-family:var(--font-mono); font-size:0.85rem; margin-top:8px;">
          <span>Flight: DEL ✈️ BOM</span>
          <span id="live-price" style="color:var(--green); font-weight:bold;">₹ 4,850</span>
        </div>
        <div style="margin-top:10px; height:60px; background:rgba(0,0,0,0.4); border-radius:6px; display:flex; align-items:flex-end; gap:6px; padding:8px;" id="chart-bars">
          <div style="height:40%; flex:1; background:var(--accent); border-radius:3px;"></div>
          <div style="height:65%; flex:1; background:var(--accent); border-radius:3px;"></div>
          <div style="height:90%; flex:1; background:var(--red); border-radius:3px;"></div>
          <div style="height:35%; flex:1; background:var(--green); border-radius:3px;"></div>
        </div>
        <button class="sim-btn" id="simulate-price-btn" style="margin-top:10px; width:100%;">Fetch Live Async Update (RxJS Stream)</button>
      </div>
    `,
  },
  monk: {
    title: 'MONK – Music Streaming Platform',
    subtitle: 'Dark Glassmorphism Audio Platform (2025)',
    tags: ['HTML5', 'Vanilla JavaScript', 'CSS3', 'MongoDB', 'localStorage', 'Apple iTunes API'],
    description: `
      <p>Full-featured music platform with dark UI glassmorphism overlays, streaming 30-second high-quality previews from Apple iTunes API.</p>
      <ul style="margin: 10px 0 15px 20px; color: var(--text-secondary); font-size: 0.88rem;">
        <li>Implemented local MP3 upload support with custom cover art, storing audio files in MongoDB.</li>
        <li>Advanced controls: Shuffle, Repeat (All/One), Up Next queue, and horizontally scrolling listen history (top 20 tracks).</li>
      </ul>
    `,
    demoWidget: `
      <div class="demo-widget">
        <h5>🎵 MONK Player Audio Preview</h5>
        <div style="display:flex; align-items:center; gap:12px; margin-top:8px;">
          <div style="width:45px; height:45px; border-radius:8px; background:var(--accent); display:flex; align-items:center; justify-content:center; font-weight:bold; color:#000;">🎧</div>
          <div>
            <div style="font-weight:600; font-size:0.85rem;">Chill Lo-Fi Beat</div>
            <div style="font-size:0.75rem; color:var(--text-secondary);">MONK Audio Engine Sample</div>
          </div>
        </div>
        <div style="margin-top:12px; display:flex; gap:8px;">
          <button class="sim-btn" id="play-sample-btn">▶️ Play Preview</button>
          <button class="sim-btn" id="pause-sample-btn">⏸️ Pause</button>
        </div>
      </div>
    `,
  },
  agritech: {
    title: 'Smart Agricultural Technology E-Commerce',
    subtitle: 'AgriTech Digital Platform (April 2025)',
    tags: ['React.js', 'React Router', 'HTML5', 'CSS3', 'JavaScript'],
    description: `
      <p>Responsive e-commerce platform built in React.js to showcase smart agricultural tools, improving digital accessibility for farmers and buyers.</p>
      <ul style="margin: 10px 0 15px 20px; color: var(--text-secondary); font-size: 0.88rem;">
        <li>Dynamic product listings with client-side filtering & search.</li>
        <li>Client-side navigation with React Router.</li>
      </ul>
    `,
    demoWidget: `
      <div class="demo-widget">
        <h5>🌱 Featured Product Catalog Preview</h5>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px;">
          <div style="padding:10px; background:rgba(0,0,0,0.4); border-radius:6px; font-size:0.8rem;">
            <strong>Soil Moisture Sensor</strong>
            <div style="color:var(--green); font-weight:bold; margin-top:4px;">₹ 1,299</div>
          </div>
          <div style="padding:10px; background:rgba(0,0,0,0.4); border-radius:6px; font-size:0.8rem;">
            <strong>Solar Irrigation Controller</strong>
            <div style="color:var(--green); font-weight:bold; margin-top:4px;">₹ 8,499</div>
          </div>
        </div>
      </div>
    `,
  },
  hostel: {
    title: 'Hostel Management System',
    subtitle: 'Operations Automation Tool (November 2024)',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    description: `
      <p>Web-based hostel operations application automating room allocation, fee tracking, and maintenance issue tracking via a clean admin dashboard.</p>
    `,
    demoWidget: `
      <div class="demo-widget">
        <h5>🏢 Room Allocation Widget Demo</h5>
        <div style="font-size:0.8rem; margin-top:6px; color:var(--text-secondary);">
          Available Rooms: <span style="color:var(--green); font-weight:bold;">12 / 100</span>
        </div>
        <button class="sim-btn" id="allocate-room-btn" style="margin-top:10px;">Allocate Next Room</button>
        <div id="allocation-msg" style="font-size:0.78rem; margin-top:6px; color:var(--accent);"></div>
      </div>
    `,
  },
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');
  const projItems = document.querySelectorAll('.proj-item');

  projItems.forEach(item => {
    item.addEventListener('click', () => {
      const pid = item.dataset.projectId;
      const data = projectData[pid];
      if (!data) return;

      modalContent.innerHTML = `
        <h3 class="modal-heading">${data.title}</h3>
        <p class="modal-sub">${data.subtitle}</p>
        <div class="proj-tags" style="margin-bottom:15px;">
          ${data.tags.map(t => `<span>${t}</span>`).join('')}
        </div>
        ${data.description}
        ${data.demoWidget}
      `;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      attachDemoListeners(pid);
      lucide.createIcons();
    });
  });

  modalClose.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

function closeModal(m) {
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
}

function attachDemoListeners(pid) {
  if (pid === 'smartwaste') {
    const btns = document.querySelectorAll('.sim-btn[data-item]');
    const res = document.getElementById('ai-result');
    const predictions = {
      'Plastic Bottle': { cat: 'Recyclable Plastic (PET-1)', conf: '98.4%', offset: '45g CO2' },
      'Apple Core': { cat: 'Organic / Wet Waste', conf: '96.2%', offset: '12g CO2' },
      'Battery': { cat: 'Hazardous E-Waste', conf: '99.1%', offset: 'Special Facility' },
      'Cardboard Box': { cat: 'Recyclable Paper', conf: '97.8%', offset: '30g CO2' },
    };

    btns.forEach(b => {
      b.addEventListener('click', () => {
        const item = b.dataset.item;
        const p = predictions[item];
        res.innerHTML = `
          <div style="color:var(--accent);">✔ Item Detected: <strong>${item}</strong></div>
          <div style="color:var(--text-secondary); margin-top:4px;">Category: <strong>${p.cat}</strong> | Confidence: <span style="color:var(--green);">${p.conf}</span> | Offset: ${p.offset}</div>
        `;
      });
    });
  } else if (pid === 'pricetracker') {
    const btn = document.getElementById('simulate-price-btn');
    const priceEl = document.getElementById('live-price');
    btn?.addEventListener('click', () => {
      const newPrice = Math.floor(4000 + Math.random() * 2000);
      priceEl.textContent = `₹ ${newPrice.toLocaleString('en-IN')}`;
    });
  } else if (pid === 'monk') {
    let audio = null;
    const playBtn = document.getElementById('play-sample-btn');
    const pauseBtn = document.getElementById('pause-sample-btn');

    playBtn?.addEventListener('click', () => {
      if (!audio) {
        audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
      }
      audio.play();
      playBtn.textContent = '🔊 Playing...';
    });

    pauseBtn?.addEventListener('click', () => {
      if (audio) {
        audio.pause();
        if (playBtn) playBtn.textContent = '▶️ Play Preview';
      }
    });
  } else if (pid === 'hostel') {
    const btn = document.getElementById('allocate-room-btn');
    const msg = document.getElementById('allocation-msg');
    let room = 104;
    btn?.addEventListener('click', () => {
      msg.textContent = `✔ Allocated Room ${room++} to applicant!`;
    });
  }
}


/* ═══════════════════════════════════════════
   COMMAND PALETTE (Ctrl + K)
   ═══════════════════════════════════════════ */
function initCommandPalette() {
  const modal = document.getElementById('cmd-modal');
  const trigger = document.getElementById('cmd-trigger');
  const mobileSearch = document.getElementById('mobile-search-btn');
  const input = document.getElementById('cmd-input');
  const results = document.getElementById('cmd-results');

  const items = [
    { title: 'View React Projects', tag: 'Project', action: () => filterTech('React.js') },
    { title: 'View Angular Projects', tag: 'Project', action: () => filterTech('Angular') },
    { title: 'View Node.js Certifications', tag: 'Education', action: () => scrollToCard('card-edu') },
    { title: 'Smart Waste Hub (AI Research)', tag: 'Research', action: () => openProj('smartwaste') },
    { title: 'MONK Music Platform', tag: 'Project', action: () => openProj('monk') },
    { title: 'Price Tracker (RxJS & Angular)', tag: 'Project', action: () => openProj('pricetracker') },
    { title: 'Send Email to Priyanshu', tag: 'Contact', action: () => window.location.href = 'mailto:priyanshutu1520@gmail.com' },
    { title: 'Switch to Amber Gold Theme', tag: 'Theme', action: () => setTheme('gold') },
    { title: 'Switch to Cyber Cyan Theme', tag: 'Theme', action: () => setTheme('cyan') },
    { title: 'Switch to Emerald Green Theme', tag: 'Theme', action: () => setTheme('green') },
    { title: 'Switch to Neon Purple Theme', tag: 'Theme', action: () => setTheme('purple') },
  ];

  function openCmd() {
    modal.classList.add('open');
    input.focus();
    renderResults(items);
  }

  function renderResults(list) {
    results.innerHTML = list.map((item, idx) => `
      <div class="cmd-item" data-idx="${idx}">
        <div class="cmd-item-left">
          <span>${item.title}</span>
        </div>
        <span class="cmd-item-tag">${item.tag}</span>
      </div>
    `).join('');

    results.querySelectorAll('.cmd-item').forEach((el, i) => {
      el.addEventListener('click', () => {
        list[i].action();
        closeModal(modal);
      });
    });
  }

  trigger?.addEventListener('click', openCmd);
  mobileSearch?.addEventListener('click', openCmd);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmd();
    } else if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal(modal);
    }
  });

  input?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = items.filter(it => it.title.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q));
    renderResults(filtered);
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}

function filterTech(tech) {
  const pill = document.querySelector(`.tech-pill[data-filter="${tech}"]`);
  pill?.click();
  scrollToCard('card-projects');
}

function scrollToCard(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function openProj(pid) {
  const card = document.querySelector(`.proj-item[data-project-id="${pid}"]`);
  card?.click();
}

function setTheme(theme) {
  const dot = document.querySelector(`.theme-dot.${theme}`);
  dot?.click();
}


/* ═══════════════════════════════════════════
   QUICK MESSAGE FORM
   ═══════════════════════════════════════════ */
function initQuickMessage() {
  const btn = document.getElementById('quick-message-btn');
  const modal = document.getElementById('msg-modal');
  const closeBtn = document.getElementById('msg-close');
  const form = document.getElementById('msg-form');
  const status = document.getElementById('msg-status');

  btn?.addEventListener('click', () => modal.classList.add('open'));
  closeBtn?.addEventListener('click', () => closeModal(modal));

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('msg-name').value;
    status.textContent = `Thank you, ${name}! Your message was simulated & recorded.`;
    setTimeout(() => {
      closeModal(modal);
      status.textContent = '';
      form.reset();
    }, 2000);
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
}


/* ═══════════════════════════════════════════
   MOBILE NAV TOGGLE
   ═══════════════════════════════════════════ */
function initMobileNav() {
  const btn = document.getElementById('topbar-menu');
  const nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a, button').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}
