'use client';

import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  Award,
  Check,
  ChevronDown,
  Compass,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  COMPETENCY_PILLARS,
  COURSES,
  EDUCATION,
  EXPERIENCES,
  FRONTS,
  INDICATORS,
  PROFILE,
  TOOLS,
  type CourseCategory,
  type ExperienceCategory,
} from '@/data/jairo';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { SpotlightCard } from '@/components/SpotlightCard';

type MobileTab = 'resumo' | 'trajetoria' | 'formacao' | 'cursos';
type ExpFilter = 'all' | ExperienceCategory;
type CourseFilter = 'all' | CourseCategory;

const DESKTOP_NAV = [
  { id: 'inicio', label: 'Início' },
  { id: 'atuacao', label: 'Atuação' },
  { id: 'competencias', label: 'Competências' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
] as const;

const MOBILE_TABS: { id: MobileTab; label: string }[] = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'trajetoria', label: 'Trajetória' },
  { id: 'formacao', label: 'Formação' },
  { id: 'cursos', label: 'Cursos' },
];

const FRONT_ICONS = [Wrench, ShieldCheck, Compass] as const;

const BRANDS = [
  'Fiat',
  'Ford Trucks',
  'Volkswagen',
  'General Motors',
  'Sul América',
] as const;

export function CurriculumDossier() {
  const prefersReduced = useReducedMotion();

  const [mobileTab, setMobileTab] = useState<MobileTab>('resumo');
  const [expFilter, setExpFilter] = useState<ExpFilter>('all');
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('all');
  const [openExpIds, setOpenExpIds] = useState<string[]>(['jd-autocenter']);
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastText, setToastText] = useState<string>('');
  const [liveMessage, setLiveMessage] = useState<string>('');

  const timelineRef = useRef<HTMLDivElement | null>(null);

  // Progresso global de leitura no desktop
  const { scrollYProgress } = useScroll();
  const readingScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Trilha luminosa da timeline ligada ao scroll
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const timelineScale = useSpring(timelineProgress, {
    stiffness: 150,
    damping: 26,
  });

  // Luz ambiente dinâmica no Hero acompanhando o cursor no desktop
  const heroX = useMotionValue(500);
  const heroY = useMotionValue(260);
  const smoothHeroX = useSpring(heroX, { stiffness: 120, damping: 24 });
  const smoothHeroY = useSpring(heroY, { stiffness: 120, damping: 24 });
  const heroSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothHeroX}px ${smoothHeroY}px, rgba(217, 155, 82, 0.14), rgba(24, 30, 38, 0.22) 45%, transparent 78%)`;

  function handleHeroMouseMove(event: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    heroX.set(event.clientX - rect.left);
    heroY.set(event.clientY - rect.top);
  }

  const filteredExperiences =
    expFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === expFilter);

  const filteredCourses =
    courseFilter === 'all'
      ? COURSES
      : COURSES.filter((item) => item.category === courseFilter);

  // Scroll-spy para navegação flutuante no desktop
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    if (!media.matches) return;

    const sections = DESKTOP_NAV.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  async function handleCopy(text: string, key: string, announcement: string) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.left = '-9999px';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedKey(key);
      setToastText(announcement);
      setLiveMessage(announcement);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
        setToastText('');
      }, 2400);
    } catch {
      setLiveMessage(`Não foi possível copiar automaticamente: ${text}`);
    }
  }

  function handleMobileTabChange(tab: MobileTab) {
    setMobileTab(tab);
    const contentTop = document.getElementById('mobile-content-anchor');
    if (contentTop) {
      const targetY = contentTop.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > targetY) {
        window.scrollTo({
          top: Math.max(0, targetY - 64),
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
      }
    }
  }

  function toggleExperience(id: string) {
    setOpenExpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const allFilteredExpanded =
    filteredExperiences.length > 0 &&
    filteredExperiences.every((exp) => openExpIds.includes(exp.id));

  function handleToggleAllExperiences() {
    if (allFilteredExpanded) {
      setOpenExpIds([]);
    } else {
      setOpenExpIds(filteredExperiences.map((exp) => exp.id));
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="print-shell relative min-h-screen bg-[var(--obsidian)] pb-28 text-[var(--ivory)] lg:pb-0">
        {/* Barra de progresso de leitura no desktop */}
        <motion.div
          aria-hidden="true"
          className="no-print fixed top-0 right-0 left-0 z-50 hidden h-[2px] origin-left bg-gradient-to-r from-[var(--copper)] via-[var(--copper-bright)] to-[var(--copper)] lg:block"
          style={{ scaleX: readingScale }}
        />

        {/* NAVEGAÇÃO FLUTUANTE EM VIDRO FOSCO — DESKTOP */}
        <header className="no-print pointer-events-none fixed top-5 right-0 left-0 z-40 hidden justify-center px-6 lg:flex">
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/12 bg-[#11151B]/82 px-3 py-1.5 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <a
              href="#inicio"
              aria-label="Jairo Araujo Rocha — Início"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-2.5 text-sm font-semibold text-[var(--ivory)]"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--copper)]/70 font-display text-xs font-bold text-[var(--copper-bright)]">
                {PROFILE.monogram}
              </span>
              <span className="hidden xl:inline">Jairo Rocha</span>
            </a>

            <nav aria-label="Navegação principal" className="flex items-center">
              <ul className="flex items-center gap-0.5">
                {DESKTOP_NAV.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
                          isActive
                            ? 'text-[var(--obsidian)]'
                            : 'text-[var(--silver)] hover:text-[var(--ivory)]'
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="desktop-nav-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[var(--copper-bright)]"
                          />
                        ) : null}
                        <span className="relative z-10">{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="ml-1 flex items-center gap-1.5 border-l border-white/10 pl-2.5">
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--copper)] px-4 text-xs font-bold text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-bright)]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                aria-label="Salvar currículo em PDF"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--silver)]/45 px-3.5 text-xs font-medium text-[var(--ivory)] transition-colors hover:border-[var(--copper)]/70 hover:bg-white/5"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </header>

        <main id="conteudo-principal">
          {/* HERO CINEMATOGRÁFICO (DESKTOP) / CARTÃO EXECUTIVO NO TOPO (MOBILE) */}
          <section
            id="inicio"
            onMouseMove={handleHeroMouseMove}
            className="print-masthead relative overflow-hidden border-b border-[var(--hairline)] bg-[var(--obsidian)] pt-6 pb-7 lg:flex lg:min-h-[92vh] lg:items-center lg:pt-28 lg:pb-20"
          >
          {/* Camada arquitetural + halo de estúdio */}
          <div
            aria-hidden="true"
            className="no-print studio-grid-bg pointer-events-none absolute inset-0"
          />
          <motion.div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 hidden lg:block"
            style={{ background: heroSpotlight }}
          />
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[var(--copper)]/10 blur-[110px] lg:h-[460px] lg:w-[460px]"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              {/* Coluna Esquerda — Identidade & Proposta de Valor */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4 lg:justify-start lg:gap-4 lg:border-none lg:pb-0 print-rule">
                  <div className="flex items-center gap-2.5 lg:hidden">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--copper)] font-display text-xs font-bold text-[var(--copper-bright)] print-rule print-text-dark"
                    >
                      {PROFILE.monogram}
                    </span>
                    <span className="print-text-muted text-xs font-medium text-[var(--silver)]">
                      Currículo Executivo
                    </span>
                  </div>

                  <span className="print-text-muted inline-flex items-center gap-1.5 rounded-full border border-[var(--copper)]/35 bg-[var(--copper)]/10 px-3 py-1 text-xs font-medium text-[var(--copper-bright)] print-rule">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {PROFILE.city}
                  </span>
                </div>

                {/* ÚNICO h1 da página */}
                <h1 className="font-display print-text-dark mt-5 text-[2.45rem] leading-[1.01] font-semibold tracking-tight text-[var(--ivory)] sm:text-5xl lg:mt-6 lg:text-[4.4rem]">
                  {PROFILE.name}
                </h1>

                <motion.div
                  aria-hidden="true"
                  initial={prefersReduced ? undefined : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="no-print mt-4 h-[2px] w-24 origin-left bg-gradient-to-r from-[var(--copper-bright)] to-transparent"
                />

                <p className="print-text-muted mt-4 max-w-[46ch] text-base font-medium text-[var(--copper-bright)] sm:text-lg lg:text-xl">
                  {PROFILE.headline}
                </p>

                <p className="no-print mt-2.5 text-sm leading-relaxed text-[var(--silver)] lg:hidden">
                  {PROFILE.mobileLead}
                </p>

                <p className="print-text-muted mt-3 hidden max-w-[56ch] text-base leading-relaxed text-[var(--silver)] lg:block print:block">
                  {PROFILE.summary}
                </p>

                {/* Mobile Indicadores Rápidos (oculta no desktop e na impressão) */}
                <dl className="no-print mt-5 grid grid-cols-4 gap-2 border-y border-[var(--hairline)] py-3 lg:hidden">
                  {INDICATORS.map((item) => (
                    <div key={item.label} className="flex flex-col-reverse">
                      <dt className="text-[11px] leading-tight text-[var(--silver)]">
                        {item.label}
                      </dt>
                      <dd className="font-display tabular-nums text-xl font-bold text-[var(--copper-bright)]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Mobile Ações Imediatas acima da dobra */}
                <div className="no-print mt-4 grid grid-cols-3 gap-2 lg:hidden">
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[var(--copper)] px-3 text-xs font-bold text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-bright)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--silver)]/45 bg-white/[0.03] px-3 text-xs font-medium text-[var(--ivory)] transition-colors hover:bg-white/10"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>E-mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    aria-label="Salvar currículo em PDF"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--silver)]/45 bg-white/[0.03] px-3 text-xs font-medium text-[var(--ivory)] transition-colors hover:bg-white/10"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>PDF</span>
                  </button>
                </div>

                {/* Desktop CTAs de impacto */}
                <div className="no-print mt-8 hidden flex-wrap items-center gap-4 lg:flex">
                  <motion.a
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[var(--copper)] px-6 text-sm font-bold text-[var(--obsidian)] shadow-[0_12px_32px_-8px_rgba(217,155,82,0.45)] transition-colors hover:bg-[var(--copper-bright)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Conversar no WhatsApp</span>
                  </motion.a>

                  <motion.button
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md border border-[var(--silver)]/45 bg-[var(--steel)]/70 px-5 text-sm font-semibold text-[var(--ivory)] transition-colors hover:border-[var(--copper)]/70 hover:bg-[var(--steel)]"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Salvar currículo em PDF</span>
                  </motion.button>
                </div>

                {/* Informações de contato exclusivas na impressão A4 */}
                <div className="hidden pt-2 text-xs text-[#222222] print:block">
                  WhatsApp: {PROFILE.whatsappDisplay} · E-mail: {PROFILE.email} ·{' '}
                  {PROFILE.region}
                </div>
              </div>

              {/* Coluna Direita — Painel Executivo de Telemetria (Desktop & Print, visível no SSR) */}
              <aside
                aria-label="Indicadores executivos e marcas atendidas"
                className="steel-surface hidden rounded-xl border border-white/15 p-7 lg:block print:block print:border-[#CCCCCC]"
              >
                <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4 print-rule">
                  <span className="font-display print-text-dark text-lg font-semibold text-[var(--ivory)]">
                    Dossiê Executivo
                  </span>
                  <span className="print-text-muted text-xs font-medium text-[var(--copper-bright)]">
                    {PROFILE.region}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 print:grid-cols-4">
                  {INDICATORS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-md border border-white/8 bg-[#0B0E13]/80 p-4 print-light-box"
                    >
                      <dt className="print-text-muted text-xs text-[var(--silver)]">
                        {stat.label}
                      </dt>
                      <dd className="font-display tabular-nums print-text-dark mt-1 text-3xl font-bold text-[var(--copper-bright)]">
                        <AnimatedCounter value={stat.value} />
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 border-t border-[var(--hairline)] pt-5 print-rule">
                  <p className="print-text-muted mb-3 text-xs font-medium text-[var(--silver)]">
                    Marcas e Seguradoras de Trajetória
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {BRANDS.map((brand) => (
                      <li
                        key={brand}
                        className="print-text-dark rounded-sm border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[var(--ivory)] print-rule"
                      >
                        {brand}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[var(--hairline)] pt-4 text-xs text-[var(--silver)] print-rule print-text-muted">
                  Frentes: Pós-vendas · Perícia (Audatex/SUSEP) · Frotas e Planejamento
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* BARRA SEGMENTADA FLUTUANTE — MOBILE DEDICADA */}
        <div
          id="mobile-content-anchor"
          className="no-print sticky top-2 z-30 mx-auto max-w-2xl px-3 pt-3 lg:hidden"
        >
          <div
            role="group"
            aria-label="Alternar seção no celular"
            className="grid grid-cols-4 rounded-xl border border-white/15 bg-[#11151B]/90 p-1 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            {MOBILE_TABS.map((tab) => {
              const selected = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleMobileTabChange(tab.id)}
                  className={`relative min-h-[44px] rounded-lg px-2 text-xs font-semibold transition-colors ${
                    selected
                      ? 'text-[var(--obsidian)]'
                      : 'text-[var(--silver)] hover:text-[var(--ivory)]'
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="mobile-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--copper-bright)]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CONTEÚDO DAS SEÇÕES */}
        <div className="print-main mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-20">
          {/* BLOCO RESUMO NO MOBILE / SEMPRE VISÍVEL NO DESKTOP E IMPRESSÃO */}
          <div
            className={`print-section space-y-16 lg:space-y-24 ${
              mobileTab === 'resumo' ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* ATUAÇÃO INTEGRADA EM TRÊS FRENTES */}
            <section id="atuacao" aria-labelledby="atuacao-heading">
              <div className="mb-8 flex flex-col gap-2 border-b border-[var(--hairline)] pb-5 md:flex-row md:items-end md:justify-between print-rule">
                <div>
                  <h2
                    id="atuacao-heading"
                    className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
                  >
                    Atuação Integrada em Três Frentes
                  </h2>
                  <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                    Experiência prática nos três lados da operação: concessionária, seguradora e gestão de frotas e planejamento.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-3 print:grid-cols-3">
                {FRONTS.map((front, index) => {
                  const Icon = FRONT_ICONS[index] ?? Compass;
                  return (
                    <motion.div
                      key={front.title}
                      initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <SpotlightCard className="h-full p-6">
                        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[var(--copper)]/35 bg-[var(--copper)]/10 text-[var(--copper-bright)] print-light-box">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="print-text-muted text-xs font-semibold text-[var(--copper-bright)]">
                          {front.brands}
                        </p>
                        <h3 className="font-display print-text-dark mt-1.5 text-2xl font-semibold text-[var(--ivory)]">
                          {front.title}
                        </h3>
                        <p className="print-text-muted mt-2.5 text-sm leading-relaxed text-[var(--silver)]">
                          {front.description}
                        </p>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* COMPETÊNCIAS & FERRAMENTAS */}
            <section id="competencias" aria-labelledby="competencias-heading">
              <div className="mb-8 border-b border-[var(--hairline)] pb-5 print-rule">
                <h2
                  id="competencias-heading"
                  className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
                >
                  Competências e Ferramentas
                </h2>
                <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                  Princípio de liderança, frentes de entrega e sistemas dominados em operação.
                </p>
              </div>

              <motion.blockquote
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="steel-surface print-avoid-break relative overflow-hidden rounded-lg border border-white/10 border-l-4 border-l-[var(--copper)] px-6 py-6 sm:px-8 sm:py-7 print-light-box"
              >
                <div
                  aria-hidden="true"
                  className="no-print pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-[var(--copper)]/10 blur-3xl"
                />
                <p className="font-display print-text-dark relative z-10 max-w-[52ch] text-xl italic leading-relaxed text-[var(--ivory)] sm:text-2xl">
                  “{PROFILE.quote}”
                </p>
              </motion.blockquote>

              <div className="mt-6 grid gap-5 md:grid-cols-2 print:grid-cols-2">
                {COMPETENCY_PILLARS.map((pillar, idx) => (
                  <motion.div
                    key={pillar.title}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                  >
                    <SpotlightCard className="h-full p-6">
                      <h3 className="font-display print-text-dark text-xl font-semibold text-[var(--ivory)]">
                        {pillar.title}
                      </h3>
                      <p className="print-text-muted mt-2 text-sm leading-relaxed text-[var(--silver)]">
                        {pillar.description}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="font-display print-text-dark mb-4 text-xl font-semibold text-[var(--ivory)]">
                  Domínio de Ferramentas
                </h3>
                <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4">
                  {TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className="steel-surface print-light-box rounded-lg border border-white/10 p-4"
                    >
                      <dt className="print-text-dark text-sm font-semibold text-[var(--ivory)]">
                        {tool.name}
                      </dt>
                      <dd className="print-text-muted mt-1 text-xs font-medium text-[var(--copper-bright)]">
                        {tool.level}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </div>

          {/* BLOCO TRAJETÓRIA COM TIMELINE LIGADA AO SCROLL */}
          <section
            id="trajetoria"
            aria-labelledby="trajetoria-heading"
            className={`print-section pt-2 lg:pt-24 ${
              mobileTab === 'trajetoria' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex flex-col gap-4 border-b border-[var(--hairline)] pb-5 md:flex-row md:items-end md:justify-between print-rule">
              <div>
                <h2
                  id="trajetoria-heading"
                  className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
                >
                  Trajetória Profissional
                </h2>
                <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                  Histórico em concessionárias, seguradoras, frotas pesadas e planejamento operacional.
                </p>
              </div>

              <div className="no-print flex items-center justify-between gap-2 lg:hidden">
                <span className="text-xs text-[var(--silver)]">
                  Toque em uma empresa para expandir
                </span>
                <button
                  type="button"
                  onClick={handleToggleAllExperiences}
                  className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold text-[var(--copper-bright)] underline underline-offset-4"
                >
                  {allFilteredExpanded ? 'Recolher todas' : 'Expandir todas'}
                </button>
              </div>
            </div>

            {/* Filtros com pílula de mola */}
            <div
              role="group"
              aria-label="Filtrar experiências por área"
              className="no-print mt-5 flex flex-wrap gap-2"
            >
              {(
                [
                  { id: 'all', label: 'Todas (9)' },
                  { id: 'gestao', label: 'Pós-vendas e Gestão (5)' },
                  { id: 'pericia', label: 'Perícia e Seguros (2)' },
                  { id: 'vendas', label: 'Vendas e Planejamento (2)' },
                ] as const
              ).map((filter) => {
                const active = expFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setExpFilter(filter.id);
                      const first =
                        filter.id === 'all'
                          ? EXPERIENCES[0]
                          : EXPERIENCES.find((e) => e.category === filter.id);
                      if (first) {
                        setOpenExpIds((prev) =>
                          prev.includes(first.id) ? prev : [...prev, first.id]
                        );
                      }
                    }}
                    className={`relative min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border-[var(--copper)] text-[var(--obsidian)]'
                        : 'border-white/12 bg-white/[0.02] text-[var(--silver)] hover:border-white/25 hover:text-[var(--ivory)]'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="exp-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--copper-bright)]"
                      />
                    ) : null}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Trilha da Linha do Tempo */}
            <div ref={timelineRef} className="relative mt-8 lg:pl-10">
              {/* Linha guia estática + progresso em cobre ligado ao scroll (desktop) */}
              <div
                aria-hidden="true"
                className="no-print absolute top-3 bottom-3 left-3 hidden w-[2px] bg-white/10 lg:block"
              />
              <motion.div
                aria-hidden="true"
                className="no-print absolute top-3 bottom-3 left-3 hidden w-[2px] origin-top bg-gradient-to-b from-[var(--copper-bright)] via-[var(--copper)] to-transparent lg:block"
                style={{ scaleY: timelineScale }}
              />

              <div className="space-y-4 lg:space-y-5">
                <AnimatePresence mode="popLayout">
                  {filteredExperiences.map((exp) => {
                    const isOpen = openExpIds.includes(exp.id);
                    return (
                      <motion.article
                        key={exp.id}
                        layout
                        initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="relative print-avoid-break"
                      >
                        {/* Nó na trilha (desktop) */}
                        <span
                          aria-hidden="true"
                          className="no-print absolute top-7 -left-[34px] hidden h-3 w-3 rounded-full border-2 border-[var(--copper-bright)] bg-[var(--obsidian)] shadow-[0_0_12px_rgba(234,182,118,0.55)] lg:block"
                        />

                        <SpotlightCard className="p-5 lg:p-7">
                          <div className="lg:grid lg:grid-cols-[210px_1fr] lg:gap-8 print:grid print:grid-cols-[175px_1fr] print:gap-6">
                            <div>
                              {/* Cabeçalho Acordeão Mobile (somente <span> dentro de <button>) */}
                              <h3 className="no-print font-display text-xl font-semibold text-[var(--ivory)] lg:hidden">
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  aria-controls={`exp-body-${exp.id}`}
                                  onClick={() => toggleExperience(exp.id)}
                                  className="flex min-h-[44px] w-full items-start justify-between gap-3 text-left"
                                >
                                  <span className="block">
                                    <span className="tabular-nums block font-sans text-xs font-semibold text-[var(--copper-bright)]">
                                      {exp.period}
                                    </span>
                                    <span className="mt-0.5 block">{exp.company}</span>
                                    <span className="block font-sans text-sm font-medium text-[var(--ivory)]/90">
                                      {exp.role} ·{' '}
                                      <span className="font-normal text-[var(--silver)]">
                                        {exp.place}
                                      </span>
                                    </span>
                                  </span>
                                  <ChevronDown
                                    aria-hidden="true"
                                    className={`mt-1 h-5 w-5 shrink-0 text-[var(--copper-bright)] transition-transform duration-200 ${
                                      isOpen ? 'rotate-180' : ''
                                    }`}
                                  />
                                </button>
                              </h3>

                              {/* Metadado estático Desktop & Print */}
                              <div className="hidden lg:block print:block">
                                <p className="tabular-nums print-text-muted text-xs font-semibold text-[var(--copper-bright)]">
                                  {exp.period}
                                </p>
                                <h3 className="font-display print-text-dark mt-1 text-2xl font-semibold text-[var(--ivory)]">
                                  {exp.company}
                                </h3>
                                <p className="print-text-muted mt-0.5 text-xs text-[var(--silver)]">
                                  {exp.place}
                                </p>
                              </div>
                            </div>

                            {/* Corpo da Experiência */}
                            <div
                              id={`exp-body-${exp.id}`}
                              className={`print-always-block mt-3 border-t border-[var(--hairline)] pt-3 lg:mt-0 lg:border-none lg:pt-0 print:mt-0 print:border-none print:pt-0 ${
                                isOpen ? 'block' : 'hidden lg:block'
                              }`}
                            >
                              <p className="hidden text-sm font-semibold text-[var(--copper-bright)] lg:block print:block print-text-dark">
                                {exp.role}
                              </p>
                              <p className="print-text-dark mt-1 max-w-[66ch] text-[0.95rem] leading-relaxed text-[var(--ivory)]">
                                {exp.lead}
                              </p>
                              <ul className="mt-3 max-w-[66ch] list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--silver)] print-text-muted">
                                {exp.bullets.map((bullet) => (
                                  <li key={bullet}>{bullet}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* BLOCO FORMAÇÃO ACADÊMICA */}
          <section
            id="formacao"
            aria-labelledby="formacao-heading"
            className={`print-section pt-2 lg:pt-24 ${
              mobileTab === 'formacao' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mb-8 border-b border-[var(--hairline)] pb-5 print-rule">
              <h2
                id="formacao-heading"
                className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
              >
                Formação Acadêmica
              </h2>
              <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                2 pós-graduações, bacharelado em Administração e formação técnica.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={`${edu.course}-${edu.institution}`}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="print-text-muted text-xs font-semibold text-[var(--copper-bright)]">
                          {edu.type}
                        </span>
                        <GraduationCap
                          className="no-print h-4 w-4 text-[var(--copper)]/80"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-display print-text-dark mt-2 text-xl font-semibold leading-snug text-[var(--ivory)]">
                        {edu.course}
                      </h3>
                      <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                        {edu.institution}
                      </p>
                    </div>
                    <p className="tabular-nums print-text-muted mt-4 border-t border-[var(--hairline)] pt-3 text-xs font-medium text-[var(--silver)] print-rule">
                      {edu.period}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </section>

          {/* BLOCO CAPACITAÇÃO TÉCNICA */}
          <section
            id="capacitacao"
            aria-labelledby="capacitacao-heading"
            className={`print-section pt-2 lg:pt-24 ${
              mobileTab === 'cursos' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mb-6 border-b border-[var(--hairline)] pb-5 print-rule">
              <h2
                id="capacitacao-heading"
                className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
              >
                Capacitação Técnica
              </h2>
              <p className="print-text-muted mt-1.5 text-sm text-[var(--silver)]">
                14 cursos oficiais de montadoras, perícia e liderança.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filtrar capacitações por categoria"
              className="no-print mb-6 flex flex-wrap gap-2"
            >
              {(
                [
                  { id: 'all', label: 'Todos (14)' },
                  { id: 'montadoras', label: 'Montadoras (7)' },
                  { id: 'pericia', label: 'Perícia e Inspeção (3)' },
                  { id: 'gestao', label: 'Gestão e Técnica (4)' },
                ] as const
              ).map((filter) => {
                const active = courseFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCourseFilter(filter.id)}
                    className={`relative min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border-[var(--copper)] text-[var(--obsidian)]'
                        : 'border-white/12 bg-white/[0.02] text-[var(--silver)] hover:border-white/25 hover:text-[var(--ivory)]'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="course-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--copper-bright)]"
                      />
                    ) : null}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>

            <ul className="grid gap-3 md:grid-cols-2 print:grid-cols-2">
              {filteredCourses.map((course) => (
                <li
                  key={course.name}
                  className="steel-surface print-avoid-break print-light-box flex items-baseline justify-between gap-4 rounded-md border border-white/10 px-4 py-3.5 transition-colors hover:border-[var(--copper)]/40"
                >
                  <span className="print-text-dark inline-flex items-center gap-2 text-sm font-medium text-[var(--ivory)]">
                    <Award
                      className="no-print h-4 w-4 shrink-0 text-[var(--copper)]"
                      aria-hidden="true"
                    />
                    {course.name}
                  </span>
                  <span className="print-text-muted shrink-0 text-right text-xs text-[var(--silver)]">
                    {course.institution}
                  </span>
                </li>
              ))}
            </ul>

            <p className="print-text-muted mt-5 text-sm italic text-[var(--silver)]">
              {PROFILE.coursesFootnote}
            </p>
          </section>

          {/* BLOCO FINAL DE CONTATO */}
          <section
            id="contato"
            aria-labelledby="contato-heading"
            className={`steel-surface print-light-box mt-16 rounded-xl border border-[var(--copper)]/30 p-6 sm:p-9 lg:mt-24 ${
              mobileTab === 'resumo' ? 'block' : 'hidden lg:block'
            } print:mt-6 print:block`}
          >
            <div className="flex flex-col gap-2 border-b border-[var(--hairline)] pb-5 md:flex-row md:items-end md:justify-between print-rule">
              <div>
                <h2
                  id="contato-heading"
                  className="font-display print-text-dark text-3xl font-semibold text-[var(--ivory)] lg:text-4xl"
                >
                  Entre em Contato
                </h2>
                <p className="print-text-muted mt-1.5 max-w-[58ch] text-sm text-[var(--silver)]">
                  Disponível para oportunidades de gestão de pós-vendas, consultoria comercial, frotas, perícia automotiva e planejamento operacional.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-4 text-xs font-semibold text-[var(--ivory)] transition-colors hover:border-[var(--copper)]/60 hover:bg-white/10"
              >
                <Printer className="h-4 w-4 text-[var(--copper-bright)]" aria-hidden="true" />
                <span>Baixar / Imprimir PDF</span>
              </button>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-3 print:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-[#0B0E13]/80 p-5 print-light-box">
                <p className="print-text-muted text-xs text-[var(--silver)]">
                  WhatsApp
                </p>
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums print-text-dark mt-1 inline-flex min-h-[44px] items-center text-lg font-semibold text-[var(--ivory)] underline-offset-4 hover:text-[var(--copper-bright)] hover:underline"
                >
                  {PROFILE.whatsappDisplay}
                </a>
                <div className="no-print mt-2 flex flex-wrap gap-2">
                  <a
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--copper)] px-3.5 text-xs font-bold text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-bright)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Abrir WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        PROFILE.whatsappDisplay,
                        'contact-phone',
                        'Número de WhatsApp copiado.'
                      )
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-medium text-[var(--copper-bright)] transition-colors hover:bg-white/5"
                  >
                    {copiedKey === 'contact-phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#0B0E13]/80 p-5 print-light-box">
                <p className="print-text-muted text-xs text-[var(--silver)]">
                  E-mail
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="print-text-dark mt-1 inline-flex min-h-[44px] items-center break-all text-base font-semibold text-[var(--ivory)] underline-offset-4 hover:text-[var(--copper-bright)] hover:underline"
                >
                  {PROFILE.email}
                </a>
                <div className="no-print mt-2 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--copper)] px-3.5 text-xs font-bold text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-bright)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Enviar e-mail
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        PROFILE.email,
                        'contact-email',
                        'E-mail copiado.'
                      )
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-medium text-[var(--copper-bright)] transition-colors hover:bg-white/5"
                  >
                    {copiedKey === 'contact-email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#0B0E13]/80 p-5 print-light-box">
                <p className="print-text-muted text-xs text-[var(--silver)]">
                  Base e Atuação
                </p>
                <p className="print-text-dark mt-3 text-lg font-semibold text-[var(--ivory)]">
                  {PROFILE.city}
                </p>
                <p className="print-text-muted mt-1 text-xs leading-relaxed text-[var(--silver)]">
                  Atendimento presencial e consultivo no {PROFILE.region}.
                </p>
              </div>
            </div>
          </section>
        </div>
        </main>

        <footer className="no-print mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] px-5 py-8 text-xs text-[var(--silver)] sm:px-8 lg:px-10">
          <p>© 2026 {PROFILE.name}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a
              href="#inicio"
              className="inline-flex min-h-[44px] items-center hover:text-[var(--copper-bright)]"
            >
              Voltar ao topo
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center font-medium text-[var(--copper-bright)] underline underline-offset-4 hover:text-[var(--ivory)]"
            >
              Imprimir / Salvar em PDF
            </button>
          </div>
        </footer>

        {/* DOCK FLUTUANTE INFERIOR PARA O POLEGAR — MOBILE APENAS */}
        <div className="no-print fixed right-3 bottom-3 left-3 z-40 lg:hidden">
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-2xl border border-white/15 bg-[#11151B]/92 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95)] backdrop-blur-xl">
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--copper)] px-3 text-sm font-bold text-[var(--obsidian)] transition-colors hover:bg-[var(--copper-bright)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Conversar no WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  `${PROFILE.whatsappDisplay} · ${PROFILE.email}`,
                  'mobile-bar-copy',
                  'Telefone e e-mail de contato copiados.'
                )
              }
              aria-label="Copiar telefone e e-mail"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-[var(--ivory)] transition-colors hover:bg-white/10"
            >
              {copiedKey === 'mobile-bar-copy' ? (
                <>
                  <Check className="h-4 w-4 text-[var(--copper-bright)]" aria-hidden="true" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Salvar currículo em PDF"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-[var(--ivory)] transition-colors hover:bg-white/10"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>PDF</span>
            </button>
          </div>
        </div>

        {/* Toast visual animado ao copiar */}
        <AnimatePresence>
          {toastText ? (
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
              className="no-print fixed right-4 bottom-24 z-50 rounded-lg border border-[var(--copper)]/50 bg-[var(--steel)] px-4 py-2.5 text-xs font-medium text-[var(--ivory)] shadow-xl lg:right-8 lg:bottom-8"
            >
              {toastText}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Região viva acessível para leitores de tela */}
        <div className="sr-only" aria-live="polite">
          {liveMessage}
        </div>
      </div>
    </MotionConfig>
  );
}
