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
  { value: "11 anos", label: "de tradicao em assistencia" },
  { value: "+40 mil", label: "clientes atendidos" },
  { value: "10K", label: "seguidores no Instagram" },
];

const services = [
  {
    title: "Assistencia tecnica",
    text: "Tela, bateria, conector, camera, audio, software e diagnostico para celular e tablet.",
  },
  {
    title: "Apple e Xiaomi",
    text: "Atendimento especializado para os aparelhos que mais aparecem no dia a dia da loja.",
  },
  {
    title: "Acessorios completos",
    text: "Capinhas, peliculas, carregadores, cabos, fones, suportes e itens para proteger seu aparelho.",
  },
  {
    title: "Celulares e eletronicos",
    text: "Linha de aparelhos, oportunidades e novidades pelo catalogo no WhatsApp.",
  },
];

const steps = [
  "Chame no WhatsApp e explique o problema.",
  "Receba orientacao e, quando preciso, leve o aparelho ate a loja.",
  "A equipe avalia, passa o orcamento e so executa com sua aprovacao.",
  "Voce retira com suporte e garantia do servico combinado.",
];

const products = [
  "Peliculas 3D e privacidade",
  "Capinhas reforcadas e transparentes",
  "Carregadores e cabos",
  "Fones e caixinhas de som",
  "Suportes veiculares",
  "Aparelhos novos e seminovos",
];

const faqs = [
  {
    question: "Da para pedir orcamento pelo WhatsApp?",
    answer:
      "Sim. Envie o modelo do aparelho, fotos se ajudar, e descreva o problema para a equipe direcionar melhor.",
  },
  {
    question: "A loja vende acessorios pelo catalogo?",
    answer:
      "Sim. O catalogo abre direto no WhatsApp com produtos e novidades para voce consultar antes de ir.",
  },
  {
    question: "Onde fica a SmartCell em Assis?",
    answer:
      "Na Av. Marechal Deodoro, 291, Centro. O botao de localizacao abre a rota no mapa.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="Navegacao principal">
        <a className="brand" href="#top" aria-label="SmartCell inicio">
          <span className="brand-mark">SC</span>
          <span>SmartCell</span>
        </a>
        <nav>
          <a href="#servicos">Servicos</a>
          <a href="#catalogo">Catalogo</a>
          <a href="#localizacao">Localizacao</a>
        </nav>
        <a className="header-cta" href={WHATSAPP_QUOTE}>
          WhatsApp
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Assistencia tecnica e loja de celulares</p>
          <h1>SMARTCELL</h1>
          <p className="hero-copy">
            Reparo confiavel, acessorios certos e atendimento rapido para quem
            precisa resolver o celular sem perder tempo.
          </p>
          <div className="mesh-tags" aria-label="Especialidades da SmartCell">
            <span>malha tecnica</span>
            <span>apple</span>
            <span>xiaomi</span>
            <span>acessorios</span>
          </div>
          <div className="hero-actions" aria-label="Acoes principais">
            <a className="button button-primary" href={WHATSAPP_REPAIR}>
              Agendar assistencia
            </a>
            <a className="button button-secondary" href={WHATSAPP_CATALOG}>
              Ver catalogo
            </a>
          </div>
          <div className="hero-meta" aria-label="Resumo da SmartCell">
            <span>Especialistas em Apple e Xiaomi</span>
            <span>Assis e Paraguacu Paulista</span>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Numeros da SmartCell">
        {stats.map((item) => (
          <div className="stat" key={item.value}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section intro-section">
        <div className="section-heading">
          <p className="eyebrow">O celular parou?</p>
          <h2>Voce fala com gente que entende e resolve.</h2>
        </div>
        <p className="lead">
          A SmartCell junta bancada tecnica, loja de acessorios e atendimento
          pelo WhatsApp em uma experiencia simples: diagnostico claro,
          orientacao honesta e produto certo para sair usando.
        </p>
      </section>

      <section className="section section-muted" id="servicos">
        <div className="section-heading">
          <p className="eyebrow">Servicos</p>
          <h2>Conserto, protecao e compra em um so lugar.</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process-section">
        <div className="section-heading">
          <p className="eyebrow">Atendimento</p>
          <h2>Do problema ao aparelho pronto, sem misterio.</h2>
        </div>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="catalog-band" id="catalogo">
        <div>
          <p className="eyebrow">Catalogo</p>
          <h2>Acessorios e eletronicos para ver antes de ir.</h2>
          <p>
            Consulte disponibilidade pelo WhatsApp e peca ajuda para escolher a
            pelicula, capinha, cabo ou carregador ideal para seu aparelho.
          </p>
          <a className="button button-dark" href={WHATSAPP_CATALOG}>
            Abrir catalogo completo
          </a>
        </div>
        <ul className="product-list" aria-label="Produtos disponiveis">
          {products.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
      </section>

      <section className="section showcase-section">
        <div className="showcase-copy">
          <p className="eyebrow">Presenca digital</p>
          <h2>Um visual mais forte para uma loja que ja tem publico.</h2>
          <p>
            A conta da SmartCell no Instagram ja passa de 10 mil seguidores.
            Este site organiza essa confianca em uma pagina rapida, bonita e
            feita para converter visita em conversa.
          </p>
          <a className="inline-link" href={INSTAGRAM}>
            Ver Instagram da SmartCell
          </a>
        </div>
        <img
          className="promo-image"
          src="/og.png"
          alt="SmartCell, assistencia tecnica e loja de celulares"
        />
      </section>

      <section className="location-section" id="localizacao">
        <div className="location-panel">
          <p className="eyebrow">Localizacao</p>
          <h2>Centro de Assis, facil de chegar.</h2>
          <p>Av. Marechal Deodoro, 291 - Centro, Assis - SP</p>
          <div className="hours">
            <span>Segunda a sexta: 09h as 18h</span>
            <span>Sabado: 09h as 13h</span>
          </div>
          <div className="location-actions">
            <a className="button button-primary" href={MAPS}>
              Abrir rota no mapa
            </a>
            <a className="button button-secondary" href={`tel:+${WHATSAPP_PHONE}`}>
              Ligar agora
            </a>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="section-heading">
          <p className="eyebrow">Duvidas rapidas</p>
          <h2>O essencial antes de chamar.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <article className="faq-item" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">Pronto para resolver?</p>
        <h2>Chame a SmartCell e peca seu orcamento.</h2>
        <a className="button button-primary" href={WHATSAPP_QUOTE}>
          Falar no WhatsApp
        </a>
      </section>

      <footer>
        <span>SmartCell - Assistencia tecnica e loja de celulares</span>
        <div>
          <a href={INSTAGRAM}>Instagram</a>
          <a href={WHATSAPP_QUOTE}>WhatsApp</a>
        </div>
      </footer>
    </main>
  );
}
