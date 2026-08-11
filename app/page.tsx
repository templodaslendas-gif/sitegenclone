const showcaseSites = [
  {
    title: "Copie sites cinematográficos e adapte para o seu cliente",
    text: "Capture a base visual, os efeitos 3D, o scroll interativo, as transições e os recursos da experiência. Depois, personalize identidade, conteúdo e movimento para transformar a referência em uma entrega própria.",
    image: "/showcase/site-cinematografico.jpeg",
    alt: "Exemplo de site cinematográfico com retrato em destaque",
    tag: "MOTION & EXPERIÊNCIA",
  },
  {
    title: "Grandes marketplaces",
    text: "Capture vitrines, banners, seções, navegação e componentes visuais para acelerar a criação de uma nova experiência de compra.",
    image: "/showcase/marketplace.jpeg",
    alt: "Exemplo de interface visual de um grande marketplace",
    tag: "VITRINES & CATÁLOGOS",
  },
  {
    title: "Lojas virtuais completas",
    text: "Organize a base visual de páginas com produtos, ofertas e categorias antes de adaptar a identidade e conectar as funções do projeto.",
    image: "/showcase/ecommerce.jpeg",
    alt: "Exemplo de página de loja virtual com produtos e ofertas",
    tag: "E-COMMERCE",
  },
  {
    title: "Páginas premium de produto",
    text: "Transforme referências minimalistas e páginas de lançamento em uma base clara para personalizar, desenvolver e entregar ao cliente.",
    image: "/showcase/pagina-premium.jpeg",
    alt: "Exemplo de página premium de lançamento de produto",
    tag: "PRODUTO & LANÇAMENTO",
  },
];

const idealFor = [
  "Desenvolvedores que querem acelerar a etapa inicial de novos projetos.",
  "Agências que transformam referências em sites personalizados para clientes.",
  "Designers que estudam estruturas, movimentos e experiências digitais.",
  "Profissionais que usam Claude Code, Codex ou outras IAs em reconstruções autorizadas.",
];

const notFor = [
  "Quem pretende copiar conteúdo sem autorização ou violar direitos de terceiros.",
  "Quem espera um projeto final perfeito sem revisar, adaptar e testar o material capturado.",
  "Quem precisa usar a extensão diretamente pelo celular. O SiteGen Clone é instalado e operado no Google Chrome do computador; os sites recriados podem ser adaptados normalmente para desktop, tablet e celular.",
];

const reviews = [
  {
    name: "Rafael Martins",
    role: "Desenvolvedor Web",
    initials: "RM",
    avatarClass: "avatar-blue",
    highlight: "Super indico!",
    text: "Eu precisava entregar um e-commerce com prazo apertado. Organizei a referência com a ferramenta, adaptei a identidade do cliente e consegui avançar a entrega em um dia.",
  },
  {
    name: "Camila Souza",
    role: "Designer Freelancer",
    initials: "CS",
    avatarClass: "avatar-rose",
    highlight: "Nota 10!",
    text: "Peguei um projeto para uma imobiliária e ainda não tinha experiência nesse segmento. A estrutura capturada me ajudou a entender a página e montar uma versão personalizada em dois dias.",
  },
  {
    name: "Bruno Almeida",
    role: "Agência Digital",
    initials: "BA",
    avatarClass: "avatar-amber",
    highlight: "Ferramenta excelente!",
    text: "O site de referência tinha muitas animações. Consegui mapear melhor os recursos, reconstruir os movimentos e ainda personalizar tudo para o cliente.",
  },
  {
    name: "Ana Ribeiro",
    role: "Desenvolvedora No-code",
    initials: "AR",
    avatarClass: "avatar-violet",
    highlight: "Vale muito a pena!",
    text: "Eu gastava muito tempo preparando a base. Agora levo o pacote para o Claude Code, ajusto a identidade e consigo apresentar um protótipo muito mais rápido.",
  },
];

const heroCarousel = [
  "Sites cinematográficos",
  "Efeitos 3D",
  "Scroll interativo",
  "Lojas virtuais",
  "Landing pages",
  "Marketplaces",
];

const whatsappUrl = "https://wa.me/?text=Ol%C3%A1%2C%20quero%20tirar%20uma%20d%C3%BAvida%20sobre%20o%20SiteGen%20Clone.";

function CheckIcon() {
  return <span className="check" aria-hidden="true">✓</span>;
}

function CrossIcon() {
  return <span className="cross" aria-hidden="true">×</span>;
}

function WhatsAppIcon() {
  return (
    <span className="whatsapp-icon" aria-hidden="true">
      <svg className="whatsapp-logo" viewBox="0 0 24 24" role="img">
        <path
          fill="currentColor"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
        />
      </svg>
    </span>
  );
}

function PriceBlock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "price-block compact" : "price-block"}>
      <span className="launch-pill">PROMOÇÃO DE LANÇAMENTO</span>
      <div className="price-comparison" aria-label="De 197 reais por 39 reais e 90 centavos ao ano">
        <span className="old-price"><small>de</small> R$ 197</span>
        <span className="price-arrow" aria-hidden="true">→</span>
        <span className="new-price"><small>R$</small>39<sup>,90</sup></span>
      </div>
      <p className="annual-label">ACESSO POR 1 ANO</p>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="SiteGen Clone — início">
          <img className="brand-logo" src="/brand/sitegen-clone-logo.jpg" alt="SiteGen Clone" />
        </a>
        <a className="header-cta" href="#oferta">Garantir acesso</a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <p className="eyebrow reveal">Capture. Analise. Reconstrua.</p>
        <h1 className="red-line reveal">CLONE QUALQUER SITE<br />EM MINUTOS</h1>
        <p className="hero-copy reveal">
          Capture páginas, arquivos, estilos, interações e recursos em um pacote organizado para estudar,
          adaptar e reconstruir com muito mais velocidade.
        </p>

        <div className="hero-carousel reveal" aria-label="Tipos de sites e recursos compatíveis">
          <div className="hero-carousel-track">
            {[...heroCarousel, ...heroCarousel].map((item, index) => (
              <span key={`${item}-${index}`}><b aria-hidden="true">✦</b>{item}</span>
            ))}
          </div>
        </div>

        <div className="video-shell reveal" id="video" aria-label="Espaço reservado para o vídeo principal">
          <div className="video-ambient" />
          <button className="play" type="button" aria-label="Vídeo demonstrativo em breve">
            <span>▶</span>
          </button>
          <div className="video-label">
            <strong>DEMONSTRAÇÃO COMPLETA</strong>
            <span>Seu vídeo de apresentação será inserido aqui</span>
          </div>
        </div>

        <div className="launch-offer reveal">
          <div className="launch-copy">
            <span>CONDIÇÃO ESPECIAL DE LANÇAMENTO</span>
            <strong>De R$ 197 por apenas R$ 39,90</strong>
          </div>
          <PriceBlock compact />
          <a className="primary-cta" href="#oferta">Quero garantir por R$ 39,90</a>
        </div>
        <p className="microcopy">Licença anual • Uso no Chrome desktop • Compra segura</p>
        <div className="guarantee-carousel" aria-label="Garantia de sete dias">
          <div className="guarantee-track">
            {Array.from({ length: 6 }).map((_, index) => (
              <span key={index}><b>7 DIAS DE GARANTIA</b><i>OU SEU DINHEIRO DE VOLTA</i></span>
            ))}
          </div>
        </div>
      </section>

      <section className="section problems" id="beneficios">
        <div className="section-heading reveal">
          <p className="kicker">Uma ferramenta. Diferentes possibilidades.</p>
          <h2>Do e-commerce ao site cinematográfico.</h2>
          <p className="showcase-intro">Capture a estrutura visual, os arquivos e os recursos importantes de diferentes tipos de site. Leve uma base organizada para o seu ambiente de desenvolvimento e concentre seu tempo no que gera valor: adaptar, personalizar e entregar.</p>
        </div>
        <div className="showcase-grid">
          {showcaseSites.map((site, index) => (
            <article className={`showcase-card reveal ${index === 0 ? "showcase-featured" : ""}`} key={site.title}>
              <div className="showcase-visual">
                <img src={site.image} alt={site.alt} loading="lazy" />
                <span className="showcase-tag">{site.tag}</span>
              </div>
              <div className="showcase-copy">
                <h3>{site.title}</h3>
                <p>{site.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="showcase-banner reveal">
          <strong>Pare de reconstruir tudo do zero.</strong>
          <p>Leve os recursos junto, enxergue além da aparência e comece cada projeto com muito mais informação.</p>
          <a href="#video">Ver como funciona <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="section audience" id="para-quem">
        <div className="section-heading reveal">
          <p className="kicker">Para quem é</p>
          <h2>Feito para quem transforma<br />referência em execução.</h2>
        </div>
        <div className="feature-list reveal">
          {idealFor.map((item) => <div className="feature-row" key={item}><CheckIcon /><p>{item}</p></div>)}
        </div>
      </section>

      <section className="section scenarios" aria-labelledby="scenarios-title">
        <div className="section-heading centered reveal">
          <p className="kicker">Avaliações</p>
          <h2 id="scenarios-title">Mais velocidade para<br />tirar projetos do papel.</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="google-review reveal" key={review.name}>
              <div className="review-topline">
                <span className={`message-avatar ${review.avatarClass}`}>{review.initials}</span>
                <div><strong>{review.name}</strong><small>{review.role}</small></div>
                <span className="google-g" aria-label="Google">G</span>
              </div>
              <div className="review-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <strong className="review-highlight">{review.highlight}</strong>
              <p>“{review.text}”</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section not-for" id="nao-e-para">
        <div className="section-heading reveal">
          <p className="kicker">Transparência antes da compra</p>
          <h2>O SiteGen Clone<br />não faz milagres.</h2>
        </div>
        <div className="feature-list negative reveal">
          {notFor.map((item) => <div className="feature-row" key={item}><CrossIcon /><p>{item}</p></div>)}
        </div>
      </section>

      <section className="offer" id="oferta">
        <div className="offer-glow" />
        <div className="offer-copy reveal">
          <p className="kicker">Acesso anual de lançamento</p>
          <h2>Construa sua própria agência digital.<br />Entregue projetos em outro nível.</h2>
          <p>Receba a extensão, o treinamento de instalação e o suporte inicial para acelerar seu fluxo, atender mais clientes e transformar referências em projetos profissionais.</p>
          <p className="secret-prompts">Prompts secretos para fazer seus sites ficarem ainda melhores.</p>
          <ul>
            <li><CheckIcon /> Extensão SiteGen Clone</li>
            <li><CheckIcon /> Acesso válido por 1 ano</li>
            <li><CheckIcon /> Captura Standard e Forense</li>
            <li><CheckIcon /> Treinamento passo a passo</li>
            <li><CheckIcon /> Biblioteca de prompts secretos</li>
          </ul>
        </div>
        <div className="offer-panel reveal">
          <div className="guarantee-seal" aria-hidden="true"><strong>7</strong><span>DIAS</span></div>
          <div className="guarantee-copy"><strong>Teste por 7 dias sem risco</strong><span>Se não fizer sentido para o seu fluxo, solicite seu dinheiro de volta dentro do prazo da garantia.</span></div>
          <PriceBlock />
          <a className="buy-button" href="#video">Quero garantir meu acesso <span>→</span></a>
          <a className="whatsapp-secondary" href={whatsappUrl} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Falar no WhatsApp e tirar dúvidas
          </a>
        </div>
      </section>

      <a
        className="whatsapp-float"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp para tirar dúvidas sobre o SiteGen Clone"
      >
        <WhatsAppIcon />
        <span className="whatsapp-text"><strong>Falar no WhatsApp</strong><small>Tirar dúvidas</small></span>
      </a>

      <footer>
        <a className="brand footer-brand" href="#inicio" aria-label="SiteGen Clone — início"><img className="brand-logo" src="/brand/sitegen-clone-logo.jpg" alt="SiteGen Clone" /></a>
        <p>Use somente em páginas próprias ou com autorização.</p>
        <span>© 2026 FFR do Brasil Technology</span>
      </footer>
    </main>
  );
}
