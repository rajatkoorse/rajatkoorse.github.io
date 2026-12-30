/* =========================================================
   RAJAT KOORSE — UI/UX PORTFOLIO INTERACTIVITY
   Case studies derived strictly from real projects & VisitBrief.
   ========================================================= */

const CASE_STUDIES = [
  {
    id: 'visitbrief',
    title: 'VisitBrief — Cross-Platform Health & Wait-Time App',
    category: 'mobile',
    tags: ['health', 'mobile'],
    label: 'Mobile & Web • Health-Tech',
    summary:
      'Designed in Figma with 27 bound variables and built in Expo + Cloudflare D1. Unifies a 1-page QR doctor brief with an anonymous clinic wait-time and fee benchmark index.',
    role: 'Product Research, UI/UX, Full-Stack',
    year: '2026',
    link: 'https://www.figma.com/design/znrMTdxx1dprXy9bKwnedv',
    linkLabel: 'Open Figma →',
    details: [
      {
        heading: 'Problem',
        body: 'Patients lose crucial consultation minutes digging through WhatsApp photos and lab PDFs while having zero objective visibility into clinic wait times or actual fees paid.'
      },
      {
        heading: 'UX Solution',
        body: 'A two-vault product flow: Day-1 single-player utility (1-Page Doctor Brief + expiring zero-knowledge QR share) paired with an optional 10-second anonymous post-visit check-in.'
      },
      {
        heading: 'Architecture & Accessibility',
        body: 'One central Cloudflare D1 database syncs iOS, Android, and Web while keeping encrypted health blobs logically isolated from anonymous public metrics. High-contrast teal/slate palette optimized for seniors and mobile sunlight readability.'
      }
    ]
  },
  {
    id: 'adas-dashboard',
    title: 'GenAI ADAS Scenario Intelligence Dashboard',
    category: 'ai',
    tags: ['ai'],
    label: 'Enterprise UI • AI Dashboard',
    summary:
      'Internal real-time evaluation interface surfacing multimodal sensor-fusion telemetry, inference latency trends, and edge-case hazard retrieval for autonomous validation teams.',
    role: 'AI-ML Senior Engineer & Dashboard UX',
    year: '2024–2026',
    link: '../#experience',
    linkLabel: 'View Role →',
    details: [
      {
        heading: 'Context',
        body: 'Built at Tata Elxsi Ltd for engineering teams validating Software-Defined Vehicle (SDV) perception models across Camera, LiDAR, and Radar streams.'
      },
      {
        heading: 'UX Focus',
        body: 'Replaced scattered logs with natural-language RAG queries over dense sensor runs, paired with clear pass/drift indicators that accelerated validation timelines by 40%.'
      }
    ]
  },
  {
    id: 'virtual-health',
    title: 'Virtual Health Assistant (Conversational Triage UI)',
    category: 'health',
    tags: ['health', 'ai'],
    label: 'Health-Tech • Conversational UX',
    summary:
      'NLP-powered preventive care interface turning symptom prompts into structured, readable health insights with clear disclaimer guardrails.',
    role: 'Full-Stack & Conversational Flow',
    year: '2023',
    link: '../#projects',
    linkLabel: 'View Project →',
    details: [
      {
        heading: 'Context',
        body: 'Collaborative health-tech project focused on translating everyday symptom questions into calm, plain-language preventive recommendations.'
      },
      {
        heading: 'Key Lesson',
        body: 'Structured cards and visual triage cues outperformed long walls of chatbot text—directly inspiring VisitBrief’s 1-page scannable Doctor Brief layout.'
      }
    ]
  },
  {
    id: 'emotion-books',
    title: 'Emotion-Based Book Recommendation UX',
    category: 'ai',
    tags: ['ai', 'mobile'],
    label: 'Consumer Web • Personalization',
    summary:
      'Full-stack web experience mapping real-time detected user mood into calm, curated reading recommendations without noisy algorithm feeds.',
    role: 'Full-Stack & UI Design',
    year: '2023',
    link: '../#projects',
    linkLabel: 'View Project →',
    details: [
      {
        heading: 'UX Goal',
        body: 'Eliminate decision fatigue by letting emotion signals narrow discovery into a focused, high-contrast card shelf with immediate reading actions.'
      }
    ]
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCases(filter = 'all') {
  const grid = document.getElementById('ux-cases-grid');
  const list = filter === 'all' ? CASE_STUDIES : CASE_STUDIES.filter(c => c.tags.includes(filter));

  grid.innerHTML = list.map(c => `
    <article class="ux-card">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="ux-pill ux-pill-cyan">${escapeHtml(c.label)}</span>
        <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);">${escapeHtml(c.year)}</span>
      </div>
      <h3>${escapeHtml(c.title)}</h3>
      <p>${escapeHtml(c.summary)}</p>
      <div class="ux-card-footer">
        <button type="button" class="ux-link-btn" data-open-case="${escapeHtml(c.id)}">Read Breakdown</button>
        <a href="${escapeHtml(c.link)}" ${c.link.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${escapeHtml(c.linkLabel)}</a>
      </div>
    </article>
  `).join('');

  bindModalButtons();
}

function openCase(id) {
  const c = CASE_STUDIES.find(x => x.id === id);
  if (!c) return;
  document.getElementById('ux-modal-cat').textContent = c.label;
  document.getElementById('ux-modal-title').textContent = c.title;
  document.getElementById('ux-modal-body').innerHTML = `
    <p style="font-family:var(--font-mono); font-size:0.78rem; color:var(--cyan);">Role: ${escapeHtml(c.role)} · ${escapeHtml(c.year)}</p>
    ${c.details.map(d => `<div><h4>${escapeHtml(d.heading)}</h4><p>${escapeHtml(d.body)}</p></div>`).join('')}
    <div style="padding-top:10px;">
      <a href="${escapeHtml(c.link)}" ${c.link.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="btn btn-primary">${escapeHtml(c.linkLabel)}</a>
    </div>
  `;
  document.getElementById('ux-modal').classList.remove('hidden');
}

function bindModalButtons() {
  document.querySelectorAll('[data-open-case]').forEach(btn => {
    btn.onclick = () => openCase(btn.dataset.openCase);
  });
}

document.querySelectorAll('.ux-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ux-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCases(btn.dataset.filter);
  });
});

document.getElementById('ux-modal-close').addEventListener('click', () => {
  document.getElementById('ux-modal').classList.add('hidden');
});
document.getElementById('ux-modal').addEventListener('click', (e) => {
  if (e.target.id === 'ux-modal') e.currentTarget.classList.add('hidden');
});

renderCases('all');
