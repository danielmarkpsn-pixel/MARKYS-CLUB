"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Crown,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  PlayCircle,
  Sparkles,
  X,
} from "lucide-react";

type Locale = "pt" | "en";

const copy = {
  pt: {
    nav: ["Explorar", "Benefícios", "Planos"],
    signIn: "Entrar",
    join: "Seja membro",
    eyebrow: "UM UNIVERSO DE POSSIBILIDADES",
    titleA: "Seu próximo nível",
    titleB: "começa aqui.",
    intro:
      "Conhecimento, criatividade e conteúdo exclusivo em um só lugar. Entre para uma comunidade feita para quem está sempre descobrindo o próximo passo.",
    explore: "Explorar o clube",
    learn: "Descubra como funciona",
    members: "UM CLUBE. NOVAS POSSIBILIDADES.",
    membersTitle: "Conteúdo que acompanha sua curiosidade.",
    membersText:
      "Uma biblioteca em constante evolução, criada para inspirar, ensinar e transformar boas ideias em novas possibilidades.",
    categories: [
      ["01 / APRENDER", "Ideias que expandem", "Artigos, guias e conteúdos para desenvolver novas habilidades."],
      ["02 / CRIAR", "Recursos para fazer", "Templates, materiais digitais e ferramentas para tirar projetos do papel."],
      ["03 / EXPLORAR", "Experiências exclusivas", "Vídeos, coleções especiais e perspectivas que vão além do comum."],
    ],
    preview: "UMA AMOSTRA DO QUE VEM POR AÍ",
    previewTitle: "Um espaço para ir além.",
    previewText:
      "Pré-visualize uma seleção aberta. A biblioteca completa será reservada aos membros.",
    cards: [
      ["INSIGHTS", "O poder de uma nova perspectiva", "Leituras para provocar ideias e abrir caminhos."],
      ["DIGITAL TOOLKIT", "Ferramentas para sua próxima ideia", "Recursos práticos para organizar e criar."],
      ["EXCLUSIVE SERIES", "Histórias que inspiram movimento", "Vídeos e conteúdos especiais para membros."],
    ],
    locked: "CONTEÚDO PARA MEMBROS",
    benefitsEyebrow: "FEITO PARA SUA PRÓXIMA DESCOBERTA",
    benefitsTitle: "Mais do que conteúdo. Um impulso para evoluir.",
    benefits: [
      ["Uma biblioteca viva", "Novos conteúdos e recursos adicionados continuamente."],
      ["Acesso em um só lugar", "Organize sua jornada entre artigos, vídeos e materiais."],
      ["Uma experiência premium", "Navegação simples, foco no conteúdo e acesso de qualquer lugar."],
    ],
    plansEyebrow: "SEU ACESSO COMEÇA AQUI",
    plansTitle: "Escolha fazer parte.",
    plansText: "Planos e benefícios serão apresentados em breve. Estamos preparando uma experiência completa para os primeiros membros.",
    notify: "Quero saber quando abrir",
    footer: "CONHECIMENTO. CRIATIVIDADE. POSSIBILIDADES.",
    footerText: "Um clube para mentes em movimento.",
    soon: "EM BREVE",
  },
  en: {
    nav: ["Explore", "Benefits", "Plans"],
    signIn: "Sign in",
    join: "Become a member",
    eyebrow: "A UNIVERSE OF POSSIBILITIES",
    titleA: "Your next level",
    titleB: "starts here.",
    intro:
      "Knowledge, creativity, and exclusive content in one place. Join a community for people who are always discovering what comes next.",
    explore: "Explore the club",
    learn: "Discover how it works",
    members: "ONE CLUB. NEW POSSIBILITIES.",
    membersTitle: "Content that follows your curiosity.",
    membersText:
      "An evolving library designed to inspire, teach, and turn great ideas into new possibilities.",
    categories: [
      ["01 / LEARN", "Ideas that expand", "Articles, guides, and content to help you develop new skills."],
      ["02 / CREATE", "Resources to make", "Templates, digital assets, and tools to bring projects to life."],
      ["03 / EXPLORE", "Exclusive experiences", "Videos, special collections, and perspectives beyond the ordinary."],
    ],
    preview: "A FIRST LOOK AT WHAT'S AHEAD",
    previewTitle: "A space to go further.",
    previewText:
      "Preview a selection of open content. The full library will be reserved for members.",
    cards: [
      ["INSIGHTS", "The power of a new perspective", "Ideas to spark curiosity and open new paths."],
      ["DIGITAL TOOLKIT", "Tools for your next big idea", "Practical resources to organize and create."],
      ["EXCLUSIVE SERIES", "Stories that inspire action", "Special videos and content created for members."],
    ],
    locked: "MEMBERS-ONLY CONTENT",
    benefitsEyebrow: "MADE FOR YOUR NEXT DISCOVERY",
    benefitsTitle: "More than content. Momentum to grow.",
    benefits: [
      ["A living library", "Fresh content and resources added continuously."],
      ["Everything in one place", "Shape your journey across articles, videos, and resources."],
      ["A premium experience", "Simple navigation, content-first design, and access anywhere."],
    ],
    plansEyebrow: "YOUR ACCESS STARTS HERE",
    plansTitle: "Choose to belong.",
    plansText: "Membership plans and benefits are coming soon. We're preparing a complete experience for our first members.",
    notify: "Tell me when it opens",
    footer: "KNOWLEDGE. CREATIVITY. POSSIBILITIES.",
    footerText: "A club for minds in motion.",
    soon: "COMING SOON",
  },
};

const categoryIcons = [BookOpen, Layers3, PlayCircle];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[locale];

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="MARKYS CLUB home">
          <span className="brand-mark"><Crown size={18} strokeWidth={1.6} /></span>
          <span>MARKYS<span className="brand-light"> CLUB</span></span>
        </a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          <a href="#explore" onClick={closeMenu}>{t.nav[0]}</a>
          <a href="#benefits" onClick={closeMenu}>{t.nav[1]}</a>
          <a href="#membership" onClick={closeMenu}>{t.nav[2]}</a>
        </nav>
        <div className="header-actions">
          <button className="language-switch" onClick={() => setLocale(locale === "pt" ? "en" : "pt")} aria-label="Change language">
            <Globe2 size={15} /> {locale === "pt" ? "PT" : "EN"} <span className="language-divider">/</span> {locale === "pt" ? "EN" : "PT"}
          </button>
          <a className="sign-in" href="#membership">{t.signIn}</a>
          <a className="button button-small" href="#membership">{t.join}<ArrowUpRight size={15} /></a>
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</div>
          <h1>{t.titleA}<br /><span>{t.titleB}</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button" href="#explore">{t.explore}<ArrowUpRight size={17} /></a>
            <a className="text-link" href="#benefits">{t.learn}<ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-dot" /> {t.members}</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="hero-emblem"><Crown size={58} strokeWidth={0.8} /><span>MC</span></div>
          <div className="floating-label label-top"><Sparkles size={14} /> IDEAS / 001</div>
          <div className="floating-label label-bottom">EST. 2026 <span>✳</span> GLOBAL COMMUNITY</div>
          <div className="art-index">01 — 03</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line" /><span>01 / 04</span></div>
      </section>

      <section className="intro-section section-pad" id="explore">
        <div className="section-kicker">{t.members}</div>
        <div className="intro-grid">
          <h2>{t.membersTitle}</h2>
          <p>{t.membersText}</p>
        </div>
        <div className="category-grid">
          {t.categories.map((item, i) => {
            const Icon = categoryIcons[i];
            return <article className="category-card" key={item[0]}>
              <div className="category-top"><span>{item[0]}</span><Icon size={21} strokeWidth={1.3} /></div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
              <span className="card-arrow"><ArrowUpRight size={17} /></span>
            </article>;
          })}
        </div>
      </section>

      <section className="preview-section section-pad">
        <div className="preview-heading">
          <div><div className="section-kicker">{t.preview}</div><h2>{t.previewTitle}</h2></div>
          <p>{t.previewText}</p>
        </div>
        <div className="preview-grid">
          {t.cards.map((item, i) => <article className={"preview-card preview-card-" + i} key={item[0]}>
            <div className="preview-artwork">
              <span className="artwork-number">0{i + 1}</span>
              {i === 0 ? <div className="artwork-orb"><span /></div> : i === 1 ? <div className="artwork-stack"><i /><i /><i /></div> : <div className="artwork-play"><PlayCircle size={48} strokeWidth={0.8} /></div>}
              <span className="artwork-tag">{item[0]}</span>
            </div>
            <div className="preview-copy"><div><h3>{item[1]}</h3><p>{item[2]}</p></div><span className="preview-arrow"><ArrowUpRight size={18} /></span></div>
            {i === 2 && <div className="locked-ribbon"><LockKeyhole size={12} /> {t.locked}</div>}
          </article>)}
        </div>
      </section>

      <section className="benefits-section section-pad" id="benefits">
        <div className="benefits-heading">
          <div className="section-kicker">{t.benefitsEyebrow}</div>
          <h2>{t.benefitsTitle}</h2>
        </div>
        <div className="benefits-list">
          {t.benefits.map((item, i) => <div className="benefit-row" key={item[0]}>
            <span className="benefit-index">0{i + 1}</span>
            <h3>{item[0]}</h3>
            <p>{item[1]}</p>
            <Check size={17} className="benefit-check" />
          </div>)}
        </div>
      </section>

      <section className="membership-section section-pad" id="membership">
        <div className="membership-orbit" />
        <div className="section-kicker">{t.plansEyebrow}</div>
        <Crown className="membership-crown" size={30} strokeWidth={1.1} />
        <h2>{t.plansTitle}</h2>
        <p>{t.plansText}</p>
        <a className="button" href="mailto:hello@markys.club?subject=MARKYS%20CLUB">{t.notify}<ArrowRight size={17} /></a>
        <span className="coming-soon">{t.soon}</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><Crown size={17} strokeWidth={1.6} /></span><span>MARKYS<span className="brand-light"> CLUB</span></span></a>
        <div className="footer-center"><span>{t.footer}</span><small>© 2026 MARKYS CLUB. ALL RIGHTS RESERVED.</small></div>
        <div className="footer-right">{t.footerText}<ArrowUpRight size={15} /></div>
      </footer>
    </main>
  );
}
