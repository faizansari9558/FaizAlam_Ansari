const root = document.documentElement;
const theme = document.querySelector('#theme');
const header = document.querySelector('.bar');
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
const contact = document.querySelector('#contact-form');

function applyTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'light' ? 'Dark mode' : 'Light mode';
}
applyTheme(root.dataset.theme || 'dark');
theme.addEventListener('click', () => {
  const value = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(value);
  try {
    localStorage.setItem('faiz-theme', value);
  } catch {
    // The selected theme still applies for this page.
  }
});

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
header.classList.add('interactive');
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

contact?.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(contact);
  const body = [values.get('message'), '', values.get('name'), values.get('email')].join('\n');
  location.href = 'mailto:faizansari9558@gmail.com?subject=Portfolio%20enquiry&body=' + encodeURIComponent(body);
});

