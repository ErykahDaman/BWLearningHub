// ── OmniLearn Global Utilities ──

// Toast notification system
function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ── Dummy Data State ──
const dummySubjects = [
  { id: 'sub-math', name: 'IGCSE Mathematics (Extended)', code: '0580', units: 5, color: '#6c5ce7' },
  { id: 'sub-sci',  name: 'IGCSE Co-ordinated Sciences',   code: '0654', units: 8, color: '#00cec9' },
  { id: 'sub-eng',  name: 'IGCSE English – First Language', code: '0500', units: 4, color: '#4a90d9' },
  { id: 'sub-bus',  name: 'BGCSE Business Studies',         code: '0513', units: 6, color: '#f0c040' }
];

const dummyStudents = [
  { id: 'stu-sarah', name: 'Sarah Smith',  token: 'OMNI-8832-S', weakTopic: 'Algebraic Fractions', score: '68%', subject: 'sub-math', avatar: 'SS' },
  { id: 'stu-thabo', name: 'Thabo Molefe', token: 'OMNI-4119-M', weakTopic: 'Chemical Equations',  score: '74%', subject: 'sub-sci',  avatar: 'TM' }
];

// Init dummy data if not already set
function initDummyData() {
  if (!localStorage.getItem('omni_initialized')) {
    localStorage.setItem('customSubjects', JSON.stringify(dummySubjects));
    localStorage.setItem('customStudents', JSON.stringify(dummyStudents));
    localStorage.setItem('omni_initialized', 'true');
  }
}

// Auth helpers
function getCurrentUser() {
  try { return JSON.parse(localStorage.getItem('omni_user')); } catch { return null; }
}

function setCurrentUser(user) {
  localStorage.setItem('omni_user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('omni_user');
  window.location.href = 'login.html';
}

function requireAuth(role) {
  const user = getCurrentUser();
  if (!user) { window.location.href = 'login.html'; return null; }
  if (role && user.role !== role) { window.location.href = 'account-select.html'; return null; }
  return user;
}

// Populate user chip in sidebar
function populateUserChip(user) {
  const nameEl = document.getElementById('sidebar-user-name');
  const roleEl = document.getElementById('sidebar-user-role');
  const avatarEl = document.getElementById('sidebar-avatar');
  if (nameEl && user) nameEl.textContent = user.name || 'User';
  if (roleEl && user) roleEl.textContent = user.role || '';
  if (avatarEl && user) avatarEl.textContent = (user.name || 'U').split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
}

// Subject progress ring SVG builder
function buildRing(percent, size=56, color='#6c5ce7') {
  const r = (size/2) - 5;
  const circ = 2 * Math.PI * r;
  const fill = circ * (percent/100);
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(108,92,231,0.15)" stroke-width="4"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="4"
      stroke-dasharray="${fill} ${circ}" stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})"/>
  </svg>`;
}

// Mini bar chart builder
function buildMiniChart(values, maxVal) {
  const max = maxVal || Math.max(...values);
  return values.map(v => {
    const h = Math.round((v/max)*56);
    return `<div class="mini-bar" style="height:${h}px" title="${v}%"></div>`;
  }).join('');
}

// Score color helper
function scoreColor(pct) {
  const n = parseInt(pct);
  if (n >= 75) return 'var(--success)';
  if (n >= 50) return 'var(--warning)';
  return 'var(--danger)';
}

// Format date
function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
}

// Run on every page
document.addEventListener('DOMContentLoaded', () => {
  initDummyData();
  const user = getCurrentUser();
  if (user) populateUserChip(user);
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);
});