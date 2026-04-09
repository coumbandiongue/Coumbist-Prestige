// ===== NAVIGATION =====
const sections = ['accueil', 'coiffures', 'apropos', 'contact', 'rdv'];
const navLinks = document.querySelectorAll('.nav-links a');

function showSection(id, clickedEl) {
  sections.forEach(s => {
    const el = document.getElementById(s);
    el.classList.remove('active');
    if (s === 'accueil') el.style.display = 'none';
    else el.style.display = '';
  });

  const target = document.getElementById(id);
  target.classList.add('active');
  if (id === 'accueil') target.style.display = 'flex';

  // Afficher/masquer le footer
  document.getElementById('site-footer').style.display = 
    (id === 'accueil') ? 'none' : 'block';

  // Mettre à jour le lien actif
  navLinks.forEach(l => l.classList.remove('active'));
  if (clickedEl) {
    clickedEl.classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialisation Accueil
document.getElementById('accueil').style.display = 'flex';

// ===== MENU MOBILE =====
function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

// ===== SLIDERS COIFFURES =====
const sliderState = [0, 0, 0, 0, 0, 0];

function updateSlider(idx) {
  const container = document.querySelector(`[data-slider="${idx}"]`);
  if (!container) return;
  const slides = container.querySelectorAll('.slide');
  
  slides.forEach((s, i) => {
    s.classList.remove('active');
    if (i === sliderState[idx]) s.classList.add('active');
  });
}

// Initialisation forcée des sliders au chargement
document.addEventListener("DOMContentLoaded", () => {
    for(let i=0; i<6; i++) updateSlider(i);
});

function nextSlide(idx) {
  sliderState[idx] = (sliderState[idx] + 1) % 3;
  updateSlider(idx);
}

function prevSlide(idx) {
  sliderState[idx] = (sliderState[idx] + 2) % 3; // +2 pour faire -1 sur un cycle de 3
  updateSlider(idx);
}

// Défilement automatique toutes les 5 secondes
setInterval(() => {
  for (let i = 0; i < 6; i++) nextSlide(i);
}, 5000);

// ===== FORMULAIRE RENDEZ-VOUS =====
function submitRdv() {
  const nom = document.getElementById('rdvNom').value.trim();
  const prenom = document.getElementById('rdvPrenom').value.trim();
  const tel = document.getElementById('rdvTel').value.trim();

  if (!nom || !prenom || !tel) {
    alert('Veuillez remplir tous les champs.');
    return;
  }

  document.getElementById('rdvFormFields').style.display = 'none';
  document.querySelector('.rdv-intro').style.display = 'none';
  document.getElementById('rdvSuccess').classList.add('show');
}

function resetRdv() {
  document.getElementById('rdvNom').value = '';
  document.getElementById('rdvPrenom').value = '';
  document.getElementById('rdvTel').value = '';
  document.getElementById('rdvFormFields').style.display = 'block';
  document.querySelector('.rdv-intro').style.display = 'block';
  document.getElementById('rdvSuccess').classList.remove('show');
}
