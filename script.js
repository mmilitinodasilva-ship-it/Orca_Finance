// ========== SISTEMA DE TEMAS ==========
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  showToast(next === 'dark' ? '🌙 Tema escuro ativado' : '☀️ Tema claro ativado');
});

// ========== TRADUÇÃO MULTILÍNGUE ==========
const translations = {
  pt: {
    'lang-code': 'PT',
    'nav-home': 'Início', 'nav-about': 'Sobre', 'nav-courses': 'Cursos',
    'nav-differentials': 'Diferenciais', 'nav-testimonials': 'Depoimentos', 'nav-contact': 'Contato',
    'hero-title': 'Transforme seu futuro através da tecnologia.',
    'hero-subtitle': 'Aprenda programação, desenvolvimento web, inteligência artificial e as habilidades mais procuradas pelo mercado.',
    'hero-courses': 'Conhecer Cursos', 'hero-enroll': 'Inscreva-se Agora',
    'stat-students': 'alunos formados', 'stat-courses': 'cursos disponíveis', 'stat-partners': 'empresas parceiras',
    'about-title': 'Sobre a TechVerse Academy',
    'about-text': 'Somos uma escola de tecnologia focada em formar profissionais preparados para o mercado.',
    'mission': 'Missão:', 'mission-text': 'Transformar vidas através da educação tecnológica.',
    'vision': 'Visão:', 'vision-text': 'Ser referência em ensino tech na América Latina.',
    'courses-title': 'Nossos Cursos',
    'filter-all': 'Todos',
    'compare-text': 'Comparar cursos (máx. 3):', 'compare-btn': 'Comparar', 'clear-compare': 'Limpar',
    'compare-title': 'Comparação de Cursos',
    'differentials-title': 'Por que estudar na TechVerse?',
    'diff1': 'Certificação Reconhecida', 'diff2': 'Aulas 100% Práticas',
    'diff3': 'Professores Especialistas', 'diff4': 'Projetos Reais',
    'diff5': 'Suporte aos Alunos', 'diff6': 'Comunidade Exclusiva',
    'careers-title': 'Áreas de Atuação',
    'methodology-title': 'Nossa Metodologia',
    'step1': 'Aprender', 'step2': 'Praticar', 'step3': 'Projetos', 'step4': 'Portfólio', 'step5': 'Empregar',
    'testimonials-title': 'O que nossos alunos dizem',
    'partners-title': 'Empresas Parceiras',
    'simulator-title': 'Simulador de Carreira',
    'sim-area': 'Área de interesse', 'sim-level': 'Nível atual', 'sim-btn': 'Simular',
    'faq-title': 'Perguntas Frequentes',
    'faq1-q': 'Preciso ter experiência?', 'faq1-a': 'Não! Temos cursos para todos os níveis.',
    'faq2-q': 'Recebo certificado?', 'faq2-a': 'Sim, todos os cursos oferecem certificado digital.',
    'faq3-q': 'Os cursos são online?', 'faq3-a': 'Sim, 100% online com aulas ao vivo e gravadas.',
    'faq4-q': 'Existe suporte?', 'faq4-a': 'Sim, suporte via chat, fórum e mentorias.',
    'faq5-q': 'Os cursos possuem projetos práticos?', 'faq5-a': 'Sim! Todos incluem projetos reais.',
    'newsletter-title': 'Receba conteúdos exclusivos sobre tecnologia', 'subscribe': 'Inscrever',
    'contact-title': 'Fale Conosco', 'send': 'Enviar Mensagem',
    'footer-rights': '© 2025 TechVerse Academy. Todos os direitos reservados.',
    'footer-courses': 'Cursos', 'footer-legal': 'Legal',
    'terms': 'Termos de Uso', 'privacy': 'Política de Privacidade'
  },
  en: {
    'lang-code': 'EN',
    'nav-home': 'Home', 'nav-about': 'About', 'nav-courses': 'Courses',
    'nav-differentials': 'Differentials', 'nav-testimonials': 'Testimonials', 'nav-contact': 'Contact',
    'hero-title': 'Transform your future through technology.',
    'hero-subtitle': 'Learn programming, web development, AI and the most sought-after skills.',
    'hero-courses': 'Explore Courses', 'hero-enroll': 'Enroll Now',
    'stat-students': 'graduates', 'stat-courses': 'courses', 'stat-partners': 'partners',
    'about-title': 'About TechVerse Academy',
    'about-text': 'A tech school focused on preparing professionals for the market.',
    'mission': 'Mission:', 'mission-text': 'Transform lives through tech education.',
    'vision': 'Vision:', 'vision-text': 'Be a reference in tech education in Latin America.',
    'courses-title': 'Our Courses',
    'filter-all': 'All',
    'compare-text': 'Compare courses (max 3):', 'compare-btn': 'Compare', 'clear-compare': 'Clear',
    'compare-title': 'Course Comparison',
    'differentials-title': 'Why study at TechVerse?',
    'diff1': 'Recognized Certification', 'diff2': '100% Hands-on',
    'diff3': 'Expert Instructors', 'diff4': 'Real Projects',
    'diff5': 'Student Support', 'diff6': 'Exclusive Community',
    'careers-title': 'Career Paths',
    'methodology-title': 'Our Methodology',
    'step1': 'Learn', 'step2': 'Practice', 'step3': 'Projects', 'step4': 'Portfolio', 'step5': 'Get Hired',
    'testimonials-title': 'What our students say',
    'partners-title': 'Partner Companies',
    'simulator-title': 'Career Simulator',
    'sim-area': 'Interest area', 'sim-level': 'Current level', 'sim-btn': 'Simulate',
    'faq-title': 'FAQ',
    'faq1-q': 'Do I need experience?', 'faq1-a': 'No! We have courses for all levels.',
    'faq2-q': 'Do I get a certificate?', 'faq2-a': 'Yes, all courses offer a digital certificate.',
    'faq3-q': 'Are courses online?', 'faq3-a': 'Yes, 100% online with live and recorded classes.',
    'faq4-q': 'Is there support?', 'faq4-a': 'Yes, support via chat, forum and mentorship.',
    'faq5-q': 'Are there practical projects?', 'faq5-a': 'Yes! All modules include real projects.',
    'newsletter-title': 'Receive exclusive tech content', 'subscribe': 'Subscribe',
    'contact-title': 'Contact Us', 'send': 'Send Message',
    'footer-rights': '© 2025 TechVerse Academy. All rights reserved.',
    'footer-courses': 'Courses', 'footer-legal': 'Legal',
    'terms': 'Terms of Use', 'privacy': 'Privacy Policy'
  }
  // ES e FR seguem estrutura similar
};

let currentLang = localStorage.getItem('lang') || 'pt';
const btnLang = document.getElementById('btnLang');
const langDropdown = document.getElementById('langDropdown');

function applyLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
  btnLang.querySelector('span').textContent = translations[lang]['lang-code'];
  localStorage.setItem('lang', lang);
}

btnLang.addEventListener('click', () => langDropdown.classList.toggle('show'));
document.querySelectorAll('.lang-option').forEach(btn => {
  btn.addEventListener('click', (e) => {
    currentLang = e.target.dataset.lang;
    applyLanguage(currentLang);
    langDropdown.classList.remove('show');
    showToast(`🌐 Idioma: ${e.target.textContent}`);
  });
});
applyLanguage(currentLang);

// ========== MENU MOBILE ==========
const hamburger = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', navMenu.classList.contains('open'));
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// ========== HEADER SCROLL ==========
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// ========== PROGRESS BAR ==========
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight) * 100 + '%';
});

// ========== CONTADORES ANIMADOS ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.classList.contains('hero-stats')) animateCounters();
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.section').forEach(s => observer.observe(s));
document.querySelector('.hero-stats')?.observer?.observe(document.querySelector('.hero-stats'));

function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    const prefix = counter.getAttribute('data-prefix') || '';
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = prefix + Math.floor(progress * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// ========== DADOS DOS CURSOS ==========
const coursesData = [
  { id: 1, name: 'Desenvolvimento Web', icon: '🌐', category: 'frontend', duration: '6 meses', level: 'Iniciante', cert: true, desc: 'HTML, CSS, JavaScript e React.' },
  { id: 2, name: 'Back-End com Node.js', icon: '⚙️', category: 'backend', duration: '8 meses', level: 'Intermediário', cert: true, desc: 'Node.js, APIs REST e bancos de dados.' },
  { id: 3, name: 'Python para Dados', icon: '🐍', category: 'data', duration: '5 meses', level: 'Iniciante', cert: true, desc: 'Python, Pandas e visualização de dados.' },
  { id: 4, name: 'Inteligência Artificial', icon: '🤖', category: 'data', duration: '10 meses', level: 'Avançado', cert: true, desc: 'Machine Learning e IA Generativa.' },
  { id: 5, name: 'Desenvolvimento Mobile', icon: '📱', category: 'mobile', duration: '7 meses', level: 'Intermediário', cert: true, desc: 'Flutter e React Native.' },
  { id: 6, name: 'Cibersegurança', icon: '🔒', category: 'security', duration: '9 meses', level: 'Avançado', cert: true, desc: 'Ethical Hacking e segurança da informação.' }
];

let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let compareList = JSON.parse(localStorage.getItem('compareList') || '[]');

function renderCourses(filter = 'all', search = '') {
  const grid = document.getElementById('coursesGrid');
  grid.innerHTML = coursesData
    .filter(c => (filter === 'all' || c.category === filter) && c.name.toLowerCase().includes(search.toLowerCase()))
    .map(course => `
      <div class="course-card glass">
        <button class="favorite-btn ${favorites.includes(course.id) ? 'favorited' : ''}" onclick="toggleFavorite(${course.id})" aria-label="Favoritar curso">${favorites.includes(course.id) ? '⭐' : '☆'}</button>
        <div class="course-icon">${course.icon}</div>
        <h3>${course.name}</h3>
        <p>${course.desc}</p>
        <div class="course-duration">⏱️ ${course.duration}</div>
        <div class="course-actions">
          <button class="btn btn-sm btn-outline" onclick="addToCompare(${course.id})">Comparar</button>
          <a href="#contato" class="btn btn-sm btn-primary">Saiba Mais</a>
        </div>
      </div>
    `).join('');
}

function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
  localStorage.setItem('favorites', JSON.stringify(favorites));
  renderCourses(document.querySelector('.filter-btn.active')?.dataset.filter || 'all', document.getElementById('courseSearch')?.value || '');
  showToast(favorites.includes(id) ? '⭐ Curso favoritado!' : 'Curso removido dos favoritos');
}

function addToCompare(id) {
  if (compareList.includes(id)) {
    compareList = compareList.filter(c => c !== id);
  } else {
    if (compareList.length >= 3) { showToast('⚠️ Máximo 3 cursos para comparação'); return; }
    compareList.push(id);
  }
  localStorage.setItem('compareList', JSON.stringify(compareList));
  updateComparisonBar();
  showToast('📊 Lista de comparação atualizada');
}

function updateComparisonBar() {
  const slots = document.getElementById('comparisonSlots');
  slots.innerHTML = compareList.map(id => {
    const course = coursesData.find(c => c.id === id);
    return course ? `<span class="compare-slot">${course.name} <button onclick="addToCompare(${id})">&times;</button></span>` : '';
  }).join('');
}

document.getElementById('compareBtn').addEventListener('click', () => {
  if (compareList.length < 2) { showToast('Selecione pelo menos 2 cursos'); return; }
  const modal = document.getElementById('compareModal');
  const table = document.getElementById('compareTable');
  table.innerHTML = compareList.map(id => coursesData.find(c => c.id === id)).map(c => `
    <div><strong>${c.name}</strong></div>
    <div>⏱️ ${c.duration}</div>
    <div>📊 ${c.level}</div>
    <div>📜 ${c.cert ? 'Certificado' : 'Sem certificado'}</div>
  `).join('');
  modal.classList.add('show');
});

document.getElementById('clearCompare').addEventListener('click', () => {
  compareList = [];
  localStorage.setItem('compareList', JSON.stringify(compareList));
  updateComparisonBar();
});

document.getElementById('closeCompareModal').addEventListener('click', () => {
  document.getElementById('compareModal').classList.remove('show');
});

// Filtros e pesquisa
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCourses(btn.dataset.filter, document.getElementById('courseSearch').value);
  });
});
document.getElementById('courseSearch').addEventListener('input', (e) => {
  renderCourses(document.querySelector('.filter-btn.active')?.dataset.filter || 'all', e.target.value);
});

// Inicializar
renderCourses();
updateComparisonBar();

// ========== CARREIRAS ==========
const careers = ['Desenvolvedor Front-End', 'Desenvolvedor Back-End', 'Full Stack', 'Cientista de Dados', 'Analista de Sistemas', 'Especialista em IA', 'Engenheiro de Software'];
document.getElementById('careersGrid').innerHTML = careers.map(c => `<div class="career-card glass">💼 ${c}</div>`).join('');

// ========== DEPOIMENTOS ==========
const testimonials = [
  { name: 'Maria Silva', course: 'Desenvolvimento Web', stars: 5, text: 'Transformou minha carreira! Consegui emprego em 3 meses.' },
  { name: 'João Pedro', course: 'Data Science', stars: 5, text: 'Conteúdo prático e professores incríveis.' },
  { name: 'Ana Costa', course: 'Mobile', stars: 5, text: 'A melhor decisão que tomei.' },
  { name: 'Carlos Lima', course: 'Cibersegurança', stars: 5, text: 'Reconhecimento no mercado.' },
  { name: 'Fernanda Rocha', course: 'IA', stars: 5, text: 'Projetos reais fizeram a diferença.' },
  { name: 'Rafael Souza', course: 'Back-End', stars: 5, text: 'Suporte excelente!' }
];
const track = document.getElementById('carouselTrack');
track.innerHTML = testimonials.map(t => `
  <div class="testimonial-card glass">
    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Ccircle cx='30' cy='30' r='30' fill='%23CBD5E1'/%3E%3C/svg%3E" alt="${t.name}">
    <p>"${t.text}"</p>
    <div class="stars">${'★'.repeat(t.stars)}</div>
    <strong>${t.name}</strong>
    <div>${t.course}</div>
  </div>
`).join('');

let carouselIdx = 0;
function updateCarousel() { track.style.transform = `translateX(-${carouselIdx * 320}px)`; }
document.getElementById('nextBtn').addEventListener('click', () => {
  carouselIdx = (carouselIdx + 1) % testimonials.length;
  updateCarousel();
});
document.getElementById('prevBtn').addEventListener('click', () => {
  carouselIdx = (carouselIdx - 1 + testimonials.length) % testimonials.length;
  updateCarousel();
});
setInterval(() => { carouselIdx = (carouselIdx + 1) % testimonials.length; updateCarousel(); }, 4000);

// ========== PARCEIROS ==========
const partners = ['TechCorp', 'InnovaSoft', 'DataLab', 'CloudSys', 'SecuNet', 'AppMasters'];
document.getElementById('partnersGrid').innerHTML = partners.map(p => `<div class="partner-logo glass">${p}</div>`).join('');

// ========== FAQ ACCORDION ==========
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    item.classList.toggle('active');
    btn.setAttribute('aria-expanded', item.classList.contains('active'));
  });
});

// ========== SIMULADOR DE CARREIRA ==========
document.getElementById('simulateBtn').addEventListener('click', () => {
  const area = document.getElementById('areaInterest').value;
  const level = document.getElementById('levelCurrent').value;
  const suggestions = {
    frontend: { beginner: 'Desenvolvimento Web', intermediate: 'React Avançado', advanced: 'Full Stack' },
    backend: { beginner: 'Back-End com Node.js', intermediate: 'Arquitetura de Software', advanced: 'DevOps' },
    data: { beginner: 'Python para Dados', intermediate: 'Machine Learning', advanced: 'IA Generativa' },
    mobile: { beginner: 'Flutter Básico', intermediate: 'React Native', advanced: 'Apps Nativos' }
  };
  const suggestion = suggestions[area]?.[level] || 'Curso personalizado';
  document.getElementById('simulatorResult').innerHTML = `<strong>Recomendação:</strong> ${suggestion}`;
});

// ========== NEWSLETTER & CONTATO ==========
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('newsEmail').value;
  if (email.includes('@')) { showToast('📧 Inscrição realizada!'); e.target.reset(); }
  else showToast('E-mail inválido');
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  if (name && email.includes('@')) { showToast('✅ Mensagem enviada com sucesso!'); e.target.reset(); }
  else showToast('Preencha nome e e-mail corretamente');
});

// ========== BOTÕES FLUTUANTES ==========
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => backBtn.classList.toggle('visible', window.scrollY > 500));
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.getElementById('whatsappBtn').addEventListener('click', () => {
  window.open('https://wa.me/?text=' + encodeURIComponent('Olá! Gostaria de saber mais sobre os cursos da escola.'), '_blank');
});

// ========== CHATBOT ==========
const chatbotWindow = document.getElementById('chatbotWindow');
document.getElementById('chatbotBtn').addEventListener('click', () => chatbotWindow.classList.toggle('open'));
document.getElementById('closeChatbot').addEventListener('click', () => chatbotWindow.classList.remove('open'));

const chatbotBody = document.getElementById('chatbotBody');
document.getElementById('sendChatbot').addEventListener('click', sendMessage);
document.getElementById('chatbotInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

function sendMessage() {
  const input = document.getElementById('chatbotInput');
  const msg = input.value.trim();
  if (!msg) return;
  chatbotBody.innerHTML += `<div class="user-message">${msg}</div>`;
  input.value = '';
  const resp = getBotResponse(msg.toLowerCase());
  setTimeout(() => { chatbotBody.innerHTML += `<div class="bot-message">${resp}</div>`; chatbotBody.scrollTop = chatbotBody.scrollHeight; }, 500);
}

function getBotResponse(q) {
  if (q.includes('curso') || q.includes('escolher')) return 'Recomendamos começar por Desenvolvimento Web se for iniciante!';
  if (q.includes('certific')) return 'Sim, todos os cursos oferecem certificado digital reconhecido.';
  if (q.includes('duraç') || q.includes('tempo')) return 'A maioria dura de 5 a 10 meses, dependendo do curso.';
  if (q.includes('inscrev') || q.includes('matrícula')) return 'Acesse a seção de contato ou clique em Inscreva-se Agora!';
  return 'Posso ajudar com dúvidas sobre cursos, certificação, duração ou inscrição. Pergunte!';
}

// ========== COMPARTILHAMENTO ==========
if (navigator.share) {
  document.querySelector('.hero-buttons')?.addEventListener('click', () => {
    navigator.share({ title: 'TechVerse Academy', text: 'Transforme seu futuro na tecnologia!', url: window.location.href }).catch(() => {});
  });
}

// ========== BACK TO TOP ==========
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));