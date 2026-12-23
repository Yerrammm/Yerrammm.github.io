const get = id => document.getElementById(id);
const menu = get('menu'), links = get('links'), theme = get('theme');
get('year').textContent = new Date().getFullYear();

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.textContent = open ? '×' : '☰';
}
document.addEventListener('click', event => {
  setMenu(menu.contains(event.target) && !links.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.textContent = dark ? '☀' : '☾';
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
let saved;
try { saved = localStorage.getItem('portfolio-theme'); } catch {}
applyTheme(saved === 'dark');
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  applyTheme(dark);
  try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
};

const dialog = document.querySelector('dialog');
const image = dialog.querySelector('img');
document.querySelectorAll('.preview').forEach(button => {
  button.onclick = () => {
    const source = button.querySelector('img');
    image.src = source.src;
    image.alt = source.alt;
    dialog.showModal();
  };
});
get('close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };

function highlight() {
  const sections = [...document.querySelectorAll('section')];
  const current = sections.filter(section => section.getBoundingClientRect().top <= 130).pop();
  for (const link of links.children) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlight, {passive:true});
highlight();
