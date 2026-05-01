// ── Crop data ──────────────────────────────────────────────────────────────
const CROP_DATA = {
  rice: {
    label: 'Rice farm',
    budget: 80000,
    profit: 38500,
    roi: 48,
    insight: 'Fertilizer spend is 32% above the avg for rice in Punjab. Consider splitting urea application into 2 doses to reduce waste.',
    risk: 'Labor costs are trending high — at current rate you may exceed budget by Rs.6,000 before harvest.',
    save: 'Drip irrigation could cut water costs by ~Rs.4,000 this season.',
    expenses: [
      { cat: 'Seeds',      amt: 9000,  note: 'Paddy seeds (certified)', date: today(-60) },
      { cat: 'Fertilizer', amt: 16000, note: 'DAP + Urea',              date: today(-45) },
      { cat: 'Labor',      amt: 12200, note: 'Transplanting labor',     date: today(-30) },
      { cat: 'Irrigation', amt: 6000,  note: 'Pump + diesel',           date: today(-20) },
      { cat: 'Pesticide',  amt: 4000,  note: 'BPH spray',               date: today(-10) },
    ],
  },
  wheat: {
    label: 'Wheat farm',
    budget: 60000,
    profit: 28000,
    roi: 47,
    insight: 'Wheat fertilizer use is on track. Ensure DAP application before first irrigation.',
    risk: 'Seed cost slightly high — certified seed from IARI can save Rs.1,200/acre.',
    save: 'Zero-tillage sowing can save Rs.2,500 in land prep this season.',
    expenses: [
      { cat: 'Seeds',      amt: 7000,  note: 'HD-2967 variety',       date: today(-55) },
      { cat: 'Fertilizer', amt: 11000, note: 'DAP + MOP',             date: today(-40) },
      { cat: 'Labor',      amt: 8500,  note: 'Sowing + weeding',      date: today(-25) },
      { cat: 'Irrigation', amt: 4500,  note: 'Canal water charges',   date: today(-15) },
      { cat: 'Pesticide',  amt: 2800,  note: 'Rust prevention spray', date: today(-7)  },
    ],
  },
  sugarcane: {
    label: 'Sugarcane farm',
    budget: 140000,
    profit: 75000,
    roi: 54,
    insight: 'Sugarcane is a high-investment crop. Ratoon cropping next year will cut seed cost by 60%.',
    risk: 'Labor cost is your largest expense — mechanised harvesting can reduce it by Rs.12,000.',
    save: 'Trash mulching reduces irrigation need by 20% and improves soil health.',
    expenses: [
      { cat: 'Seeds',      amt: 22000, note: 'Setts (Co-0238)',        date: today(-90) },
      { cat: 'Fertilizer', amt: 28000, note: 'N-P-K complex',          date: today(-60) },
      { cat: 'Labor',      amt: 30000, note: 'Planting + earthing up', date: today(-50) },
      { cat: 'Irrigation', amt: 14000, note: 'Drip system charges',    date: today(-30) },
      { cat: 'Pesticide',  amt: 8000,  note: 'Pyrilla + whitefly',     date: today(-15) },
    ],
  },
  cotton: {
    label: 'Cotton farm',
    budget: 90000,
    profit: 45000,
    roi: 50,
    insight: 'Pesticide spend is high — Bt cotton hybrids can reduce pesticide cost by 40%.',
    risk: 'Pink bollworm risk this season — scout weekly after 60 days.',
    save: 'Use neem-based pesticides to cut chemical cost by Rs.3,500.',
    expenses: [
      { cat: 'Seeds',      amt: 12000, note: 'Bt hybrid seeds',      date: today(-70) },
      { cat: 'Fertilizer', amt: 18000, note: 'Urea + ZnSO4',         date: today(-50) },
      { cat: 'Labor',      amt: 16000, note: 'Thinning + topping',   date: today(-35) },
      { cat: 'Irrigation', amt: 9000,  note: 'Drip irrigation',      date: today(-20) },
      { cat: 'Pesticide',  amt: 11000, note: 'Bollworm management',  date: today(-8)  },
    ],
  },
  maize: {
    label: 'Maize farm',
    budget: 55000,
    profit: 25000,
    roi: 45,
    insight: 'Maize costs look well-balanced. Consider intercropping with soybean to boost income.',
    risk: 'Fall armyworm pressure expected — early monitoring critical in weeks 3-5.',
    save: 'Ridge-furrow planting saves ~Rs.2,000 on irrigation this season.',
    expenses: [
      { cat: 'Seeds',      amt: 8500,  note: 'Hybrid DKC-9144',    date: today(-50) },
      { cat: 'Fertilizer', amt: 10000, note: 'Urea + SSP',         date: today(-35) },
      { cat: 'Labor',      amt: 7800,  note: 'Sowing + earthing',  date: today(-20) },
      { cat: 'Irrigation', amt: 3500,  note: 'Sprinkler charges',  date: today(-10) },
      { cat: 'Pesticide',  amt: 2200,  note: 'FAW early spray',    date: today(-5)  },
    ],
  },
};
 
const CAT_COLORS = {
  Seeds: '#639922', Fertilizer: '#3B6D11', Labor: '#BA7517',
  Irrigation: '#185FA5', Pesticide: '#993C1D', Equipment: '#534AB7', Other: '#888780',
};
 
function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}
 
// ── State ──────────────────────────────────────────────────────────────────
let state = {
  cropKey: 'rice',
  season: 'kharif',
  farmName: 'My Punjab Farm',
  location: 'Punjab',
  acres: 5,
  apiKey: '',
  expenses: [],
  budget: 80000,
  profit: 38500,
  roi: 48,
  insight: '',
  risk: '',
  save: '',
};
 
function loadState() {
  const saved = localStorage.getItem('kisan_state');
  if (saved) Object.assign(state, JSON.parse(saved));
  else resetCrop('rice');
}
 
function saveState() {
  localStorage.setItem('kisan_state', JSON.stringify(state));
}
 
function resetCrop(key) {
  const d = CROP_DATA[key];
  state.cropKey = key;
  state.budget = d.budget;
  state.profit = d.profit;
  state.roi = d.roi;
  state.insight = d.insight;
  state.risk = d.risk;
  state.save = d.save;
  state.expenses = d.expenses.map(e => ({ ...e }));
}
 
// ── Helpers ────────────────────────────────────────────────────────────────
function fmt(n) { return '\u20B9' + Math.round(n).toLocaleString('en-IN'); }
function totalSpent() { return state.expenses.reduce((s, e) => s + Number(e.amt), 0); }
 
// ── Render ─────────────────────────────────────────────────────────────────
function renderAll() {
  renderMetrics();
  renderExpenseBars();
  renderBudgetTrack();
  renderAIInsights();
  renderDonut();
  renderLine();
  renderExpTable();
  renderPageHeader();
}
 
function renderPageHeader() {
  const d = CROP_DATA[state.cropKey];
  document.getElementById('page-title').textContent = d.label + ' — ' + state.location;
  const seasonText = document.getElementById('season-sel').options[document.getElementById('season-sel').selectedIndex].text;
  document.getElementById('page-sub').textContent = seasonText + ' · ' + state.acres + ' acres · AI insights active';
}
 
function renderMetrics() {
  const spent = totalSpent();
  const rem = state.budget - spent;
  const pct = Math.round(spent / state.budget * 100);
  document.getElementById('m-budget').textContent = fmt(state.budget);
  document.getElementById('m-spent').textContent = fmt(spent);
  document.getElementById('m-pct').textContent = pct + '% used';
  document.getElementById('m-pct').className = 'metric-chip ' + (pct > 85 ? 'chip-bad' : pct > 65 ? 'chip-warn' : 'chip-good');
  document.getElementById('m-remain').textContent = fmt(Math.max(0, rem));
  document.getElementById('m-profit').textContent = fmt(state.profit);
  document.getElementById('m-roi').textContent = '+' + state.roi + '% ROI';
  document.getElementById('m-acres').textContent = state.acres + ' acres';
}
 
function renderExpenseBars() {
  const total = totalSpent();
  const el = document.getElementById('expense-bars');
  if (!state.expenses.length) {
    el.innerHTML = '<p style="color:var(--gray-400);font-size:13px;">No expenses yet.</p>';
    return;
  }
  el.innerHTML = state.expenses.map(e => {
    const pct = total > 0 ? Math.round(e.amt / total * 100) : 0;
    const color = CAT_COLORS[e.cat] || '#888780';
    return '<div class="exp-bar-row">' +
      '<div class="exp-dot" style="background:' + color + ';"></div>' +
      '<span class="exp-name">' + e.cat + '</span>' +
      '<div class="exp-track"><div class="exp-fill" style="width:' + pct + '%;background:' + color + ';"></div></div>' +
      '<span class="exp-amt">' + fmt(e.amt) + '</span>' +
      '<span class="exp-pct">' + pct + '%</span>' +
      '</div>';
  }).join('');
  document.getElementById('total-spent-label').textContent = fmt(total) + ' total';
}
 
function renderBudgetTrack() {
  const spent = totalSpent();
  const pct = Math.min(100, Math.round(spent / state.budget * 100));
  const fill = document.getElementById('budget-fill');
  fill.style.width = pct + '%';
  fill.style.background = pct > 85 ? '#E24B4A' : pct > 65 ? '#BA7517' : '#639922';
  document.getElementById('bt-spent').textContent = fmt(spent) + ' spent';
  document.getElementById('bt-budget').textContent = 'of ' + fmt(state.budget);
}
 
function renderAIInsights() {
  document.getElementById('ai-insight').textContent = state.insight;
  document.getElementById('ai-risk').textContent = state.risk;
  document.getElementById('ai-save').textContent = state.save;
}
 
// ── Charts ─────────────────────────────────────────────────────────────────
let donutChart = null, lineChart = null;
 
function renderDonut() {
  const labels = state.expenses.map(e => e.cat);
  const data = state.expenses.map(e => Number(e.amt));
  const colors = state.expenses.map(e => CAT_COLORS[e.cat] || '#888780');
  const total = data.reduce((a, b) => a + b, 0);
 
  const legend = document.getElementById('donut-legend');
  legend.innerHTML = labels.map((l, i) =>
    '<span><span class="legend-swatch" style="background:' + colors[i] + ';"></span>' + l + ' (' + (total ? Math.round(data[i] / total * 100) : 0) + '%)</span>'
  ).join('');
 
  if (donutChart) {
    donutChart.data.labels = labels;
    donutChart.data.datasets[0].data = data;
    donutChart.data.datasets[0].backgroundColor = colors;
    donutChart.update();
    return;
  }
  donutChart = new Chart(document.getElementById('donutChart'), {
    type: 'doughnut',
    data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#fff', hoverOffset: 4 }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '62%',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: function(ctx) { return ' ' + ctx.label + ': ' + fmt(ctx.parsed); } } },
      },
    },
  });
}
 
function renderLine() {
  const base = totalSpent();
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  const data = [0, Math.round(base * 0.12), Math.round(base * 0.31), Math.round(base * 0.55), Math.round(base * 0.78), base];
 
  if (lineChart) {
    lineChart.data.datasets[0].data = data;
    lineChart.update();
    return;
  }
  lineChart = new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Cumulative spend',
        data, borderColor: '#185FA5', backgroundColor: '#E6F1FB',
        fill: true, tension: 0.35, pointRadius: 3, pointBackgroundColor: '#185FA5', borderWidth: 2,
      }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: function(ctx) { return ' ' + fmt(ctx.parsed.y); } } },
      },
      scales: {
        x: { ticks: { font: { size: 11 }, autoSkip: false } },
        y: { ticks: { font: { size: 11 }, callback: function(v) { return '\u20B9' + Math.round(v / 1000) + 'k'; } }, beginAtZero: true },
      },
    },
  });
}
 
function renderExpTable() {
  const tbody = document.getElementById('exp-tbody');
  tbody.innerHTML = state.expenses.map(function(e, i) {
    const bg = CAT_COLORS[e.cat] ? CAT_COLORS[e.cat] + '22' : '#EAF3DE';
    const col = CAT_COLORS[e.cat] || '#27500A';
    return '<tr>' +
      '<td><span class="cat-badge" style="background:' + bg + ';color:' + col + ';">' + e.cat + '</span></td>' +
      '<td style="font-weight:500;">' + fmt(e.amt) + '</td>' +
      '<td style="color:#5F5E5A;">' + (e.note || '—') + '</td>' +
      '<td style="color:#888780;">' + (e.date || '—') + '</td>' +
      '<td><button class="del-btn" onclick="deleteExpense(' + i + ')">&times;</button></td>' +
      '</tr>';
  }).join('');
  document.getElementById('exp-count').textContent = state.expenses.length + ' entries';
}
 
// ── Expense CRUD ───────────────────────────────────────────────────────────
document.getElementById('add-btn').addEventListener('click', function() {
  const cat = document.getElementById('new-cat').value;
  const amt = parseFloat(document.getElementById('new-amt').value);
  const note = document.getElementById('new-note').value.trim();
  const date = document.getElementById('new-date').value || today();
  if (!amt || amt <= 0) { alert('Please enter a valid amount.'); return; }
  state.expenses.push({ cat, amt, note, date });
  document.getElementById('new-amt').value = '';
  document.getElementById('new-note').value = '';
  saveState();
  renderAll();
});
 
function deleteExpense(i) {
  if (confirm('Delete this expense?')) {
    state.expenses.splice(i, 1);
    saveState();
    renderAll();
  }
}
 
// ── Panel navigation ───────────────────────────────────────────────────────
function showPanel(name) {
  document.querySelectorAll('.panel').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.nav-item').forEach(function(n) { n.classList.remove('active'); });
  document.getElementById('panel-' + name).classList.add('active');
  document.querySelector('[data-panel="' + name + '"]').classList.add('active');
}
 
document.querySelectorAll('.nav-item').forEach(function(item) {
  item.addEventListener('click', function(e) {
    e.preventDefault();
    showPanel(item.dataset.panel);
  });
});
 
// ── Crop / season selectors ────────────────────────────────────────────────
document.getElementById('crop-sel').addEventListener('change', function(e) {
  if (confirm('Switch crop? This will load default expenses for the new crop.')) {
    resetCrop(e.target.value);
    saveState();
    renderAll();
  } else {
    e.target.value = state.cropKey;
  }
});
 
document.getElementById('season-sel').addEventListener('change', function(e) {
  state.season = e.target.value;
  saveState();
  renderPageHeader();
});
 
// ── Settings ───────────────────────────────────────────────────────────────
document.getElementById('save-settings').addEventListener('click', function() {
  state.farmName = document.getElementById('s-farm-name').value;
  state.location = document.getElementById('s-location').value;
  state.acres = parseFloat(document.getElementById('s-acres').value) || 5;
  state.budget = parseFloat(document.getElementById('s-budget').value) || 80000;
  const key = document.getElementById('s-api-key').value.trim();
  if (key) state.apiKey = key;
  saveState();
  renderAll();
  const msg = document.getElementById('settings-msg');
  msg.style.display = 'block';
  setTimeout(function() { msg.style.display = 'none'; }, 2500);
});
 
function loadSettingsForm() {
  document.getElementById('s-farm-name').value = state.farmName;
  document.getElementById('s-location').value = state.location;
  document.getElementById('s-acres').value = state.acres;
  document.getElementById('s-budget').value = state.budget;
}
 
// ── AI Chat (Groq — free, no credit card needed) ───────────────────────────
function buildSystemPrompt() {
  const spent = totalSpent();
  const expSummary = state.expenses.map(function(e) { return e.cat + ': Rs.' + e.amt; }).join(', ');
  const seasonText = document.getElementById('season-sel').options[document.getElementById('season-sel').selectedIndex].text;
  return 'You are an expert Indian farm financial advisor specialising in crop budgeting for smallholder farmers in India.\n\n' +
    'Current farm context:\n' +
    '- Farm: ' + state.farmName + ', ' + state.location + '\n' +
    '- Crop: ' + state.cropKey + ' (' + seasonText + ')\n' +
    '- Land: ' + state.acres + ' acres\n' +
    '- Total budget: Rs.' + state.budget + '\n' +
    '- Spent so far: Rs.' + spent + ' (' + Math.round(spent / state.budget * 100) + '%)\n' +
    '- Remaining: Rs.' + (state.budget - spent) + '\n' +
    '- Expense breakdown: ' + (expSummary || 'None yet') + '\n' +
    '- Expected profit: Rs.' + state.profit + ' (' + state.roi + '% ROI)\n\n' +
    'Give practical, actionable advice. Use Indian farming context (MSP rates, PM-KISAN, soil health cards, KCC loans). Keep responses concise and clear. Use Rs. for currency.';
}
 
// OpenAI-compatible message history
const chatMessages = [];
 
async function sendChatMessage(text) {
  const messagesEl = document.getElementById('chat-messages');
 
  messagesEl.innerHTML += '<div class="chat-msg user"><div class="chat-bubble">' + escHtml(text) + '</div></div>';
  chatMessages.push({ role: 'user', content: text });
 
  const typingId = 'typing-' + Date.now();
  messagesEl.innerHTML += '<div class="chat-msg assistant" id="' + typingId + '"><div class="chat-bubble"><div class="typing"><span></span><span></span><span></span></div></div></div>';
  messagesEl.scrollTop = messagesEl.scrollHeight;
 
  const apiKey = state.apiKey;
  if (!apiKey) {
    document.getElementById(typingId).outerHTML =
      '<div class="chat-msg assistant"><div class="chat-bubble">' +
      'Please add your <strong>Groq API key</strong> in <strong>Settings</strong> to enable AI responses.<br><br>' +
      'Get a completely <strong>free</strong> key (no credit card) at <a href="https://console.groq.com/keys" target="_blank">console.groq.com/keys</a>' +
      '</div></div>';
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return;
  }
 
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 800,
        temperature: 0.7,
        messages: [{ role: 'system', content: buildSystemPrompt() }].concat(chatMessages),
      }),
    });
 
    const data = await res.json();
    if (!res.ok) throw new Error(data.error && data.error.message ? data.error.message : JSON.stringify(data));
 
    const reply = data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : 'No response received.';
    chatMessages.push({ role: 'assistant', content: reply });
 
    document.getElementById(typingId).outerHTML =
      '<div class="chat-msg assistant"><div class="chat-bubble">' + formatMarkdown(reply) + '</div></div>';
  } catch (err) {
    document.getElementById(typingId).outerHTML =
      '<div class="chat-msg assistant"><div class="chat-bubble" style="color:#E24B4A;">' +
      'Error: ' + escHtml(err.message) + '<br><br>Make sure your Groq API key is correct in <strong>Settings</strong>.' +
      '</div></div>';
  }
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
 
function askQuestion(q) {
  document.getElementById('chat-input').value = q;
  sendChatMessage(q);
  document.getElementById('chat-input').value = '';
}
 
document.getElementById('chat-send').addEventListener('click', function() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  sendChatMessage(text);
});
 
document.getElementById('chat-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') document.getElementById('chat-send').click();
});
 
// ── Export CSV ─────────────────────────────────────────────────────────────
function exportCSV() {
  const rows = [['Category', 'Amount (Rs.)', 'Note', 'Date']];
  state.expenses.forEach(function(e) { rows.push([e.cat, e.amt, e.note || '', e.date || '']); });
  rows.push([]);
  rows.push(['Total spent', totalSpent(), '', '']);
  rows.push(['Budget', state.budget, '', '']);
  rows.push(['Remaining', state.budget - totalSpent(), '', '']);
  rows.push(['Expected profit', state.profit, '', '']);
 
  const csv = rows.map(function(r) { return r.map(function(c) { return '"' + c + '"'; }).join(','); }).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'farm_budget_' + state.cropKey + '_' + today() + '.csv';
  a.click();
}
 
// ── Utilities ──────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
 
function formatMarkdown(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '• $1')
    .replace(/\n/g, '<br>');
}
 
// ── Init ───────────────────────────────────────────────────────────────────
loadState();
document.getElementById('crop-sel').value = state.cropKey;
loadSettingsForm();
renderAll();
