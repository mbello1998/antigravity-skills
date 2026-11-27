// menu.js — abrir e fechar o menu no celular. Uma responsabilidade só.

export function initMenu() {
  const botao = document.querySelector('.menu__toggle');
  const nav = document.querySelector('.menu__nav');

  // módulo compartilhado pode rodar em página sem menu
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('menu__nav--aberto');
    botao.setAttribute('aria-expanded', String(aberto));
  });
}
