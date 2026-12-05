const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.course-card')];
const filters = [...document.querySelectorAll('.filter')];
const emptyState = document.getElementById('emptyState');
let activeFilter = 'Todas';

function updateCards() {
  const term = searchInput.value.toLocaleLowerCase('pt-BR').trim();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === 'Todas' || card.dataset.category === activeFilter;
    const matchesSearch = (card.dataset.search + ' ' + card.innerText).toLocaleLowerCase('pt-BR').includes(term);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}
searchInput.addEventListener('input', updateCards);
filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle('active', item === button));
  updateCards();
}));

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
