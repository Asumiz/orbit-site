// Orbit — site institucional (estático, sem coleta de dados)

// Integrantes da Orbit — nomes, cargos, bios resumidas e fotos públicos de
// siteimnots30.vercel.app, indicados pelo GP em 28/12/2026.
// Formato: { nome, cargo, bio, foto } — foto é caminho em assets/ ou null
// (sem foto, o cartão mostra as iniciais).
const INTEGRANTES = [
  {
    nome: "Victor Gabriel",
    cargo: "CEO · Sócio-fundador",
    bio: "Lidera a estratégia e a visão da Orbit: define para onde a empresa vai, quais produtos construir e como crescer, cuidando das decisões de negócio e das parcerias.",
    foto: "assets/equipe/victor-gabriel.jpg"
  },
  {
    nome: "Gustavo Silva",
    cargo: "CTO · Sócio-fundador",
    bio: "Responsável pela tecnologia da Orbit: arquitetura dos sistemas, infraestrutura, automações e segurança da informação, com pé em redes e cibersegurança.",
    foto: "assets/equipe/gustavo-pereira.jpg"
  },
  {
    nome: "João Lopes",
    cargo: "CFO · Sócio-fundador",
    bio: "Gestão financeira: planejamento, fluxo de caixa, orçamento, viabilidade de projetos e estratégia de investimentos.",
    foto: "assets/equipe/joao-lopes.jpg"
  },
  {
    nome: "Matheus Luis",
    cargo: "Marketing e Marca",
    bio: "Identidade visual e posicionamento da marca: redes sociais, campanhas, estratégia de conteúdo e relacionamento com a comunidade.",
    foto: "assets/equipe/matheus-luis.jpg"
  },
  {
    nome: "Artur Augusto",
    cargo: "Segurança da Informação",
    bio: "Governança e estratégia de segurança da informação: políticas, compliance, gestão de riscos, auditorias e conscientização da equipe.",
    foto: "assets/equipe/artur-augusto.jpg"
  }
];

function iniciais(nome) {
  return nome.split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
}

const grade = document.getElementById("equipeGrade");
if (grade) {
  grade.innerHTML = INTEGRANTES.map(p => `
    <article class="cartao membro reveal">
      ${p.foto
        ? `<img class="foto" src="${p.foto}" alt="Foto de ${p.nome}" loading="lazy">`
        : `<div class="iniciais" aria-hidden="true">${iniciais(p.nome)}</div>`}
      <h3>${p.nome}</h3>
      <p class="cargo">${p.cargo}</p>
      <p>${p.bio}</p>
    </article>`).join("");
}

// Entrada ao rolar: fade-up em cascata, como o ScrollTrigger dos sites de
// referência, sem biblioteca externa.
const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revelaveis = document.querySelectorAll(".reveal");
if (reduzMovimento || !("IntersectionObserver" in window)) {
  revelaveis.forEach(el => el.classList.add("visivel"));
} else {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      // cascata entre irmãos da mesma grade/lista
      const irmaos = el.parentElement
        ? [...el.parentElement.children].filter(f => f.classList.contains("reveal"))
        : [el];
      el.style.transitionDelay = `${Math.min(irmaos.indexOf(el), 8) * 90}ms`;
      el.classList.add("visivel");
      observador.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  revelaveis.forEach(el => observador.observe(el));
}

// Topo ganha sombra ao rolar + barra de progresso de leitura
const topo = document.getElementById("topo");
const progresso = document.getElementById("progresso");
function aoRolar() {
  const y = window.scrollY;
  if (topo) topo.classList.toggle("rolou", y > 24);
  if (progresso) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progresso.style.width = total > 0 ? `${(y / total) * 100}%` : "0";
  }
}
window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// Brilho que segue o cursor (desktop, com movimento permitido)
const brilho = document.getElementById("cursorGlow");
if (brilho && !reduzMovimento && window.matchMedia("(pointer: fine)").matches) {
  let alvoX = innerWidth / 2, alvoY = innerHeight / 2, x = alvoX, y = alvoY;
  window.addEventListener("pointermove", e => {
    alvoX = e.clientX; alvoY = e.clientY;
    brilho.style.opacity = "1";
  }, { passive: true });
  (function segue() {
    x += (alvoX - x) * 0.08;
    y += (alvoY - y) * 0.08;
    brilho.style.transform = `translate(${x - 170}px, ${y - 170}px)`;
    requestAnimationFrame(segue);
  })();
}

// Menu mobile
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
if (btn && menu) {
  btn.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", String(aberto));
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      menu.classList.remove("aberto");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

document.getElementById("ano").textContent = new Date().getFullYear();
