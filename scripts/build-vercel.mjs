import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "vercel-dist");

const WHATSAPP_PHONE = "5518996211371";
const WHATSAPP_QUOTE =
  "https://wa.me/5518996211371?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20um%20or%C3%A7amento.";
const WHATSAPP_REPAIR =
  "https://wa.me/5518996211371?text=Ol%C3%A1%2C%20preciso%20de%20assist%C3%AAncia%20t%C3%A9cnica!";
const WHATSAPP_CATALOG = "https://wa.me/c/5518996211371";
const INSTAGRAM = "https://www.instagram.com/smartcellassis/";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=SmartCell%20Assistencia%20Tecnica%20para%20Celulares%20e%20Tablets%20Assis%20Av.%20Mal.%20Deodoro%20291%20Centro%20Assis%20SP";

const stats = [
  { value: "11 anos", label: "de tradição em assistência" },
  { value: "+40 mil", label: "clientes atendidos" },
  { value: "10K", label: "seguidores no Instagram" },
];

const services = [
  {
    title: "Assistência técnica",
    text: "Tela, bateria, conector, câmera, áudio, software e diagnóstico para celular e tablet.",
  },
  {
    title: "Apple e Xiaomi",
    text: "Atendimento especializado para os aparelhos que mais aparecem no dia a dia da loja.",
  },
  {
    title: "Acessórios completos",
    text: "Capinhas, películas, carregadores, cabos, fones, suportes e itens para proteger seu aparelho.",
  },
  {
    title: "Celulares e eletrônicos",
    text: "Linha de aparelhos, oportunidades e novidades pelo catálogo no WhatsApp.",
  },
];

const steps = [
  "Chame no WhatsApp e explique o problema.",
  "Receba orientação e, quando preciso, leve o aparelho até a loja.",
  "A equipe avalia, passa o orçamento e só executa com sua aprovação.",
  "Você retira com suporte e garantia do serviço combinado.",
];

const products = [
  "Películas 3D e privacidade",
  "Capinhas reforçadas e transparentes",
  "Carregadores e cabos",
  "Fones e caixas de som",
  "Suportes veiculares",
  "Aparelhos novos e seminovos",
];

const faqs = [
  {
    question: "Dá para pedir orçamento pelo WhatsApp?",
    answer:
      "Sim. Envie o modelo do aparelho, fotos se ajudar, e descreva o problema para a equipe direcionar melhor.",
  },
  {
    question: "A loja vende acessórios pelo catálogo?",
    answer:
      "Sim. O catálogo abre direto no WhatsApp com produtos e novidades para você consultar antes de ir.",
  },
  {
    question: "Onde fica a SmartCell em Assis?",
    answer:
      "Na Av. Marechal Deodoro, 291, Centro. O botão de localização abre a rota no mapa.",
  },
];

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

const cleanCss = (css) =>
  css
    .replace(/^@import\s+["']tailwindcss["'];\s*/m, "")
    .replace(/@theme inline\s*\{[\s\S]*?\}\s*/m, "");

const renderStats = () =>
  stats
    .map(
      (item) => `<div class="stat">
            <strong>${escapeHtml(item.value)}</strong>
            <span>${escapeHtml(item.label)}</span>
          </div>`,
    )
    .join("");

const renderServices = () =>
  services
    .map(
      (service) => `<article class="service-card">
              <h3>${escapeHtml(service.title)}</h3>
              <p>${escapeHtml(service.text)}</p>
            </article>`,
    )
    .join("");

const renderSteps = () =>
  steps
    .map(
      (step, index) => `<li>
              <span>${String(index + 1).padStart(2, "0")}</span>
              <p>${escapeHtml(step)}</p>
            </li>`,
    )
    .join("");

const renderProducts = () =>
  products.map((product) => `<li>${escapeHtml(product)}</li>`).join("");

const renderFaqs = () =>
  faqs
    .map(
      (faq) => `<article class="faq-item">
              <h3>${escapeHtml(faq.question)}</h3>
              <p>${escapeHtml(faq.answer)}</p>
            </article>`,
    )
    .join("");

const renderPage = (css) => `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SmartCell Assis | Assistência técnica e loja de celulares</title>
    <meta
      name="description"
      content="Assistência técnica, acessórios e celulares em Assis. Chame a SmartCell pelo WhatsApp para orçamento, catálogo e localização."
    />
    <meta name="theme-color" content="#05070a" />
    <meta property="og:title" content="SmartCell Assis" />
    <meta
      property="og:description"
      content="Reparo confiável, acessórios certos e atendimento rápido para seu celular."
    />
    <meta property="og:image" content="/og.png" />
    <link rel="icon" href="/logo-smartcell.png" />
    <link rel="preload" as="image" href="/hero-tech.png" />
    <style>${css}</style>
  </head>
  <body>
    <main>
      <header class="site-header" aria-label="Navegação principal">
        <a class="brand" href="#top" aria-label="SmartCell início">
          <img src="/logo-smartcell.png" alt="Logo oficial SmartCell" />
          <span>SmartCell</span>
        </a>
        <nav>
          <a href="#servicos">Serviços</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#localizacao">Localização</a>
        </nav>
        <a class="header-cta" href="${WHATSAPP_QUOTE}">WhatsApp</a>
      </header>

      <section class="hero" id="top">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <img
            class="hero-logo"
            src="/logo-smartcell.png"
            alt="Logo oficial SmartCell"
          />
          <p class="eyebrow">Assistência técnica e loja de celulares</p>
          <h1>SMARTCELL</h1>
          <p class="hero-copy">
            Reparo confiável, acessórios certos e atendimento rápido para quem
            precisa resolver o celular sem perder tempo.
          </p>
          <div class="mesh-tags" aria-label="Especialidades da SmartCell">
            <span>malha técnica</span>
            <span>apple</span>
            <span>xiaomi</span>
            <span>acessórios</span>
          </div>
          <div class="hero-actions" aria-label="Ações principais">
            <a class="button button-primary" href="${WHATSAPP_REPAIR}">
              Agendar assistência
            </a>
            <a class="button button-secondary" href="${WHATSAPP_CATALOG}">
              Ver catálogo
            </a>
          </div>
          <div class="hero-meta" aria-label="Resumo da SmartCell">
            <span>Especialistas em Apple e Xiaomi</span>
            <span>Assis e Paraguaçu Paulista</span>
          </div>
        </div>
      </section>

      <section class="trust-strip" aria-label="Números da SmartCell">
        ${renderStats()}
      </section>

      <section class="section intro-section">
        <div class="section-heading">
          <p class="eyebrow">O celular parou?</p>
          <h2>Você fala com gente que entende e resolve.</h2>
        </div>
        <p class="lead">
          A SmartCell junta bancada técnica, loja de acessórios e atendimento
          pelo WhatsApp em uma experiência simples: diagnóstico claro,
          orientação honesta e produto certo para sair usando.
        </p>
      </section>

      <section class="section section-muted" id="servicos">
        <div class="section-heading">
          <p class="eyebrow">Serviços</p>
          <h2>Conserto, proteção e compra em um só lugar.</h2>
        </div>
        <div class="service-grid">
          ${renderServices()}
        </div>
      </section>

      <section class="section process-section">
        <div class="section-heading">
          <p class="eyebrow">Atendimento</p>
          <h2>Do problema ao aparelho pronto, sem mistério.</h2>
        </div>
        <ol class="steps">
          ${renderSteps()}
        </ol>
      </section>

      <section class="catalog-band" id="catalogo">
        <div>
          <p class="eyebrow">Catálogo</p>
          <h2>Acessórios e eletrônicos para ver antes de ir.</h2>
          <p>
            Consulte disponibilidade pelo WhatsApp e peça ajuda para escolher a
            película, capinha, cabo ou carregador ideal para seu aparelho.
          </p>
          <a class="button button-dark" href="${WHATSAPP_CATALOG}">
            Abrir catálogo completo
          </a>
        </div>
        <ul class="product-list" aria-label="Produtos disponíveis">
          ${renderProducts()}
        </ul>
      </section>

      <section class="section showcase-section">
        <div class="showcase-copy">
          <p class="eyebrow">Presença digital</p>
          <h2>Um visual mais forte para uma loja que já tem público.</h2>
          <p>
            A conta da SmartCell no Instagram já passa de 10 mil seguidores.
            Este site organiza essa confiança em uma página rápida, bonita e
            feita para converter visita em conversa.
          </p>
          <a class="inline-link" href="${INSTAGRAM}">
            Ver Instagram da SmartCell
          </a>
        </div>
        <img
          class="promo-image"
          src="/hero-tech.png"
          alt="Bancada técnica com celulares, acessórios e ferramentas"
        />
      </section>

      <section class="location-section" id="localizacao">
        <div class="location-panel">
          <p class="eyebrow">Localização</p>
          <h2>Centro de Assis, fácil de chegar.</h2>
          <p>Av. Marechal Deodoro, 291 - Centro, Assis - SP</p>
          <div class="hours">
            <span>Segunda a sexta: 9h às 18h</span>
            <span>Sábado: 9h às 13h</span>
          </div>
          <div class="location-actions">
            <a class="button button-primary" href="${MAPS}">
              Abrir rota no mapa
            </a>
            <a class="button button-secondary" href="tel:+${WHATSAPP_PHONE}">
              Ligar agora
            </a>
          </div>
        </div>
      </section>

      <section class="section faq-section">
        <div class="section-heading">
          <p class="eyebrow">Dúvidas rápidas</p>
          <h2>O essencial antes de chamar.</h2>
        </div>
        <div class="faq-list">
          ${renderFaqs()}
        </div>
      </section>

      <section class="final-cta">
        <p class="eyebrow">Pronto para resolver?</p>
        <h2>Chame a SmartCell e peça seu orçamento.</h2>
        <a class="button button-primary" href="${WHATSAPP_QUOTE}">
          Falar no WhatsApp
        </a>
      </section>

      <footer>
        <span>SmartCell - Assistência técnica e loja de celulares</span>
        <div>
          <a href="${INSTAGRAM}">Instagram</a>
          <a href="${WHATSAPP_QUOTE}">WhatsApp</a>
        </div>
      </footer>
    </main>
  </body>
</html>
`;

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await cp(path.join(root, "public"), outDir, { recursive: true });

const css = cleanCss(await readFile(path.join(root, "app", "globals.css"), "utf8"));
await writeFile(path.join(outDir, "index.html"), renderPage(css));

console.log(`Vercel static build written to ${path.relative(root, outDir)}`);
