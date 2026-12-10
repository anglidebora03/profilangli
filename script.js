// Navigasi mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}

// Login demo sisi-klien. Bukan autentikasi untuk aplikasi produksi.
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  const message = document.getElementById('formMessage');
  loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    if (username === 'Angli' && password === 'password') {
      sessionStorage.setItem('portfolioDemoLoggedIn', 'true');
      window.location.href = 'dashboard.html';
    } else {
      message.textContent = 'Username atau password belum sesuai. Silakan coba lagi.';
    }
  });
  const showPassword = document.querySelector('.show-password');
  if (showPassword) showPassword.addEventListener('click', () => {
    const field = document.getElementById('password');
    const visible = field.type === 'password';
    field.type = visible ? 'text' : 'password';
    showPassword.textContent = visible ? 'Sembunyi' : 'Lihat';
  });
}

// Proteksi navigasi dashboard demo selama sesi browser aktif.
if (window.location.pathname.endsWith('dashboard.html') && sessionStorage.getItem('portfolioDemoLoggedIn') !== 'true') {
  window.location.replace('login.html');
}
function logout() {
  sessionStorage.removeItem('portfolioDemoLoggedIn');
  window.location.href = 'login.html';
}
document.getElementById('logoutButton')?.addEventListener('click', logout);
document.getElementById('logoutButton2')?.addEventListener('click', logout);
