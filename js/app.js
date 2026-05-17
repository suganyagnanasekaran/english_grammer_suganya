// ============================================
// EnglishMaster Pro — Core App State & Logic
// ============================================

const App = {
  state: {
    xp: 1240,
    coins: 380,
    streak: 7,
    level: 'Intermediate',
    grammarScore: 72,
    pronunciationScore: 65,
    vocabularyScore: 58,
    completedLessons: ['tenses-beginner', 'articles-beginner', 'prepositions-beginner', 'tenses-intermediate'],
    completedQuizzes: 14,
    badges: ['first-lesson', 'week-streak', 'quiz-master'],
    dailyChallenges: { grammar: false, pronunciation: false, vocabulary: false },
    wordOfDay: null,
    lastLogin: null,
  },

  init() {
    this.loadState();
    this.checkStreak();
    this.markActiveNav();
    this.initToasts();
    this.animatePageIn();
  },

  loadState() {
    const saved = localStorage.getItem('englishmaster_state');
    if (saved) Object.assign(this.state, JSON.parse(saved));
  },

  saveState() {
    localStorage.setItem('englishmaster_state', JSON.stringify(this.state));
  },

  checkStreak() {
    const today = new Date().toDateString();
    if (this.state.lastLogin !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (this.state.lastLogin === yesterday) {
        this.state.streak++;
      } else if (this.state.lastLogin && this.state.lastLogin !== yesterday) {
        this.state.streak = 1;
      }
      this.state.lastLogin = today;
      this.saveState();
    }
  },

  addXP(amount) {
    this.state.xp += amount;
    this.state.coins += Math.floor(amount / 5);
    this.saveState();
    this.showXPToast(amount);
  },

  markActiveNav() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.getAttribute('href');
      if (href && (href === page || (page === '' && href === 'index.html'))) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  },

  initToasts() {
    if (!document.querySelector('.toast-container')) {
      const tc = document.createElement('div');
      tc.className = 'toast-container';
      document.body.appendChild(tc);
    }
  },

  showToast(message, type = 'info', duration = 3000) {
    const tc = document.querySelector('.toast-container');
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
    tc.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; toast.style.transition = 'all 0.3s'; setTimeout(() => toast.remove(), 300); }, duration);
  },

  showXPToast(amount) {
    this.showToast(`+${amount} XP earned! 🌟`, 'success');
  },

  animatePageIn() {
    document.querySelectorAll('.animate-on-load').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `all 0.5s ease ${i * 0.08}s`;
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  },

  formatNumber(n) {
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return n.toString();
  },
};

// ── Navigation Helper ──────────────────────
function navigate(page) {
  const pages = { home: 'index.html', learn: 'learn.html', speak: 'speak.html', quiz: 'quiz.html', progress: 'progress.html', profile: 'profile.html' };
  if (pages[page]) window.location.href = pages[page];
}

// ── Confetti ───────────────────────────────
function launchConfetti() {
  const colors = ['#7c3aed', '#06b6d4', '#ec4899', '#f59e0b', '#10b981'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; width:${4 + Math.random() * 8}px; height:${4 + Math.random() * 8}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      left:${Math.random() * 100}vw; top:-10px;
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      z-index:9999; pointer-events:none;
      animation:confetti ${1.5 + Math.random() * 2}s ease-in forwards;
      animation-delay:${Math.random() * 0.5}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// ── Shared Nav HTML ────────────────────────
function renderNav() {
  return `
  <nav class="bottom-nav">
    <a href="index.html" class="nav-item" id="nav-home">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
      <span>Home</span>
    </a>
    <a href="learn.html" class="nav-item" id="nav-learn">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>
      <span>Learn</span>
    </a>
    <a href="speak.html" class="nav-item" id="nav-speak">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
      <span>Speak</span>
    </a>
    <a href="quiz.html" class="nav-item" id="nav-quiz">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
      <span>Tests</span>
    </a>
    <a href="progress.html" class="nav-item" id="nav-progress">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
      <span>Progress</span>
    </a>
    <a href="profile.html" class="nav-item" id="nav-profile">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span>Profile</span>
    </a>
  </nav>`;
}

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
