// ============================================================
// YARDONA SOP PLATFORM — APP LOGIC
// ============================================================

// Sample data
let members = [
  {id:1, first:'Owner', last:'', email:'owner@yardona.ca', phone:'', role:'owner'},
  {id:2, first:'Sandra', last:'Rivera', email:'sandra@yardona.ca', phone:'(204) 555-0102', role:'admin'},
  {id:3, first:'Kyle', last:'Torres', email:'kyle@yardona.ca', phone:'(204) 555-0104', role:'ops'},
  {id:4, first:'Marcus', last:'Bell', email:'marcus@yardona.ca', phone:'(204) 555-0105', role:'ops'},
  {id:5, first:'Diana', last:'Reyes', email:'diana@yardona.ca', phone:'(204) 555-0106', role:'ops'},
];
let nextMemberId = 6;

let suggestions = [
  {id:1, by:'Kyle Torres', sop:'Spring Cleanup', date:'Apr 16', text:"Can we add a step for when the power rake won't start on a warm engine?", hasMemo:true, photos:2, tag:'ops'},
  {id:2, by:'Marcus Bell', sop:'General Ops', date:'Apr 13', text:"We need an SOP for the new trimmer line brand — it winds differently.", hasMemo:false, photos:0, tag:'ops'},
];
let nextSuggId = 3;

let logs = [
  {id:1, asset:'Toro Timemaster #2', cat:'equip', date:'Apr 16, 2026', by:'Kyle Torres', action:'Replaced both drive pulleys on the propulsion system. Removed old worn pulleys (outer edge was chipping), installed new OEM parts. Tested propulsion — smooth and responsive.', time:'45 min', cost:'$78', tools:'10mm socket, torque wrench', photos:3},
  {id:2, asset:'Chevrolet Silverado (Truck #1)', cat:'veh', date:'Apr 12, 2026', by:'Owner', action:'Oil change — drained old oil, replaced filter, refilled with 5W-30 synthetic. Checked air filter and tire pressure.', time:'30 min', cost:'$42', tools:'5qt 5W-30, new filter', photos:0},
  {id:3, asset:'Stihl Backpack Blower BR600', cat:'equip', date:'Apr 8, 2026', by:'Marcus Bell', action:'Fuel line replacement — old line was cracked and leaking mixed gas. Replaced with Stihl OEM fuel line and primer bulb.', time:'1 hr 15 min', cost:'$24', tools:'Stihl OEM parts kit', photos:0},
  {id:4, asset:'Yard Gate Lock', cat:'fac', date:'Apr 3, 2026', by:'Owner', action:'Lubricated gate lock mechanism with WD-40 — was getting stiff. Rolling smoothly now.', time:'10 min', cost:'', tools:'WD-40', photos:0},
  {id:5, asset:'Trailer — Enclosed 16ft', cat:'veh', date:'Mar 28, 2026', by:'Kyle Torres', action:'Replaced left tail light bulb. Also checked all trailer lights, brakes, and signal indicators — all working.', time:'15 min', cost:'$6', tools:'Replacement bulb', photos:0},
];
let nextLogId = 6;

let currentLogCat = 'equip';
let currentSugContextSOP = null;

// ============================================================
// NAVIGATION
// ============================================================
function tab(t) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nb, .nb-center').forEach(b => b.classList.remove('active'));
  document.getElementById('s-' + t).classList.add('active');
  const nb = document.getElementById('nb-' + t);
  if (nb) nb.classList.add('active');
  if (t === 'sops') renderSOPList('all');
  if (t === 'members') renderMembers();
  if (t === 'logs') renderLogs('all');
  if (t === 'suggestions') renderSuggestions();
  if (t === 'ai') {
    document.getElementById('homeDefault').style.display = 'block';
    document.getElementById('homeAnswer').style.display = 'none';
  }
  document.querySelector('.content').scrollTop = 0;
}

function navD(t) {
  closeDrawer();
  tab(t);
  document.querySelectorAll('.di').forEach(d => d.classList.remove('active'));
  const di = document.getElementById('di-' + t);
  if (di) di.classList.add('active');
}

function openDrawer() {
  document.getElementById('dr').style.transform = 'translateX(0)';
  document.getElementById('ov').style.display = 'block';
  setTimeout(() => document.getElementById('ov').style.opacity = '1', 10);
}

function closeDrawer() {
  document.getElementById('dr').style.transform = 'translateX(-100%)';
  document.getElementById('ov').style.opacity = '0';
  setTimeout(() => document.getElementById('ov').style.display = 'none', 220);
}

// ============================================================
// SEARCH (top bar + AI) with relevance scoring
// ============================================================
function onTypeSearch() {
  const input = document.getElementById('mainSearch');
  const q = input.value.trim().toLowerCase();
  document.getElementById('searchClear').style.display = q ? 'flex' : 'none';
  if (!q) {
    closeSearchDrop();
    return;
  }
  const results = rankSOPs(q).slice(0, 5);
  renderSearchDrop(results, q);
}

function onFocusSearch() {
  const q = document.getElementById('mainSearch').value.trim().toLowerCase();
  if (q) {
    const results = rankSOPs(q).slice(0, 5);
    renderSearchDrop(results, q);
  }
}

function renderSearchDrop(results, q) {
  const drop = document.getElementById('searchDrop');
  if (!results.length) {
    drop.innerHTML = '<div class="sd-empty">No SOPs match — press the search button to view results</div>';
  } else {
    drop.innerHTML = results.map(s =>
      `<div class="sd-item" onclick="pickSearchResult('${s.code}')"><div class="sd-icon">${s.icon}</div><div class="sd-text"><div class="sd-title">${s.title}</div><div class="sd-sub">${s.sub}</div></div></div>`
    ).join('');
  }
  drop.classList.add('open');
}

function closeSearchDrop() {
  document.getElementById('searchDrop').classList.remove('open');
}

function pickSearchResult(code) {
  closeSearchDrop();
  document.getElementById('mainSearch').value = '';
  document.getElementById('searchClear').style.display = 'none';
  showAnswer([SOPS.find(s => s.code === code)], null);
}

function clearSearch() {
  const input = document.getElementById('mainSearch');
  input.value = '';
  document.getElementById('searchClear').style.display = 'none';
  closeSearchDrop();
  input.focus();
}

function doMainSearch() {
  const q = document.getElementById('mainSearch').value.trim().toLowerCase();
  if (!q) return;
  closeSearchDrop();
  document.getElementById('mainSearch').blur();
  const ranked = rankSOPs(q);
  showAnswer(ranked, q);
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  const wrap = document.getElementById('swrap');
  if (wrap && !wrap.contains(e.target)) closeSearchDrop();
});

// ============================================================
// AI PROMPT
// ============================================================
function onPromptType() {
  const v = document.getElementById('promptInput').value.trim();
  document.getElementById('sendBtn').disabled = !v;
}

function onPromptKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    submitPrompt();
  }
}

function firePrompt(text) {
  document.getElementById('promptInput').value = text;
  onPromptType();
  submitPrompt();
}

function submitPrompt() {
  const q = document.getElementById('promptInput').value.trim().toLowerCase();
  if (!q) return;
  const ranked = rankSOPs(q);
  showAnswer(ranked, q);
  document.getElementById('promptInput').value = '';
  document.getElementById('sendBtn').disabled = true;
}

// ============================================================
// RELEVANCE SCORING
// Returns SOPs sorted by best match first
// ============================================================
function rankSOPs(q) {
  const query = q.toLowerCase().trim();
  const qWords = query.split(/\s+/).filter(w => w.length > 1);
  const scored = [];

  SOPS.forEach(s => {
    let score = 0;
    const title = s.title.toLowerCase();
    const sub = s.sub.toLowerCase();
    const stepsText = s.steps.join(' ').toLowerCase();

    // Exact title match = huge boost
    if (title === query) score += 1000;
    // Query fully in title = big boost
    if (title.includes(query)) score += 200;
    // Query in subtitle
    if (sub.includes(query)) score += 100;

    // Keyword map matches (highest value - these are curated)
    Object.keys(KEYWORDS).forEach(k => {
      if (query.includes(k) && KEYWORDS[k].includes(s.code)) {
        // Longer keywords = more specific = higher score
        score += 50 + k.length * 3;
      }
    });

    // Individual word matches in title (weighted heavily)
    qWords.forEach(w => {
      if (w.length < 2) return;
      if (title.includes(w)) score += 30;
      if (sub.includes(w)) score += 10;
      if (stepsText.includes(w)) score += 2;
    });

    // Filler words that shouldn't drive results
    const fillerWords = ['how', 'do', 'i', 'the', 'a', 'an', 'is', 'to', 'start', 'use', 'what'];
    const meaningfulMatch = qWords.some(w => !fillerWords.includes(w) && (title.includes(w) || sub.includes(w) || stepsText.includes(w)));
    if (!meaningfulMatch) score = 0;

    if (score > 0) scored.push({ sop: s, score });
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.map(x => x.sop);
}

// ============================================================
// SHOW ANSWER — ranked list or single expanded SOP
// ============================================================
function showAnswer(matches, query) {
  tab('ai');
  document.getElementById('homeDefault').style.display = 'none';
  const el = document.getElementById('homeAnswer');
  el.style.display = 'block';

  if (!matches.length) {
    el.innerHTML = `<div class="ai-bubble"><div class="ai-bhead"><div class="ai-bav">AI</div><div class="ai-bnm">Yardona Assistant</div></div><div class="ai-btx">No SOP found in your library for that. Try rewording, or submit a suggestion to create a new SOP.</div></div><button class="back-btn" onclick="resetHome()">Ask another question</button>`;
  } else if (matches.length === 1) {
    // Single match — expand directly
    el.innerHTML = `<div class="ai-bubble"><div class="ai-bhead"><div class="ai-bav">AI</div><div class="ai-bnm">Yardona Assistant</div></div><div class="ai-btx">Here's the SOP that matches your question.</div></div>` +
      renderSOPDetail(matches[0]) +
      `<button class="back-btn" onclick="resetHome()">Ask another question</button>`;
  } else {
    // Multiple matches — show ranked list (top 3)
    const top = matches.slice(0, 3);
    const best = top[0];
    const others = top.slice(1);

    let html = `<div class="ai-bubble"><div class="ai-bhead"><div class="ai-bav">AI</div><div class="ai-bnm">Yardona Assistant</div></div><div class="ai-btx">I found ${top.length} SOPs that could apply. <strong>${best.title}</strong> looks like the best match. Tap any result to see full steps.</div></div>`;

    // Best match card
    html += `<div class="result-card best" onclick="expandResult('${best.code}')"><div class="result-badge">Best match</div><div class="result-row"><div class="result-icon">${best.icon}</div><div class="result-info"><div class="result-title">${best.title}</div><div class="result-sub">${best.sub}</div></div><div class="result-chev"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div></div></div>`;

    // Alternatives
    if (others.length) {
      html += `<div style="font-size:11px;font-weight:600;color:#9AA3AE;text-transform:uppercase;letter-spacing:0.08em;margin:14px 0 6px 2px">Other possibilities</div>`;
      others.forEach(s => {
        html += `<div class="result-card" onclick="expandResult('${s.code}')"><div class="result-row"><div class="result-icon">${s.icon}</div><div class="result-info"><div class="result-title">${s.title}</div><div class="result-sub">${s.sub}</div></div><div class="result-chev"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div></div></div>`;
      });
    }

    html += `<button class="back-btn" onclick="resetHome()" style="margin-top:14px">Ask another question</button>`;
    el.innerHTML = html;
  }

  document.querySelector('.content').scrollTop = 0;
}

function expandResult(code) {
  const s = SOPS.find(x => x.code === code);
  if (!s) return;
  showAnswer([s], null);
}

function resetHome() {
  document.getElementById('homeAnswer').style.display = 'none';
  document.getElementById('homeDefault').style.display = 'block';
}

function renderSOPDetail(s) {
  const tagCls = s.tag === 'ops' ? 'tag-ops' : s.tag === 'admin' ? 'tag-admin' : 'tag-owner';
  const tagLbl = s.tag === 'ops' ? 'Operations' : s.tag === 'admin' ? 'Admin' : 'Owner';
  const steps = s.steps.map((st, i) => `<li class="sti"><div class="stn">${i + 1}</div><span>${st}</span></li>`).join('');

  let videosHtml = '';
  if (s.videos && s.videos.length) {
    videosHtml = '<div class="videos-section"><div class="videos-label">Training videos</div>' +
      s.videos.map(v => {
        const { bg, icon, source } = getVideoSource(v.url);
        return `<a class="vid-btn" href="${v.url}" target="_blank" rel="noopener"><div class="pc" style="background:${bg}">${icon}</div><div class="vid-info"><div class="vid-title">${v.title}</div><div class="vid-source">${source}</div></div><svg class="vid-chev" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></a>`;
      }).join('') + '</div>';
  }

  return `<div class="sop-d"><div style="margin-bottom:10px"><span class="tag ${tagCls}">${tagLbl}</span></div><div class="sop-dt">${s.title}</div><ul class="stl">${steps}</ul>${videosHtml}<button class="sugg-from-btn" onclick="openSuggestForSOP('${s.code}')">Suggest an edit to this SOP</button></div>`;
}

function getVideoSource(url) {
  if (url.includes('youtube.com') || url.includes('youtu.be')) {
    return {
      bg: '#FF0000',
      icon: '<svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:#fff"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
      source: 'YouTube',
    };
  }
  if (url.includes('loom.com')) {
    return {
      bg: '#625DF5',
      icon: '<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:#fff;margin-left:2px"><polygon points="5,3 19,12 5,21"/></svg>',
      source: 'Loom',
    };
  }
  if (url.includes('drive.google.com')) {
    return {
      bg: '#1FA464',
      icon: '<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:#fff;margin-left:2px"><polygon points="5,3 19,12 5,21"/></svg>',
      source: 'Google Drive',
    };
  }
  return {
    bg: '#185FA5',
    icon: '<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:#fff;margin-left:2px"><polygon points="5,3 19,12 5,21"/></svg>',
    source: 'Video',
  };
}

// ============================================================
// SOP LIST
// ============================================================
function renderSOPList(filter) {
  const list = filter === 'all' ? SOPS : SOPS.filter(s => s.tag === filter);
  document.getElementById('sopList').innerHTML = list.map(s =>
    `<div class="tile" onclick="showSOPDetail('${s.code}')"><div class="tile-info"><div class="tile-title">${s.title}</div><div class="tile-sub">${s.sub}</div></div><div class="chev"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></div></div>`
  ).join('');
}

function fSOPs(filter, btn) {
  document.querySelectorAll('#s-sops .fc').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderSOPList(filter);
}

function showSOPDetail(code) {
  const s = SOPS.find(x => x.code === code);
  if (!s) return;
  showAnswer([s], null);
}

// ============================================================
// MEMBERS
// ============================================================
function avatarClass(r) { return r === 'owner' ? 'av-o' : r === 'admin' ? 'av-a' : 'av-op'; }
function tagClass(r) { return r === 'owner' ? 'tag-owner' : r === 'admin' ? 'tag-admin' : 'tag-ops'; }
function tagLabel(r) { return r === 'owner' ? 'Owner' : r === 'admin' ? 'Admin' : 'Ops'; }
function initials(m) { return (m.first[0] || '?').toUpperCase() + (m.last[0] || '').toUpperCase(); }

function renderMembers() {
  document.getElementById('mlist').innerHTML = members.map(m => `
    <div class="mc">
      <div class="mc-main">
        <div class="av ${avatarClass(m.role)}">${initials(m)}</div>
        <div class="mi"><div class="mn">${m.first} ${m.last}</div><div class="mm">${m.email}${m.phone ? ' · ' + m.phone : ''}</div></div>
        <span class="tag ${tagClass(m.role)}" style="margin-right:6px">${tagLabel(m.role)}</span>
        <button class="eb" onclick="toggleEdit(${m.id})">Edit</button>
      </div>
      <div class="ef" id="ef${m.id}">
        <div class="fr"><div><label class="fl">First name</label><input type="text" id="fn${m.id}" value="${m.first}"/></div><div><label class="fl">Last name</label><input type="text" id="ln${m.id}" value="${m.last}"/></div></div>
        <label class="fl">Email</label><input type="email" id="em${m.id}" value="${m.email}"/>
        <label class="fl">Cell phone</label><input type="tel" id="ph${m.id}" value="${m.phone}"/>
        <label class="fl">Permission level</label>
        <select id="ro${m.id}"><option value="ops" ${m.role === 'ops' ? 'selected' : ''}>Operations</option><option value="admin" ${m.role === 'admin' ? 'selected' : ''}>Admin</option><option value="owner" ${m.role === 'owner' ? 'selected' : ''}>Owner</option></select>
        <div class="fa"><button class="btn-p" style="flex:1;padding:9px" onclick="saveMember(${m.id})">Save</button><button class="btn-o" onclick="toggleEdit(${m.id})">Cancel</button></div>
      </div>
    </div>
  `).join('');
}

function toggleEdit(id) {
  const ef = document.getElementById('ef' + id);
  ef.style.display = ef.style.display === 'block' ? 'none' : 'block';
}

function saveMember(id) {
  const m = members.find(x => x.id === id);
  m.first = document.getElementById('fn' + id).value.trim() || m.first;
  m.last = document.getElementById('ln' + id).value.trim();
  m.email = document.getElementById('em' + id).value.trim() || m.email;
  m.phone = document.getElementById('ph' + id).value.trim();
  m.role = document.getElementById('ro' + id).value;
  renderMembers();
}

function toggleAddForm() {
  const f = document.getElementById('addForm');
  f.style.display = f.style.display === 'none' ? 'block' : 'none';
}

function addMember() {
  const first = document.getElementById('nf').value.trim();
  if (!first) { alert('First name is required'); return; }
  members.push({
    id: nextMemberId++,
    first,
    last: document.getElementById('nl').value.trim(),
    email: document.getElementById('ne').value.trim(),
    phone: document.getElementById('np').value.trim(),
    role: document.getElementById('nr').value,
  });
  renderMembers();
  document.getElementById('addForm').style.display = 'none';
  ['nf', 'nl', 'ne', 'np'].forEach(id => document.getElementById(id).value = '');
}

// ============================================================
// SERVICE LOGS
// ============================================================
function renderLogs(cat) {
  const list = cat === 'all' ? logs : logs.filter(l => l.cat === cat);
  document.getElementById('logList').innerHTML = list.map(l => {
    const tagCls = l.cat === 'equip' ? 'tag-equip' : l.cat === 'veh' ? 'tag-veh' : l.cat === 'fac' ? 'tag-fac' : 'tag-ops';
    const tagLbl = l.cat === 'equip' ? 'Equipment' : l.cat === 'veh' ? 'Vehicle' : l.cat === 'fac' ? 'Facility' : 'Other';
    let meta = '';
    if (l.time) meta += `<div class="log-meta-item"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${l.time}</div>`;
    if (l.cost) meta += `<div class="log-meta-item"><svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>${l.cost}</div>`;
    if (l.tools) meta += `<div class="log-meta-item"><svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>${l.tools}</div>`;
    if (l.photos > 0) meta += `<div class="log-meta-item"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>${l.photos} photo${l.photos > 1 ? 's' : ''}</div>`;
    return `<div class="log-card"><div class="log-head"><div><div class="log-asset">${l.asset}</div><div class="log-date">${l.date} · by ${l.by}</div></div><span class="tag ${tagCls}">${tagLbl}</span></div><div class="log-action">${l.action}</div><div class="log-meta">${meta}</div></div>`;
  }).join('');
}

function filterLogs(cat, btn) {
  document.querySelectorAll('#s-logs .fc').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLogs(cat);
}

function toggleLogForm() {
  const f = document.getElementById('logForm');
  f.style.display = f.style.display === 'none' ? 'block' : 'none';
  if (f.style.display === 'block') {
    // Set today's date
    const today = new Date().toISOString().split('T')[0];
    f.querySelector('input[type="date"]').value = today;
  }
}

function setCat(btn) {
  document.querySelectorAll('#logForm .asset-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  currentLogCat = ({ 'Equipment': 'equip', 'Vehicle': 'veh', 'Facility': 'fac', 'Other': 'other' })[btn.textContent] || 'equip';
}

function saveLog() {
  const inputs = document.querySelectorAll('#logForm input[type="text"]');
  const dateInput = document.querySelector('#logForm input[type="date"]');
  const action = document.querySelector('#logForm textarea').value.trim();
  const asset = inputs[0].value.trim();
  const time = inputs[1].value.trim();
  const cost = inputs[2].value.trim();
  const tools = inputs[3].value.trim();

  if (!asset || !action) { alert('Asset and description are required'); return; }

  const d = new Date(dateInput.value || new Date());
  const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  logs.unshift({
    id: nextLogId++,
    asset, cat: currentLogCat, date: dateStr, by: 'Owner',
    action, time, cost: cost ? '$' + cost.replace('$', '') : '', tools, photos: 0,
  });
  renderLogs('all');
  document.getElementById('logForm').style.display = 'none';
  inputs.forEach(i => i.value = '');
  document.querySelector('#logForm textarea').value = '';
  alert('Log saved!');
}

// ============================================================
// VOICE MEMO (Service Log)
// ============================================================
let recIntervalLog = null, recSecLog = 0;

function startRecLog() {
  document.getElementById('voiceIdleLog').style.display = 'none';
  document.getElementById('voiceRecordingLog').style.display = 'block';
  recSecLog = 0;
  updateRecTimeLog();
  buildWaveLog('recWaveLog', 20);
  recIntervalLog = setInterval(() => {
    recSecLog++;
    updateRecTimeLog();
    animateWaveLog();
  }, 1000);
}

function updateRecTimeLog() {
  const m = Math.floor(recSecLog / 60), s = recSecLog % 60;
  document.getElementById('recTimeLog').textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
}

function buildWaveLog(id, count) {
  const el = document.getElementById(id);
  el.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const bar = document.createElement('div');
    bar.className = id === 'recWaveLog' ? 'rec-bar' : 'memo-wave-bar';
    bar.style.height = (20 + Math.random() * 60) + '%';
    el.appendChild(bar);
  }
}

function animateWaveLog() {
  document.querySelectorAll('#recWaveLog .rec-bar').forEach(b => {
    b.style.height = (20 + Math.random() * 80) + '%';
  });
}

function cancelRecLog() {
  clearInterval(recIntervalLog);
  document.getElementById('voiceRecordingLog').style.display = 'none';
  document.getElementById('voiceIdleLog').style.display = 'block';
}

function stopRecLog() {
  clearInterval(recIntervalLog);
  document.getElementById('voiceRecordingLog').style.display = 'none';
  document.getElementById('voiceTranscribingLog').style.display = 'block';
  setTimeout(() => {
    document.getElementById('voiceTranscribingLog').style.display = 'none';
    document.getElementById('voiceReadyLog').style.display = 'block';
    buildWaveLog('readyWaveLog', 30);
  }, 1800);
}

function removeMemoLog() {
  document.getElementById('voiceReadyLog').style.display = 'none';
  document.getElementById('voiceIdleLog').style.display = 'block';
}

// ============================================================
// MEDIA (photo/video uploads — placeholder with emoji)
// ============================================================
const photoEmojis = ['🌿', '⚙️', '🔧', '🚐', '🛠', '🌳', '📏', '🧰'];

function addPhoto(where) {
  const grid = document.getElementById(where === 'log' ? 'mediaGridLog' : 'mediaGridSugg');
  grid.style.display = 'grid';
  const em = photoEmojis[Math.floor(Math.random() * photoEmojis.length)];
  const div = document.createElement('div');
  div.className = 'media-thumb';
  div.innerHTML = `<span>${em}</span><button class="media-x" onclick="this.parentElement.remove()"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
  grid.appendChild(div);
}

function addVideo(where) {
  const grid = document.getElementById(where === 'log' ? 'mediaGridLog' : 'mediaGridSugg');
  grid.style.display = 'grid';
  const div = document.createElement('div');
  div.className = 'media-thumb';
  div.style.background = '#D3D1C7';
  div.innerHTML = `<span>🎥</span><button class="media-x" onclick="this.parentElement.remove()"><svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;
  grid.appendChild(div);
}

// ============================================================
// SUGGESTIONS
// ============================================================
function renderSuggestions() {
  document.getElementById('suggList').innerHTML = suggestions.map(s => {
    const memo = s.hasMemo ? `<div class="memo-card" style="margin:0 0 10px 0"><div class="memo-row"><button class="memo-play"><svg viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21"/></svg></button><div class="memo-wave">${buildStaticWave(30)}</div><span class="memo-duration">0:34</span></div></div>` : '';
    const photos = s.photos > 0 ? `<div class="media-grid" style="margin-bottom:10px"><div class="media-thumb" style="background:#FAEEDA;font-size:28px">🔧</div><div class="media-thumb" style="background:#E6F1FB;font-size:28px">⚙️</div></div>` : '';
    return `<div class="sc"><div class="sf">${s.by} · ${s.sop} · ${s.date}</div><div class="sx">"${s.text}"</div>${memo}${photos}<div style="margin-bottom:10px"><span class="tag tag-ops">Operations</span></div><div style="display:flex;gap:8px"><button class="btn-p" style="font-size:12px;padding:7px 12px">Approve</button><button class="btn-o" style="font-size:12px;padding:7px 12px">Decline</button></div></div>`;
  }).join('');
}

function buildStaticWave(count) {
  let html = '';
  for (let i = 0; i < count; i++) {
    const h = 20 + Math.random() * 60;
    html += `<div class="memo-wave-bar" style="height:${h}%"></div>`;
  }
  return html;
}

function openSuggestForSOP(code) {
  const s = SOPS.find(x => x.code === code);
  if (!s) return;
  navD('suggestions');
  currentSugContextSOP = s.title;
  setTimeout(() => {
    document.getElementById('suggSopInput').value = s.title;
    document.getElementById('suggTextInput').focus();
  }, 250);
}

function submitSuggestion() {
  const sop = document.getElementById('suggSopInput').value.trim();
  const text = document.getElementById('suggTextInput').value.trim();
  if (!text) { alert('Please enter your suggestion text'); return; }
  suggestions.unshift({
    id: nextSuggId++,
    by: 'Owner',
    sop: sop || 'General',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    text, hasMemo: false, photos: 0, tag: 'ops',
  });
  renderSuggestions();
  document.getElementById('suggSopInput').value = '';
  document.getElementById('suggTextInput').value = '';
  alert('Suggestion submitted!');
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  renderSOPList('all');
  renderMembers();
  renderLogs('all');
  renderSuggestions();
});
