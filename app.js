'use strict';
const $ = (selector) => document.querySelector(selector);
const themeToggle = $('#theme-toggle');
function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#theme-symbol').textContent = dark ? '☀' : '☾';
  $('#theme-label').textContent = i18n.t(dark ? 'Tema claro' : 'Tema escuro');
  themeToggle.setAttribute('aria-label', i18n.t(dark ? 'Ativar tema claro' : 'Ativar tema escuro'));
  document.querySelector('meta[name="theme-color"]').content = dark ? '#151715' : '#f6f5ee';
}
syncTheme();
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('tx-theme', theme); } catch (_) { /* Tema funciona sem armazenamento. */ }
  syncTheme();
});
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.work').forEach(item => {
      item.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== item.dataset.category;
    });
  });
});
const navLinks = [...document.querySelectorAll('nav a')];
const sections = [...document.querySelectorAll('main > section')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) navLinks.forEach(link => {
      const active = link.getAttribute('href') === '#' + entry.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
sections.forEach(section => observer.observe(section));
$('#copy-email').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('thiago.xavieraguilar1@gmail.com');
    $('#copy-status').textContent = i18n.t('E-mail copiado!');
  } catch (_) { $('#copy-status').textContent = i18n.t('Copie o endereço:') + ' thiago.xavieraguilar1@gmail.com'; }
});
let extractedProfile;
let crawlTimer;

const englishProfileFields = {
  nome: 'name',
  especialidades: 'specialties',
  resumo: 'summary',
  experiencia: 'experience',
  empresa: 'company',
  periodo: 'period',
  cargo: 'role',
  tecnologias: 'technologies',
  contato: 'contact',
  idioma: 'language',
  origem: 'source'
};

function localizeProfileFields(value, language) {
  if (Array.isArray(value)) return value.map(item => localizeProfileFields(item, language));
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      language === 'en' ? (englishProfileFields[key] || key) : key,
      localizeProfileFields(item, language)
    ]));
  }
  return value;
}
document.addEventListener('languagechange', () => {
  syncTheme();
  clearInterval(crawlTimer);
  $('#crawl-output').hidden = true;
  $('#crawl-button').disabled = false;
  $('#copy-status').textContent = '';
});
$('#crawl-button').addEventListener('click', () => {
  clearInterval(crawlTimer);
  $('#crawl-output').hidden = false;
  $('#download-json').hidden = true;
  extractedProfile = localizeProfileFields({
    nome: document.querySelector('.identity > span:last-child').childNodes[0].textContent.trim(),
    especialidades: document.querySelector('.hero .eyebrow').textContent.trim().split(' · ').map(text => text.replace('✳', '').trim()),
    resumo: $('.intro').textContent.trim(),
    experiencia: [...document.querySelectorAll('.job')].map(job => ({
      empresa: job.querySelector('h3').innerText.replace(/\s+/g, ' ').trim(),
      periodo: job.querySelector('.job-meta .mono').textContent.trim(),
      cargo: job.querySelector('.job-meta p').textContent.trim()
    })),
    tecnologias: [...new Set([...document.querySelectorAll('.stack-grid .tags span')].map(tag => tag.textContent.trim()))],
    contato: { email: $('.email').getAttribute('href').replace('mailto:', ''), github: document.querySelector('.side-footer a').href },
    idioma: document.documentElement.lang,
    origem: i18n.t('Conteúdo desta página. Demonstração local; nenhuma requisição a sites externos.')
  }, document.documentElement.lang);
  const messages = ['→ Lendo o conteúdo desta página…', '✓ Perfil e experiências encontrados.', '✓ Tecnologias normalizadas e organizadas.', '✓ Extração concluída. Dados prontos para exportar.'].map(message => i18n.t(message));
  let step = 0;
  $('#crawl-log').textContent = messages[0];
  $('#crawl-button').disabled = true;
  crawlTimer = setInterval(() => {
    step++;
    $('#crawl-log').textContent += '\n' + messages[step];
    if (step === messages.length - 1) {
      clearInterval(crawlTimer);
      $('#crawl-log').textContent += '\n\n' + JSON.stringify(extractedProfile, null, 2);
      $('#download-json').hidden = false;
      $('#crawl-button').disabled = false;
    }
  }, 400);
});
$('#close-output').addEventListener('click', () => {
  clearInterval(crawlTimer);
  $('#crawl-output').hidden = true;
  $('#crawl-button').disabled = false;
});
$('#download-json').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(extractedProfile, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = extractedProfile.language === 'en' ? 'thiago-xavier-profile.json' : 'thiago-xavier-perfil.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// Companion stays outside the document flow and never captures clicks.
(() => {
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const spider = document.createElement('div');
  spider.className = 'mouse-spider';
  spider.setAttribute('aria-hidden', 'true');
  spider.innerHTML = `<svg viewBox="0 0 100 100" fill="none"><g class="spider-legs" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${Array.from({length:8}, () => '<path/>').join('')}</g><ellipse cx="50" cy="57" rx="12" ry="16" class="spider-body"/><ellipse cx="50" cy="39" rx="10" ry="10" class="spider-head"/><circle cx="46" cy="36" r="2" class="spider-eye"/><circle cx="54" cy="36" r="2" class="spider-eye"/><path d="m45 29-3-5m13 5 3-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  document.body.append(spider);
  const legs = [...spider.querySelectorAll('.spider-legs path')];
  let x = 0, y = 0, targetX = 0, targetY = 0, angle = 0, phase = 0;
  let frame = 0, previousTime = 0, initialized = false;
  function drawLegs(movement) {
    legs.forEach((leg, index) => {
      const side = index < 4 ? -1 : 1;
      const row = index % 4;
      const stride = Math.sin(phase + row * Math.PI / 2 + (side > 0 ? Math.PI : 0)) * movement;
      const hipY = 38 + row * 6;
      const kneeX = 50 + side * (23 + Math.sin(row * 1.1) * 4);
      const kneeY = 17 + row * 18 + stride * 3;
      const footX = 50 + side * (34 + Math.sin(row) * 5);
      const footY = 10 + row * 22 + stride * 7;
      leg.setAttribute('d', `M ${50 + side * 7} ${hipY} L ${kneeX} ${kneeY} L ${footX} ${footY}`);
    });
  }
  function animate(time) {
    frame = 0;
    const delta = Math.min((time - previousTime) || 16, 40);
    previousTime = time;
    const dx = targetX - x, dy = targetY - y;
    const distance = Math.hypot(dx, dy);
    const step = 1 - Math.exp(-delta / 115);
    x += dx * step; y += dy * step;
    if (distance > 1) {
      const desired = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      angle += ((desired - angle + 540) % 360 - 180) * step;
      phase += delta * .019 * Math.min(distance / 20, 1);
    }
    drawLegs(Math.min(distance / 15, 1));
    spider.style.transform = `translate3d(${x - 38}px,${y - 38}px,0) rotate(${angle}deg)`;
    if (distance > .2) frame = requestAnimationFrame(animate);
  }
  function hide() {
    spider.classList.remove('visible');
    cancelAnimationFrame(frame); frame = 0; previousTime = 0; initialized = false;
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) return;
    targetX = Math.max(40, Math.min(innerWidth - 40, event.clientX + 44));
    targetY = Math.max(40, Math.min(innerHeight - 40, event.clientY + 44));
    if (!initialized) { x = targetX; y = targetY; initialized = true; }
    spider.classList.add('visible');
    if (!frame) { previousTime = 0; frame = requestAnimationFrame(animate); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  reducedMotion.addEventListener('change', hide);
  finePointer.addEventListener('change', hide);
  drawLegs(0);
})();
