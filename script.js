// ===== CONFIGURAÇÃO =====
const CHECKOUT_URL = 'https://pay.kiwify.com.br/6TAC3Cd';  // carrinho padrão (valor normal)
const PROMO_URL = 'https://pay.kiwify.com.br/PKJGmrl';     // carrinho da oferta especial
// Data e hora REAIS em que a oferta termina (horário de Brasília). Exemplo: '2026-12-20T23:59:00-03:00'
// Vazio = o timer fica escondido e os botões usam o carrinho normal.
const OFFER_END = '2027-01-02T23:59:00-03:00';
// TEMPORÁRIO: data de teste só para visualizar o timer (1 mês). Com true, os botões continuam no carrinho normal.
// Para a oferta real: coloque a data verdadeira acima e mude para false.
const OFFER_TEMPORARY = true;

const params = new URLSearchParams(location.search);
const demo = params.get('timer') === 'demo';              // só para pré-visualizar o timer
const endMs = demo ? Date.now() + (2 * 86400 + 3 * 3600 + 15 * 60) * 1000 : Date.parse(OFFER_END);
const offerOn = () => !Number.isNaN(endMs) && endMs > Date.now();

// ===== Botões: oferta especial enquanto o timer estiver rodando; depois, carrinho normal =====
function setLinks() {
  const usePromo = params.get('oferta') === 'promo' || (offerOn() && !demo && !OFFER_TEMPORARY);
  document.querySelectorAll('[data-cta]').forEach(a => { a.href = usePromo ? PROMO_URL : CHECKOUT_URL; });
}

// ===== Timer =====
const pad = n => String(n).padStart(2, '0');
function tick() {
  const wraps = document.querySelectorAll('[data-offer]');
  if (!offerOn()) { wraps.forEach(w => (w.hidden = true)); document.documentElement.style.setProperty('--strip-h', '0px'); setLinks(); return false; }
  const t = Math.floor((endMs - Date.now()) / 1000);
  const v = { d: Math.floor(t / 86400), h: Math.floor(t % 86400 / 3600), m: Math.floor(t % 3600 / 60), s: t % 60 };
  document.querySelectorAll('[data-u]').forEach(el => { el.textContent = pad(v[el.dataset.u]); });
  wraps.forEach(w => (w.hidden = false));
  const strip = document.querySelector('.offer-strip');
  document.documentElement.style.setProperty('--strip-h', (strip ? strip.offsetHeight : 0) + 'px');
  return true;
}
setLinks();
if (tick()) {
  const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000);
}

// ===== Barra fixa depois da dobra inicial =====
const bar = document.getElementById('stickyBar');
const hero = document.getElementById('topo');
new IntersectionObserver(([en]) => {
  bar.classList.toggle('show', !en.isIntersecting);
}, { threshold: 0 }).observe(hero);
