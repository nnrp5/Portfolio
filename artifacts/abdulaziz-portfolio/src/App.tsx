import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronUp,
  Code2,
  Download,
  GraduationCap,
  Handshake,
  Layers3,
  Mail,
  Menu,
  Moon,
  BriefcaseBusiness,
  FolderKanban,
  HeartHandshake,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { portfolio } from './data/portfolio';

const navigation = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Opportunities', 'opportunities'],
  ['Contact', 'contact'],
] as const;

const opportunities = [
  { label: 'Internships', icon: BriefcaseBusiness },
  { label: 'Part-Time Opportunities', icon: FolderKanban },
  { label: 'Volunteering', icon: HeartHandshake },
  { label: 'Collaborative Projects', icon: Users },
  { label: 'Entry-Level IT Opportunities', icon: Handshake },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showTop, setShowTop] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    const onScroll = () => setShowTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get('name') || '').trim();
    const email = String(values.get('email') || '').trim();
    const message = String(values.get('message') || '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  return (
    <div className="min-h-screen min-h-[100dvh] overflow-x-hidden">
      <header className="safe-header fixed inset-x-0 top-0 z-40 border-b border-[var(--line)] bg-[var(--paper)]/90 backdrop-blur-xl">
        <div className="shell flex h-[76px] items-center justify-between">
          <a href="#top" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Abdulaziz Ali Hamada, home">
            <span className="flex size-10 items-center justify-center rounded-xl border border-[var(--copper)]/55 font-mono text-xs text-[var(--copper)] transition-colors group-hover:bg-[var(--copper)] group-hover:text-[var(--paper)]">
              {portfolio.identity.initials}
            </span>
            <span className="block max-w-[112px] truncate text-[8px] font-semibold tracking-[.08em] text-[var(--ink)] sm:max-w-none sm:text-[10px] sm:tracking-[.16em]">ABDULAZIZ ALI HAMADA</span>
          </a>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map(([label, id]) => (
              <a className="nav-link text-xs" href={`#${id}`} key={id}>{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              className="flex size-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--quiet)] transition-colors hover:border-[var(--copper)] hover:text-[var(--copper)]"
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              className="flex size-11 items-center justify-center rounded-full border border-[var(--line)] text-[var(--quiet)] transition-colors hover:border-[var(--copper)] hover:text-[var(--copper)] lg:hidden"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="menu-panel shell absolute inset-x-0 top-[calc(68px+env(safe-area-inset-top,0px))] rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3 shadow-2xl lg:hidden" aria-label="Mobile navigation">
            {navigation.map(([label, id], index) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={closeMenu}
                className={`flex items-center justify-between border-b border-[var(--line)] px-4 py-4 text-sm text-[var(--ink)] transition-colors hover:text-[var(--copper)] ${index === navigation.length - 1 ? 'border-b-0' : ''}`}
              >
                {label}<ArrowUpRight size={15} className="text-[var(--quiet)]" />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative flex min-h-[760px] items-center overflow-hidden pt-[calc(76px+env(safe-area-inset-top,0px))] md:min-h-[850px]">
          <div className="absolute -right-40 top-24 size-[540px] rounded-full border border-[var(--line)]/70 md:right-[-90px] md:top-20 md:size-[720px]" />
          <div className="orbit absolute -right-20 top-44 size-[400px] rounded-full border border-dashed border-[var(--copper)]/25 md:right-[-10px] md:top-40 md:size-[570px]">
            <span className="absolute left-[12%] top-[18%] size-2 rounded-full bg-[var(--copper)] shadow-[0_0_0_8px_hsl(var(--primary)/.1)]" />
          </div>
          <div className="absolute right-[12%] top-[35%] hidden h-48 w-px bg-gradient-to-b from-transparent via-[var(--copper)]/45 to-transparent md:block" />
          <div className="shell relative z-10 py-20">
            <div className="max-w-[870px]">
              <p className="eyebrow reveal mb-7 flex items-center gap-3"><span className="h-px w-8 bg-[var(--copper)]" />{portfolio.identity.field} · {portfolio.identity.location}</p>
              <h1 className="font-display reveal delay-1 max-w-[860px] text-[clamp(3.35rem,9vw,7.8rem)] font-semibold leading-[.95] tracking-[-.075em]">
                Abdulaziz Ali<br />
                <span className="text-[var(--copper)]">Hamada.</span>
              </h1>
              <div className="mt-8 grid max-w-[750px] gap-7 md:grid-cols-[1.05fr_.95fr] md:items-end">
                <div className="reveal delay-2">
                  <h2 className="font-display text-2xl leading-tight tracking-[-.04em] md:text-[1.7rem]">{portfolio.identity.headline}</h2>
                  <p className="mt-4 max-w-[440px] text-sm leading-7 text-[var(--quiet)] md:text-[15px]">{portfolio.identity.introduction}</p>
                </div>
                <div className="reveal delay-3 grid w-full max-w-[360px] grid-cols-2 gap-3 md:justify-self-end">
                  <a className="button-primary w-full justify-center rounded-full px-3 py-3.5 text-[10px] font-semibold sm:px-4 sm:text-xs xl:px-5" href="#projects">Explore my work <ArrowDown size={15} /></a>
                  <a className="button-quiet w-full justify-center rounded-full px-3 py-3.5 text-[10px] font-semibold sm:px-4 sm:text-xs xl:px-5" href="#contact">Get in touch <ArrowRight size={15} /></a>
                  <a className="button-quiet col-span-2 w-fit rounded-full px-4 py-3.5 text-xs font-semibold" href="/Abdulaziz-Ali-Hamada-CV.pdf" download="Abdulaziz-Ali-Hamada-CV.pdf">Download My CV <Download size={15} /></a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-pad border-t border-[var(--line)]">
          <div className="shell grid gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-20">
            <div className="reveal">
              <p className="eyebrow mb-5">01 / A little about me</p>
              <h2 className="section-title">Curiosity,<br /><span className="text-[var(--copper)]">put to work.</span></h2>
            </div>
            <div className="reveal delay-1 pt-2">
              <p className="max-w-[650px] text-lg leading-8 text-[var(--ink)] md:text-[21px]">
                I’m studying Information Technology at <span className="text-[var(--copper)]">{portfolio.about.university}</span> in {portfolio.about.location}. I’m drawn to the craft of turning a problem into a practical, well-considered solution.
              </p>
              <div className="mt-9 flex flex-wrap gap-2">
                {portfolio.about.interests.map((interest) => (
                  <span key={interest} className="rounded-full border border-[var(--line)] px-3.5 py-2 text-xs text-[var(--quiet)]">{interest}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad border-y border-[var(--line)] bg-[hsl(var(--secondary)/.34)]">
          <div className="shell">
            <div className="reveal mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="eyebrow mb-5">02 / Tools & interests</p><h2 className="section-title">The things I’m<br className="hidden md:block" /> working with.</h2></div>
              <p className="max-w-[320px] text-sm leading-6 text-[var(--quiet)]">A growing foundation—shared honestly, with room to keep learning.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {portfolio.skills.map((skill, index) => (
                <div key={skill} className={`reveal flex min-h-[118px] items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--paper)]/50 px-6 py-5 transition-colors hover:border-[var(--copper)]/60 ${index % 2 ? 'delay-1' : ''}`}>
                  <div className="flex items-center gap-5">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--copper)]/10 text-[var(--copper)]"><Code2 size={19} strokeWidth={1.6} /></span>
                    <span className="font-display text-lg tracking-[-.02em]">{skill}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--quiet)]">0{index + 1}</span>
                </div>
              ))}
            </div>
            <div className="reveal delay-1 mt-10 flex flex-col gap-5 rounded-2xl border border-[var(--copper)]/30 bg-[var(--copper)]/[.07] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-full border border-[var(--copper)]/40 text-[var(--copper)]"><Layers3 size={18} /></span>
                <div><p className="eyebrow text-[10px]">Currently learning</p><p className="mt-1 font-display text-lg">JavaScript</p></div>
              </div>
              <p className="max-w-[330px] text-xs leading-5 text-[var(--quiet)]">One step at a time. This is the language I’m focused on learning right now.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="shell">
            <div className="reveal mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="eyebrow mb-5">03 / Selected work</p><h2 className="section-title">A place to<br />make things real.</h2></div>
              <p className="max-w-[340px] text-sm leading-6 text-[var(--quiet)]">Portfolio projects in progress. Details here stay true to what’s known—and easy to update as they grow.</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {portfolio.projects.map((project, index) => (
                <article className={`project-card reveal overflow-hidden rounded-[22px] ${index ? 'delay-1' : ''}`} key={project.name}>
                  <div className="project-art relative flex h-[210px] items-center justify-center overflow-hidden border-b border-[var(--line)] md:h-[250px]">
                    <div className="absolute inset-0 opacity-35" style={{ backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)', backgroundSize: '42px 42px', maskImage: 'radial-gradient(ellipse at center, black 5%, transparent 75%)' }} />
                    <div className="relative flex flex-col items-center">
                      <span className="font-display text-4xl font-semibold tracking-[-.06em] text-[var(--copper)]/85">{project.name}</span>
                    </div>
                    <span className="absolute right-5 top-5 font-mono text-[10px] text-[var(--quiet)]">0{index + 1}</span>
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="eyebrow text-[9px] leading-5">{project.category}</p>
                    <h3 className="font-display mt-3 text-2xl font-semibold tracking-[-.04em]">{project.name}</h3>
                    <p className="mt-3 min-h-[44px] max-w-[470px] text-sm leading-6 text-[var(--quiet)]">
                      {project.description || 'Description can be added here when project details are ready.'}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {project.stack.map((item) => <span className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[10px] text-[var(--quiet)]" key={item}>{item}</span>)}
                    </div>
                    <a className="mt-7 inline-flex items-center gap-2 border-b border-[var(--copper)]/55 pb-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:text-[var(--copper)]" href={project.url} target="_blank" rel="noreferrer">
                      Visit project <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section-pad border-y border-[var(--line)] bg-[hsl(var(--secondary)/.34)]">
          <div className="shell">
            <p className="eyebrow reveal mb-8">04 / Education</p>
            <div className="reveal delay-1 max-w-[800px]">
              <div className="flex gap-5 rounded-2xl border border-[var(--line)] bg-[var(--paper)]/55 p-6 md:p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--copper)]/10 text-[var(--copper)]"><GraduationCap size={22} strokeWidth={1.5} /></span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h3 className="font-display text-xl leading-tight tracking-[-.03em]">{portfolio.education.degree}</h3><p className="mt-2 text-sm text-[var(--copper)]">{portfolio.education.institution}</p></div>
                    <span className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] text-[var(--quiet)]">EXPECTED {portfolio.education.expected}</span>
                  </div>
                  <div className="mt-7 flex items-center gap-2 border-t border-[var(--line)] pt-5 text-xs text-[var(--quiet)]"><span className="size-1.5 rounded-full bg-[var(--copper)]" />{portfolio.education.location}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="certifications" className="section-pad border-b border-[var(--line)]">
          <div className="shell">
            <p className="eyebrow reveal mb-8">05 / Certifications</p>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)]/55">
              {portfolio.certifications.map((certification) => (
                <article className="reveal grid gap-7 p-4 sm:p-6 lg:grid-cols-[minmax(220px,.72fr)_1.28fr] lg:items-center" key={certification.title}>
                  <a
                    className="block overflow-hidden rounded-xl border border-[var(--line)] bg-white"
                    href={certification.file}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${certification.title} certificate PDF`}
                  >
                    <img
                      className="block h-auto w-full object-contain"
                      src={certification.image}
                      alt={`${certification.title} certificate, presented by ${certification.provider}`}
                    />
                  </a>
                  <div className="py-2 sm:py-4">
                    <p className="eyebrow text-[10px]">{certification.provider} · {certification.program}</p>
                    <div className="mt-5 flex size-11 items-center justify-center rounded-xl bg-[var(--copper)]/10 text-[var(--copper)]">
                      <Award size={20} strokeWidth={1.6} />
                    </div>
                    <h2 className="font-display mt-5 text-2xl font-semibold tracking-[-.04em] md:text-3xl">{certification.title}</h2>
                    <p className="mt-4 max-w-[520px] text-sm leading-7 text-[var(--quiet)]">{certification.description}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <span className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono text-[10px] text-[var(--quiet)]">{certification.issued}</span>
                      <a className="inline-flex items-center gap-2 border-b border-[var(--copper)]/55 pb-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:text-[var(--copper)]" href={certification.file} target="_blank" rel="noreferrer">
                        Open certificate PDF <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="opportunities" className="section-pad border-b border-[var(--line)]">
          <div className="shell grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div className="reveal">
              <p className="eyebrow mb-5">06 / What’s next</p>
              <h2 className="section-title">Open to<br /><span className="text-[var(--copper)]">Opportunities</span></h2>
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[var(--copper)]/35 bg-[var(--copper)]/[.07] px-4 py-2.5 text-xs font-medium text-[var(--ink)]">
                <span className="relative flex size-2" aria-hidden="true"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--copper)] opacity-35" /><span className="relative inline-flex size-2 rounded-full bg-[var(--copper)]" /></span>
                <span>Open to Opportunities</span>
              </div>
            </div>
            <div className="reveal delay-1 pt-2">
              <p className="max-w-[650px] text-lg leading-8 text-[var(--ink)] md:text-[21px]">
                I’m always interested in exploring opportunities to grow, gain practical experience and contribute to meaningful technology projects.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {opportunities.map(({ label, icon: Icon }, index) => (
                  <div key={label} className={`opportunity-item flex min-h-[72px] items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--card)]/55 px-4 py-4 transition-colors hover:border-[var(--copper)]/55 ${index === opportunities.length - 1 ? 'sm:col-span-2' : ''}`}>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--copper)]/10 text-[var(--copper)]"><Icon size={17} strokeWidth={1.7} /></span>
                    <span className="text-sm text-[var(--ink)]">{label}</span>
                  </div>
                ))}
              </div>
              <a className="button-primary mt-8 rounded-full px-5 py-3.5 text-xs font-semibold" href="#contact">Let’s Connect <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad border-t border-[var(--line)] bg-[hsl(var(--secondary)/.34)]">
          <div className="shell">
            <div className="reveal mb-12">
              <p className="eyebrow mb-5">07 / Contact</p>
              <h2 className="section-title max-w-[740px]">Have something<br />in mind? <span className="text-[var(--copper)]">Let’s talk.</span></h2>
            </div>
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
              <div className="reveal">
                <p className="max-w-[360px] text-sm leading-7 text-[var(--quiet)]">A question, an idea, or just want to connect? Send a note and it’ll open in your email app, ready for you to review.</p>
                <a href={`mailto:${portfolio.contact.email}`} className="mt-7 inline-flex min-w-0 items-center gap-3 break-all text-sm transition-colors hover:text-[var(--copper)]"><Mail size={16} className="shrink-0 text-[var(--copper)]" />{portfolio.contact.email}</a>
                <a href="/Abdulaziz-Ali-Hamada-CV.pdf" download="Abdulaziz-Ali-Hamada-CV.pdf" className="button-quiet mt-6 rounded-full px-5 py-3.5 text-xs font-semibold">Download My CV <Download size={15} /></a>
                <div className="mt-9 grid gap-4 border-t border-[var(--line)] pt-6 text-xs">
                  <a className="flex items-center justify-between text-[var(--quiet)] transition-colors hover:text-[var(--copper)]" href={portfolio.contact.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><ArrowUpRight size={14} /></a>
                  <a className="flex items-center justify-between text-[var(--quiet)] transition-colors hover:text-[var(--copper)]" href={portfolio.contact.githubUrl} target="_blank" rel="noreferrer"><span>GitHub <span className="ml-1 font-mono text-[10px]">{portfolio.contact.github}</span></span><ArrowUpRight size={14} /></a>
                  <a className="flex items-center justify-between text-[var(--quiet)] transition-colors hover:text-[var(--copper)]" href={`tel:${portfolio.contact.phone.replaceAll(' ', '')}`}><span>Phone</span><span>{portfolio.contact.phone}</span></a>
                </div>
              </div>
              <form className="reveal delay-1 space-y-5" onSubmit={submitContact}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-xs text-[var(--quiet)]" htmlFor="contact-name">Your name
                    <input className="contact-input mt-2.5 block w-full rounded-xl px-4 py-3.5 text-base sm:text-sm" id="contact-name" name="name" placeholder="Name" autoComplete="name" required maxLength={100} />
                  </label>
                  <label className="block text-xs text-[var(--quiet)]" htmlFor="contact-email">Email address
                    <input className="contact-input mt-2.5 block w-full rounded-xl px-4 py-3.5 text-base sm:text-sm" id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} />
                  </label>
                </div>
                <label className="block text-xs text-[var(--quiet)]" htmlFor="contact-message">Message
                  <textarea className="contact-input mt-2.5 block min-h-[150px] w-full resize-y rounded-xl px-4 py-3.5 text-base sm:text-sm" id="contact-message" name="message" placeholder="What would you like to talk about?" required minLength={8} maxLength={3000} />
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="button-primary rounded-full px-5 py-3.5 text-xs font-semibold" type="submit">Prepare email <ArrowUpRight size={15} /></button>
                  {sent && <span aria-live="polite" className="text-xs text-[var(--copper)]">Your email draft is ready in your mail app.</span>}
                </div>
                <p className="text-[10px] leading-5 text-[var(--quiet)]">Your message is not sent by this website. Review and send it in your email app.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] py-7">
        <div className="shell flex flex-col gap-4 text-[10px] tracking-[.1em] text-[var(--quiet)] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} ABDULAZIZ ALI HAMADA</span>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--copper)]">BACK TO THE TOP <ArrowUpRight size={13} /></a>
          <span>INFORMATION TECHNOLOGY · KUWAIT</span>
        </div>
      </footer>

      {showTop && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-30 flex size-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] text-[var(--copper)] shadow-lg transition-transform hover:-translate-y-1 md:bottom-[calc(2rem+env(safe-area-inset-bottom,0px))] md:right-[calc(2rem+env(safe-area-inset-right,0px))]">
          <ChevronUp size={19} />
        </button>
      )}
    </div>
  );
}

export default App;
