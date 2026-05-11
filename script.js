const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');

openMenu.addEventListener('click', () => mobileMenu.classList.add('open'));
closeMenu.addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mobile-links a, .mobile-login-btn').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.tab-panel[data-panel="${btn.dataset.tab}"]`).classList.add('active');
  });
});
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    // Close all other open items
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      if (openItem !== item) openItem.classList.remove('open');
    });
    item.classList.toggle('open');
  });
});
const contactBtn = document.getElementById('contactBtn');
const emailInput = document.getElementById('emailInput');
const inputWrap = document.getElementById('inputWrap');

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
contactBtn.addEventListener('click', () => {
  const val = emailInput.value.trim();
  if (!isValidEmail(val)) {
    inputWrap.classList.add('has-error');
  } else {
    inputWrap.classList.remove('has-error');
    alert('Thank you for subscribing!');
    emailInput.value = '';
  }
});
emailInput.addEventListener('input', () => {
  inputWrap.classList.remove('has-error');
});
emailInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') contactBtn.click();
});