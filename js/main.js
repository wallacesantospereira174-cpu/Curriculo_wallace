const elemento = document.getElementById('heroCarousel');
const carrossel = bootstrap.Carousel.getOrCreateInstance(elemento, { ride: 'carousel', pause: false });
const btnPausa = document.getElementById('btnPausa');
let pausado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function atualizarPausa() {
  if (pausado) carrossel.pause(); else carrossel.cycle();
  btnPausa.innerHTML = `<i class="bi bi-${pausado ? 'play' : 'pause'}" aria-hidden="true"></i>`;
  btnPausa.setAttribute('aria-label', pausado ? 'Continuar carrossel' : 'Pausar carrossel');
}

btnPausa.addEventListener('click', () => {
  pausado = !pausado;
  atualizarPausa();
});

// Atualiza o número, o nome e os pontinhos a cada troca de projeto
elemento.addEventListener('slide.bs.carousel', (evento) => {
 const slide = evento.relatedTarget;
 document.getElementById('projNumero').textContent = slide.dataset.numero;
  document.getElementById('projNome').textContent = slide.dataset.nome;
  document.getElementById('projTipo').textContent = slide.dataset.tipo;

  document.querySelectorAll('.project-dots button').forEach((ponto, i) => {
    ponto.classList.toggle('active', i === evento.to);
    ponto.toggleAttribute('aria-current', i === evento.to);
  });
});

// O Bootstrap volta a girar após usar as setas; isto mantém a pausa
elemento.addEventListener('slid.bs.carousel', () => { if (pausado) carrossel.pause(); });

document.getElementById('ano').textContent = new Date().getFullYear();
atualizarPausa();
