// Orbit — site institucional (estático, sem coleta de dados)

// Integrantes da Orbit.
// TODO (GP/Rebeca): importar fotos e bios resumidas de siteimnots30.vercel.app
// para assets/ e completar esta lista. Na tentativa de 28/12/2026 o site
// respondeu, mas sem texto legível extraível (provável SPA), então nenhum
// integrante além do sócio conhecido foi incluído — nada foi inventado.
// Formato: { nome, cargo, bio, foto } — foto é caminho em assets/ ou null
// (sem foto, o cartão mostra as iniciais).
const INTEGRANTES = [
  {
    nome: "Gustavo",
    cargo: "Sócio · Tecnologia e segurança",
    bio: "Redes e infraestrutura de formação, atuação em cibersegurança (DAM/PAM e integração de SIEM). Na Orbit, desenha os sistemas, a automação e a parte de segurança — e fala direto com cada cliente.",
    foto: null
  }
];

function iniciais(nome) {
  return nome.split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
}

const grade = document.getElementById("equipeGrade");
if (grade) {
  grade.innerHTML = INTEGRANTES.map(p => `
    <article class="cartao membro">
      ${p.foto
        ? `<img class="foto" src="${p.foto}" alt="Foto de ${p.nome}" loading="lazy">`
        : `<div class="iniciais" aria-hidden="true">${iniciais(p.nome)}</div>`}
      <h3>${p.nome}</h3>
      <p class="cargo">${p.cargo}</p>
      <p>${p.bio}</p>
    </article>`).join("");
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
