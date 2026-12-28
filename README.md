# Site da Orbit

Site institucional estático (HTML/CSS/JS puro, sem build) da Orbit — serviços,
Orbit Agenda, história, identidade e integrantes.
Identidade: preto `#050510` + azul `#2E6BFF` + roxo `#7B2FFF` + violeta `#A855F7` + branco.
Slogan: **EVERYTHING CONNECTED**.

> **Status: publicado** em https://asumiz.github.io/orbit-site/
> (repositório `Asumiz/orbit-site`, GitHub Pages). Atualizações locais nesta
> pasta só vão ao ar após novo upload para o repositório.

## Estrutura

```
site/
├── index.html      # página única (hero, serviços, agenda, plano, identidade, equipe, contato)
├── styles.css
├── script.js       # menu mobile + cartões dos integrantes (lista INTEGRANTES)
├── assets/         # logos (planeta, átomo flat, átomo 3D) + equipe/ (fotos dos 5 integrantes)
└── README.md
```

## Pendências

1. ~~Integrantes~~ — feito em 28/12/2026: 5 cartões (Victor Gabriel,
   Matheus Luis, João Lopes, Gustavo Pereira, Artur Augusto) com fotos em
   `assets/equipe/`, a partir de `siteimnots30.vercel.app`.
2. ~~WhatsApp~~ — feito em 28/12/2026: botões wa.me/5511961801790 nos
   cartões de serviço e no contato, ao lado do Instagram @orbit.vjg.
   A seção de plano de negócios foi removida do site a pedido do GP.
3. Opcional: domínio próprio e e-mail profissional.

## Testar localmente

```bash
cd ~/workspace/orbit/site
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Publicar — opção A: GitHub Pages (grátis)

1. Criar um repositório no GitHub do GP (ex.: `orbit-site`), público.
2. Subir o conteúdo desta pasta para a raiz do repositório
   (`index.html` na raiz — não dentro de subpasta).
3. No repositório: **Settings → Pages → Build and deployment**:
   Source = *Deploy from a branch*, Branch = `main`, pasta = `/ (root)`. Salvar.
4. Em ~1 minuto o site fica em `https://<usuario>.github.io/orbit-site/`.
5. Domínio próprio (opcional): Settings → Pages → Custom domain +
   registro DNS indicado pelo GitHub no provedor do domínio.

## Publicar — opção B: AWS Amplify Hosting

1. Console AWS → **Amplify → Create new app → Deploy without Git provider**
   (ou conectar o repositório do GitHub, se já estiver lá).
2. Sem Git: arrastar um `.zip` com o conteúdo desta pasta
   (`index.html` na raiz do zip). Sem build command — é site estático puro.
3. Deploy. O Amplify gera uma URL `https://main.<id>.amplifyapp.com`.
4. Domínio próprio (opcional): Amplify → Domain management → Add domain,
   seguindo os registros DNS indicados. HTTPS é automático.
5. Custo: Amplify Hosting cobra por armazenamento/transferência; para um
   site institucional pequeno tende a ficar em centavos — confirmar no
   console antes, dentro da regra de free tier/aviso de custo do GP.

## Atualizar depois de publicado

- GitHub Pages: commit/push na branch `main`.
- Amplify sem Git: novo upload do zip. Com Git conectado: push dispara deploy.
