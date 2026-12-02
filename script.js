// ===== CONFIGURAÇÃO =====
const CHECKOUT_URL = 'https://pay.kiwify.com.br/6TAC3Cd';  // carrinho padrão
const PROMO_URL = 'https://pay.kiwify.com.br/PKJGmrl';     // valor promocional (usado só com ?oferta=promo no endereço da página)

// Todos os botões levam direto ao carrinho da Kiwify.
// Se o endereço da página terminar com ?oferta=promo, usam o link promocional.
const promo = new URLSearchParams(location.search).get('oferta') === 'promo';
document.querySelectorAll('[data-cta]').forEach(a => {
  a.href = promo ? PROMO_URL : CHECKOUT_URL;
});

// ===== Barra fixa depois da dobra inicial =====
const bar = document.getElementById('stickyBar');
const hero = document.getElementById('topo');
new IntersectionObserver(([en]) => {
  bar.classList.toggle('show', !en.isIntersecting);
}, { threshold: 0 }).observe(hero);
