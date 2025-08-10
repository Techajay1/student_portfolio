

const themeBtn = document.getElementById('themeToggle');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');

  if (document.body.classList.contains('light')) {

    document.body.style.background = 'white';
    document.body.style.color = 'black';
    themeBtn.textContent = '🌙';
  } else {

    document.body.style.backgroundColor = '#121212';
    document.body.style.color = 'white';
    themeBtn.textContent = '☀️';
  }
});



function openProject(el) {
  const title = el.dataset.title;
  const desc = el.dataset.desc;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modal').classList.add('active');
}
function closeModal() {
  document.getElementById('modal').classList.remove('active')
}
document.getElementById('modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal() });


function openSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' })

}


