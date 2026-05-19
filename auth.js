// ========== SKILLSTACK - AUTH ENGINE ==========

let currentUser = { name: '', email: '' };
const screens = ['welcome-screen','register-screen','login-screen','dashboard-screen'];
let screenHistory = [];

// Toast
function toast(msg, type = '') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

// Navigate
function navigateTo(screenId) {
  screenHistory.push(document.querySelector('.screen.active').id);
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// Google Login
function googleLogin() {
  toast('Google Sign-In coming soon', '');
}

// Email Register
function emailRegister() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!name) { toast('Enter your full name', 'error'); return; }
  if (!email || !email.includes('@') || !email.includes('.')) { toast('Enter a valid email', 'error'); return; }
  if (!password || password.length < 6) { toast('Password must be 6+ characters', 'error'); return; }

  currentUser = { name, email };
  toast('Account created! Welcome, ' + name, 'success');
  setTimeout(() => enterDashboard(), 600);
}

// Email Login
function emailLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  if (!email || !email.includes('@') || !email.includes('.')) { toast('Enter a valid email', 'error'); return; }
  if (!password) { toast('Enter your password', 'error'); return; }

  currentUser = { name: email.split('@')[0], email };
  toast('Welcome back!', 'success');
  setTimeout(() => enterDashboard(), 600);
}

// Dashboard entry with skeleton
function enterDashboard() {
  navigateTo('dashboard-screen');
  document.getElementById('skeleton-wrap').style.display = 'block';
  document.getElementById('dash-content').style.display = 'none';

  setTimeout(() => {
    document.getElementById('skeleton-wrap').style.display = 'none';
    document.getElementById('dash-content').style.display = 'block';
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-email').textContent = currentUser.email;
    document.getElementById('user-avatar-dash').textContent = currentUser.name.charAt(0).toUpperCase();
    updateGreeting();
  }, 1200);
}

// Greeting
function updateGreeting() {
  const h = new Date().getHours();
  const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('dash-greeting').textContent = g;
}

// Password toggle
function togglePassword(fieldId, btn) {
  const field = document.getElementById(fieldId);
  const isPass = field.type === 'password';
  field.type = isPass ? 'text' : 'password';
  btn.textContent = isPass ? '🙈' : '👁️';
}

// Logout
function logout() {
  if (confirm('Sign out of SkillStack?')) {
    currentUser = { name: '', email: '' };
    ['name','email','password','login-email','login-password'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('welcome-screen').classList.add('active');
  }
}

// ========== INIT ==========
window.addEventListener('DOMContentLoaded', () => {
  // Loading screen
  setTimeout(() => {
    document.getElementById('loading-screen').classList.add('hidden');
  }, 1500);

  // Typing animation
  const phrases = [
    'Learn web development.',
    'Master UI/UX design.',
    'Dive into data science.',
    'Stack your skills.'
  ];
  let pi = 0, ci = 0, deleting = false;
  const el = document.getElementById('typing-text');

  setInterval(() => {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.substring(0, ci);
      ci++;
      if (ci > phrase.length) { deleting = true; setTimeout(() => {}, 1200); }
    } else {
      el.textContent = phrase.substring(0, ci);
      ci--;
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
  }, 60);

  // Password strength
  const pwdField = document.getElementById('password');
  if (pwdField) {
    pwdField.addEventListener('input', () => {
      const v = pwdField.value;
      const bar = document.getElementById('password-strength');
      let strength = 0;
      if (v.length >= 6) strength += 25;
      if (v.length >= 8) strength += 25;
      if (/[A-Z]/.test(v)) strength += 25;
      if (/[0-9]/.test(v)) strength += 25;
      const colors = ['#f87171','#fbbf24','#facc15','#34d399'];
      const idx = strength <= 25 ? 0 : strength <= 50 ? 1 : strength <= 75 ? 2 : 3;
      bar.innerHTML = `<div style="width:${strength}%;background:${colors[idx]};height:100%;border-radius:5px;transition:all 0.3s"></div>`;
    });
  }
});