import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import BrandLogo from './components/BrandLogo';
import FeatureCard from './components/FeatureCard';
import Icon from './components/Icon';
import SectionHeading from './components/SectionHeading';
import {
  commercialModel,
  conditionsColumns,
  credibilityItems,
  deliveryFlow,
  desenrolaEdge,
  footerContacts,
  heroSignals,
  heroStats,
  investmentBreakdown,
  investmentNote,
  navigationLinks,
  proposalFlags,
  proposalMeta,
  strategicGains,
  systemModules,
  valuePillars,
} from './data/proposal';

const pdfPath = `${import.meta.env.BASE_URL}${encodeURIComponent(
  proposalMeta.pdfFileName,
)}`;

const whatsappUrl = `https://wa.me/${proposalMeta.phoneRaw}?text=${encodeURIComponent(
  `Olá, quero avançar com o projeto ${proposalMeta.systemName} para a ${proposalMeta.clientShortName}.`,
)}`;

function App() {
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    let isMounted = true;
    const absolutePdfUrl = new URL(pdfPath, window.location.href).toString();

    QRCode.toDataURL(absolutePdfUrl, {
      width: 340,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#e8f2ff',
        light: '#0000',
      },
    })
      .then((url) => {
        if (isMounted) {
          setQrCodeUrl(url);
        }
      })
      .catch(() => {
        if (isMounted) {
          setQrCodeUrl('');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    nodes.forEach((node, index) => {
      node.style.setProperty('--reveal-delay', `${(index % 8) * 55}ms`);
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <div className="bg-orb bg-orb-a" />
      <div className="bg-orb bg-orb-b" />
      <div className="bg-grid" />

      <header className="site-header">
        <a className="site-brand" href="#topo">
          <BrandLogo size="xs" />
          <div className="site-brand-copy">
            <strong>{proposalMeta.proposerName}</strong>
            <span>Proposta viva para {proposalMeta.clientShortName}</span>
          </div>
        </a>

        <nav className="site-nav">
          {navigationLinks.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="page-main">
        <section className="hero section-shell" id="topo">
          <div className="hero-copy">
            <div className="hero-badge is-visible" data-reveal>
              <span>{proposalMeta.proposerName}</span>
              <span className="hero-badge-dot" />
              <span>{proposalMeta.clientShortName}</span>
              <span className="hero-badge-dot" />
              <span>{proposalMeta.systemName}</span>
            </div>

            <h1 className="is-visible" data-reveal>
              Operação industrial com
              <span> controle, fluxo e escala.</span>
            </h1>

            <p className="hero-summary is-visible" data-reveal>
              Proposta comercial para desenvolvimento do {proposalMeta.systemName},
              uma plataforma web sob medida para conectar comercial, engenharia,
              produção, materiais, almoxarifado e financeiro em um único sistema.
            </p>

            <div className="hero-actions is-visible" data-reveal>
              <a className="button button-primary" href={pdfPath} download={proposalMeta.pdfFileName}>
                <Icon name="download" />
                Baixar proposta oficial
              </a>

              <a
                className="button button-secondary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="arrow" />
                Falar com a DESENROLA AI
              </a>
            </div>

            <div className="hero-signals is-visible" data-reveal>
              {heroSignals.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="credibility-grid is-visible" data-reveal>
              {credibilityItems.map((item) => (
                <article className="credibility-card" key={item.label}>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-stage is-visible" data-reveal>
            <article className="surface-panel hero-brand-panel">
              <div className="hero-brand-copy">
                <span className="section-eyebrow">DESENROLA AI</span>
                <h2>Software sob medida com leitura de operação enterprise.</h2>
                <p>
                  A proposta foi desenhada para posicionar o {proposalMeta.systemName}
                  como uma base operacional robusta, rastreável e pronta para evolução.
                </p>
              </div>

              <BrandLogo
                className="hero-brand-logo"
                size="lg"
                caption="Branding integrado à proposta viva da solução."
              />
            </article>

            <div className="hero-stage-grid">
              <article className="surface-panel hero-system-panel">
                <div className="panel-kicker">Visão do sistema</div>
                <h3>Uma base única para vender, orçar, produzir e acompanhar resultado.</h3>

                <div className="hero-mini-grid">
                  {systemModules.slice(0, 4).map((module) => (
                    <div className="hero-mini-card" key={module.title}>
                      <span>{module.eyebrow}</span>
                      <strong>{module.title}</strong>
                    </div>
                  ))}
                </div>
              </article>

              <div className="hero-side-column">
                <article className="surface-panel qr-panel">
                  <div className="panel-kicker">Documento oficial</div>

                  <div className="qr-frame">
                    {qrCodeUrl ? (
                      <img src={qrCodeUrl} alt={`QR Code para ${proposalMeta.pdfFileName}`} />
                    ) : (
                      <div className="qr-placeholder" />
                    )}
                  </div>

                  <p>Escaneie para abrir o PDF oficial da proposta em qualquer dispositivo.</p>
                </article>

                <article className="surface-panel hero-stats-panel">
                  {heroStats.map((item) => (
                    <div className="hero-stat-row" key={item.label}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell" id="solucao">
          <SectionHeading
            eyebrow="O que esta solução entrega"
            title="Uma proposta de software que organiza a operação e eleva o nível de controle."
            description="A leitura aqui é executiva: menos texto corrido, mais clareza sobre valor entregue, governança e impacto operacional."
          />

          <div className="pillars-grid">
            {valuePillars.map((pillar) => (
              <FeatureCard
                className="feature-card-pillar"
                key={pillar.title}
                icon={pillar.icon}
                title={pillar.title}
                description={pillar.description}
              />
            ))}
          </div>
        </section>

        <section className="section-shell" id="sistema">
          <div className="system-section-head">
            <SectionHeading
              eyebrow="Visão do sistema"
              title="Os módulos foram organizados para espelhar a operação real da MSF."
              description="Cada bloco abaixo resume a leitura funcional do sistema com linguagem mais objetiva, visual e orientada a benefício."
            />

            <article className="surface-panel edge-panel" data-reveal>
              <span className="section-eyebrow">Por que DESENROLA AI</span>
              <h3>Entrega sob medida com visão de negócio, não apenas desenvolvimento.</h3>

              <ul className="clean-list">
                {desenrolaEdge.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="modules-grid">
            {systemModules.map((module) => (
              <FeatureCard
                className="feature-card-module"
                key={module.title}
                icon={module.icon}
                eyebrow={module.eyebrow}
                title={module.title}
                description={module.description}
                items={module.items}
              />
            ))}
          </div>

          <div className="delivery-strip" data-reveal>
            {deliveryFlow.map((item, index) => (
              <div className="delivery-step" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell">
          <SectionHeading
            eyebrow="Ganhos estratégicos"
            title="O projeto foi estruturado para reduzir atrito operacional e aumentar previsibilidade."
            description="O valor não está apenas no software em si, mas no ganho gerencial e na coordenação entre áreas."
            align="center"
          />

          <div className="gains-grid">
            {strategicGains.map((item) => (
              <FeatureCard
                className="feature-card-gain"
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </section>

        <section className="section-shell" id="modelo-comercial">
          <SectionHeading
            eyebrow="Modelo comercial"
            title="Implantação sob medida, licenciamento contínuo e sustentação opcional após a entrega."
            description="A proposta foi simplificada para facilitar decisão comercial sem perder segurança sobre escopo, suporte e condições principais."
          />

          <div className="model-grid">
            <article className="surface-panel model-panel" data-reveal>
              <div className="panel-kicker">O que está contemplado</div>
              <h3>Primeira versão operacional entregue com treinamento inicial incluso.</h3>

              <ul className="clean-list">
                {commercialModel.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="model-divider" />

              <div className="panel-kicker">Sustentação mensal opcional</div>
              <ul className="clean-list">
                {commercialModel.maintenance.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="surface-panel model-panel" data-reveal>
              <div className="panel-kicker">Condições principais</div>

              <div className="conditions-card-grid">
                {commercialModel.conditions.map((item) => (
                  <FeatureCard
                    className="feature-card-condition"
                    key={item.title}
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                  />
                ))}
              </div>

              <div className="sla-grid">
                {commercialModel.responseTimes.map((item) => (
                  <div className="sla-card" key={item.label}>
                    <small>{item.label}</small>
                    <strong>{item.time}</strong>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <p className="fine-print" data-reveal>
            {commercialModel.footnote}
          </p>
        </section>

        <section className="section-shell" id="investimento">
          <SectionHeading
            eyebrow="Investimento"
            title="Leitura financeira simplificada, com protagonismo visual e clareza de decisão."
            description="A proposta destaca implantação, sustentação e composição referencial sem recorrer a tabelas pesadas."
          />

          <div className="pricing-layout">
            <article className="surface-panel price-panel price-panel-primary" data-reveal>
              <div className="panel-kicker">Implantação</div>
              <strong>{commercialModel.implementationTotal}</strong>
              <p>
                Desenvolvimento, customização, implantação e disponibilização da primeira
                versão operacional do sistema integrado.
              </p>

              <div className="milestone-grid">
                <div className="milestone-card">
                  <small>Entrada / Setup</small>
                  <strong>{commercialModel.setup}</strong>
                  <span>Na aprovação da proposta e autorização formal de início.</span>
                </div>

                <div className="milestone-card">
                  <small>Entrega / Homologação</small>
                  <strong>{commercialModel.delivery}</strong>
                  <span>Na disponibilização da primeira versão operacional para validação final.</span>
                </div>
              </div>
            </article>

            <div className="pricing-side">
              <article className="surface-panel price-panel" data-reveal>
                <div className="panel-kicker">Recorrência opcional</div>
                <strong>{commercialModel.monthly}</strong>
                <p>Plano de suporte, manutenção corretiva e evolutiva de baixa complexidade após a garantia.</p>
              </article>

              <article className="surface-panel breakdown-panel" data-reveal>
                <div className="panel-kicker">Composição referencial</div>

                <div className="breakdown-list">
                  {investmentBreakdown.map((item) => (
                    <div className="breakdown-row" key={item.title}>
                      <p>{item.title}</p>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>

                <p className="breakdown-note">{investmentNote}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-shell" id="condicoes">
          <SectionHeading
            eyebrow="Condições e premissas"
            title="Os limites da proposta estão claros para proteger escopo, cronograma e expectativa de entrega."
            description="Nesta versão web, as condições foram condensadas para leitura rápida. O PDF oficial continua sendo a referência completa do documento."
          />

          <div className="flag-grid" data-reveal>
            {proposalFlags.map((item) => (
              <div className="flag-pill" key={item}>
                {item}
              </div>
            ))}
          </div>

          <div className="conditions-grid">
            {conditionsColumns.map((column) => (
              <article className="surface-panel conditions-column" data-reveal key={column.title}>
                <h3>{column.title}</h3>
                <ul className="clean-list">
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell">
          <div className="surface-panel final-cta" data-reveal>
            <div className="final-cta-copy">
              <span className="section-eyebrow">Fechamento</span>
              <h2>Se a MSF busca uma operação mais integrada, previsível e escalável, o próximo passo já está desenhado.</h2>
              <p>
                A {proposalMeta.proposerName} se coloca à disposição para conduzir o
                projeto do {proposalMeta.systemName} com abordagem técnica, visão de
                negócio e foco em entrega operacional.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href={pdfPath} download={proposalMeta.pdfFileName}>
                  <Icon name="download" />
                  Baixar PDF oficial
                </a>

                <a
                  className="button button-secondary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="arrow" />
                  Avançar por WhatsApp
                </a>
              </div>
            </div>

            <div className="final-cta-side">
              <BrandLogo
                className="final-brand-logo"
                size="md"
                caption="Marca aplicada como parte da identidade da proposta."
              />

              <div className="contact-stack">
                {footerContacts.map((contact) => (
                  <a href={contact.href} key={contact.label} target="_blank" rel="noreferrer">
                    <Icon name={contact.icon} size={18} />
                    <div>
                      <small>{contact.label}</small>
                      <strong>{contact.value}</strong>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="mobile-action-dock">
        <a className="mobile-dock-button mobile-dock-primary" href={pdfPath} download={proposalMeta.pdfFileName}>
          <Icon name="download" size={18} />
          <span>PDF oficial</span>
        </a>

        <a
          className="mobile-dock-button mobile-dock-secondary"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="arrow" size={18} />
          <span>WhatsApp</span>
        </a>
      </div>

      <footer className="site-footer">
        <p>Proposta comercial web da {proposalMeta.proposerName} para {proposalMeta.clientName}.</p>
        <span>CNPJ {proposalMeta.clientCnpj}</span>
      </footer>
    </div>
  );
}

export default App;
