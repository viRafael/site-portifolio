import { Effects } from "@/components/Effects";

export default function Home() {
  return (
    <>
      <Effects />
<div id="cursor-glow" />
<div className="wrapper">

  
  <aside className="left">
    <div className="left-top">
      <div className="name">Rafael Vieira</div>
      <div className="role">Backend Developer · Full-Stack</div>
      <p className="tagline">Construo sistemas reais, do backend robusto ao produto que chega no usuário.</p>

      <nav>
        <a href="#sobre" className="nav-item active">Sobre</a>
        <a href="#experiencia" className="nav-item">Experiência</a>
        <a href="#projetos" className="nav-item">Projetos</a>
      </nav>
    </div>

    
    <div className="socials">
      
      <a href="https://github.com/viRafael" target="_blank" rel="noopener noreferrer" title="GitHub">
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-label="GitHub">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      </a>
      
      <a href="https://linkedin.com/in/rafael-vieiraa" target="_blank" rel="noopener noreferrer" title="LinkedIn">
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-label="LinkedIn">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      </a>
      
      <a href="mailto:contato@rafaelvieira.dev" title="E-mail">
        <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-label="E-mail">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M2 7l10 7 10-7"/>
        </svg>
      </a>
    </div>
  </aside>

  
  <main className="right">

    
    <section id="sobre">
      <div className="section-label">Sobre</div>
      <div className="about-text">
        <p>
          Sou desenvolvedor back-end com foco em <strong>NestJS, Node.js e TypeScript</strong>, cursando Bacharelado em Sistemas de Informação na <a href="https://www.ufba.br" target="_blank" rel="noopener noreferrer">UFBA</a>. Trabalho principalmente no lado do servidor (APIs RESTful, filas assíncronas, integração com serviços externos), mas consigo carregar um projeto do back ao front quando necessário.
        </p>
        <p>
          Na <a href="#experiencia">TITAN</a>, empresa júnior de engenharia da UFBA, atuei em paralelo como desenvolvedor do back-end de um SaaS e como líder da área comercial. Essa combinação de código e gestão me deu uma visão de produto que vai além do técnico: entendo o problema antes de abrir o editor.
        </p>
        <p>
          Paralelamente, pesquiso Engenharia de Software no <strong>Aries Lab</strong> com bolsa CNPq (PIBIC), onde desenvolvi o <a href="#projetos">AriesLinter</a>, uma ferramenta de análise estática para test smells em Java, publicada e apresentada no <strong>SBES 2025</strong>, com menção honrosa no SBES 2026. Também estudo <strong>IA e LLMs</strong> e uso o ecossistema Claude no dia a dia.
        </p>
      </div>
    </section>

    
    <section id="experiencia">
      <div className="section-label">Experiência</div>
      <div className="exp-list">

        
        <div className="exp-entry">
          <div className="exp-date">Nov 2025<br />até hoje</div>
          <div className="exp-body">
            <div className="exp-title">
              Diretor Comercial
              <a href="https://titanjr.com.br" target="_blank" rel="noopener noreferrer" className="ext">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3" /></svg>
              </a>
            </div>
            <div className="exp-company">TITAN · Empresa Júnior de Engenharia da Computação da UFBA</div>
            <div className="sub-role">Trajetória: Consultor → Gerente → Diretor Comercial</div>
            <p className="exp-desc">
              Lidero a área comercial da empresa júnior: reformulei o funil de vendas e as etapas de diagnóstico e fechamento, implementei sistema de indicação e prospecção ativa, e conduzi a reformulação da identidade visual e dos processos internos. Responsável pelo recorde de mais de 60 leads captados no funil em 2026.
            </p>
            <div className="chip-row">
              <span className="chip">Liderança de equipe</span>
              <span className="chip neutral">Gestão comercial</span>
              <span className="chip neutral">Funil de vendas</span>
              <span className="chip neutral">Prospecção ativa</span>
            </div>
          </div>
        </div>

        
        <div className="exp-entry">
          <div className="exp-date">Jan 2025<br />até hoje</div>
          <div className="exp-body">
            <div className="exp-title">
              Desenvolvedor Back-end
              <a href="https://titanjr.com.br" target="_blank" rel="noopener noreferrer" className="ext">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3" /></svg>
              </a>
            </div>
            <div className="exp-company">TITAN · Empresa Júnior de Engenharia da Computação da UFBA</div>
            <p className="exp-desc">
              Back-end do <strong style={{ color: "var(--heading)" }}>NeoTributarIA</strong>, plataforma SaaS com integração de APIs de IA para automação tributária, construída com Node.js, NestJS e TypeScript. Em paralelo, desenvolveu-se o ERP interno da diretoria comercial, um sistema de gestão de leads, carteira de clientes e agenda de follow-up que substituiu planilhas e deu visibilidade em tempo real ao time de vendas.
            </p>
            <div className="chip-row">
              <span className="chip">NestJS</span>
              <span className="chip">Node.js</span>
              <span className="chip">TypeScript</span>
              <span className="chip neutral">APIs de IA</span>
              <span className="chip neutral">Supabase</span>
              <span className="chip neutral">React</span>
            </div>
          </div>
        </div>

        
        <div className="exp-entry">
          <div className="exp-date">Set 2024<br />até hoje</div>
          <div className="exp-body">
            <div className="exp-title">
              Pesquisador Científico
              <span className="badge">CNPq · PIBIC</span>
            </div>
            <div className="exp-company">Aries Lab · UFBA</div>
            <p className="exp-desc">
              Desenvolvo ferramentas de análise estática de código em colaboração com pesquisadores de mestrado e doutorado. Principal entrega: o AriesLinter, linter em tempo real para detecção de test smells em Java. Artigo publicado e apresentado no <strong style={{ color: "var(--heading)" }}>SBES 2025</strong>, com menção honrosa no SBES 2026, e artefato publicado no Zenodo.
            </p>
            <div className="chip-row">
              <span className="chip">Java</span>
              <span className="chip">Análise estática</span>
              <span className="chip neutral">Checkstyle</span>
              <span className="chip neutral">Pesquisa acadêmica</span>
              <span className="chip neutral">CI/CD</span>
            </div>
          </div>
        </div>

        
        <div className="exp-entry">
          <div className="exp-date">2024<br />até hoje</div>
          <div className="exp-body">
            <div className="exp-title">
              Bacharelado em Sistemas de Informação
            </div>
            <div className="exp-company">Universidade Federal da Bahia · UFBA</div>
            <p className="exp-desc">
              Graduação em Sistemas de Informação, com atuação simultânea em pesquisa científica (CNPq) e empresa júnior. Estudo aprofundado em Engenharia de Software, algoritmos, banco de dados e arquitetura de sistemas.
            </p>
          </div>
        </div>

      </div>

      <a href="/curriculo-portugues.pdf" target="_blank" rel="noopener noreferrer" className="resume-link">
        Currículo completo em PDF →
      </a>
    </section>

    
    <section id="projetos">
      <div className="section-label">Projetos</div>
      <div className="proj-list">

        
        <div className="proj-card">
          <div className="proj-year">2025</div>
          <div className="proj-body">
            <div className="proj-name">ERP Comercial Titan</div>
            <p className="proj-desc">
              Sistema interno de gestão construído para a diretoria comercial da TITAN. Substituiu planilhas por um funil de leads visual, carteira de clientes, agenda de follow-up e dashboards em tempo real. Usado pela equipe no dia a dia.
            </p>
            <div className="chip-row">
              <span className="chip">React</span>
              <span className="chip neutral">NestJS</span>
              <span className="chip neutral">Node.js</span>
              <span className="chip neutral">Supabase</span>
              <span className="chip neutral">PostgreSQL</span>
            </div>
          </div>
        </div>

        
        <div className="proj-card">
          <div className="proj-year">2025</div>
          <div className="proj-body">
            <div className="proj-name">Panorama Marcos</div>
            <p className="proj-desc">
              Plataforma SaaS de mercado financeiro por assinatura: cotações tick a tick via WebSocket, chat entre investidores, resumo diário gerado por IA e calendário econômico. Microserviço em Go com Redis para dados em tempo real; frontend em Next.js 16.
            </p>
            <div className="chip-row">
              <span className="chip">Go</span>
              <span className="chip">WebSocket</span>
              <span className="chip neutral">Redis</span>
              <span className="chip neutral">Next.js 16</span>
              <span className="chip neutral">NestJS 11</span>
              <span className="chip neutral">IA</span>
            </div>
          </div>
        </div>

        
        <div className="proj-card">
          <div className="proj-year">2025</div>
          <div className="proj-body">
            <div className="proj-name">NeoTributarIA</div>
            <p className="proj-desc">
              SaaS tributário desenvolvido na TITAN com integração de APIs de IA para automatizar análises e obrigações fiscais. Back-end construído com NestJS e TypeScript, com arquitetura modular pensada para escalar.
            </p>
            <div className="chip-row">
              <span className="chip">NestJS</span>
              <span className="chip">TypeScript</span>
              <span className="chip neutral">Node.js</span>
              <span className="chip neutral">APIs de IA</span>
              <span className="chip neutral">SaaS</span>
            </div>
          </div>
        </div>

        
        <div className="proj-card">
          <div className="proj-year">2024</div>
          <div className="proj-body">
            <div className="proj-name">
              <a href="https://github.com/viRafael/arieslinter" target="_blank" rel="noopener noreferrer">
                AriesLinter
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width={13} height={13}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3" /></svg>
              </a>
              <span className="badge">SBES 2025</span>
            </div>
            <p className="proj-desc">
              Linter em tempo real com 17 regras para detectar test smells em código Java, integrado a VS Code e IntelliJ e compatível com pipelines de CI/CD. Publicado e apresentado no <strong style={{ color: "var(--heading)" }}>SBES 2025</strong> (<em>AriesLinter: Sniffing Test Smells Before They Happen</em>), com artefato no Zenodo. Menção honrosa no SBES 2026.
            </p>
            <div className="chip-row">
              <span className="chip">Java</span>
              <span className="chip">Checkstyle</span>
              <span className="chip neutral">VS Code Extension</span>
              <span className="chip neutral">IntelliJ Plugin</span>
              <span className="chip neutral">CI/CD</span>
              <span className="chip neutral">Pesquisa acadêmica</span>
            </div>
          </div>
        </div>

        
        <div className="proj-card">
          <div className="proj-year">2024</div>
          <div className="proj-body">
            <div className="proj-name">
              <a href="https://github.com/viRafael/API-Servicos" target="_blank" rel="noopener noreferrer">
                API · Serviços
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" width={13} height={13}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3" /></svg>
              </a>
            </div>
            <p className="proj-desc">
              API REST de agendamento construída para praticar integrações reais: autenticação JWT, sincronização com Google Calendar, notificações em tempo real via Socket.io, pagamentos Stripe com Webhooks e processamento assíncrono com Bull e Redis. Código aberto no GitHub.
            </p>
            <div className="chip-row">
              <span className="chip">Node.js</span>
              <span className="chip neutral">Stripe</span>
              <span className="chip neutral">Socket.io</span>
              <span className="chip neutral">Redis</span>
              <span className="chip neutral">Bull</span>
              <span className="chip neutral">Docker</span>
              <span className="chip neutral">Prisma</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    
    <p className="footer-note">
      Desenvolvido e codificado por mim. Construído com HTML, CSS e JavaScript puro. Tipografia em <a href="https://rsms.me/inter/" target="_blank" rel="noopener noreferrer">Inter</a>.
    </p>

  </main>
</div>
    </>
  );
}
