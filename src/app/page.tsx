import Nav from "@/components/Nav";
import Clock from "@/components/Clock";
import Photo from "@/components/Photo";
import CopyEmail from "@/components/CopyEmail";
import { SectionTag, Eyebrow, Heading, Tag } from "@/components/ui";
import {
  site,
  links,
  about,
  stack,
  education,
  awards,
  experience,
  projects,
  contact,
} from "@/content";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <div className="grid-bg min-h-screen">
      <Nav />
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        <Hero />
        <About />
        <Work />
        <Projects />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl justify-between px-4 py-10 font-mono text-xs tracking-widest text-dim uppercase sm:px-8">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a href="#top" className="hover:text-accent">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function Hero() {
  return (
    <section id="top" className="flex min-h-screen flex-col justify-center pt-24 pb-12">
      <div className="grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs tracking-widest text-accent uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {site.status}
          </p>
          <h1 className="mt-6 text-6xl leading-[0.95] font-bold tracking-tight uppercase sm:text-8xl">
            {site.title[0]}
            <br />
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {site.title[1]}
            </span>
          </h1>
          <p className="mt-4 text-lg text-dim">
            {site.name} · <span lang="th">{site.nameThai}</span>
          </p>
          <ul className="mt-8 space-y-1 font-mono text-sm text-ink/80">
            {site.tagline.map((t) => (
              <li key={t}>
                <span className="text-accent">▹</span> {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl leading-relaxed text-dim">{site.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-bg hover:brightness-110"
            >
              See my work
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4 md:items-end">
          <Photo />
          <Clock />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── ABOUT ───────────────────────── */
function About() {
  let i = 0;
  const next = () => pad(++i);

  return (
    <section id="about" className="space-y-28 py-24">
      <SectionTag>About</SectionTag>

      {/* About me */}
      <div className="grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <Eyebrow index={next()}>About me</Eyebrow>
          <Heading>{about.heading}</Heading>
          <p className="mt-6 leading-relaxed text-dim">{about.paragraph}</p>
        </div>
        <div className="grid grid-cols-3 gap-4 self-end">
          {about.stats.map((s) => (
            <div key={s.label} className="border-l border-accent/40 pl-4">
              <p className="text-3xl font-bold text-accent sm:text-4xl">{s.value}</p>
              <p className="mt-1 font-mono text-[11px] tracking-widest text-dim uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stack */}
      <div>
        <Eyebrow index={next()}>Tech stack</Eyebrow>
        <Heading>What I build with</Heading>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {stack.map((g) => (
            <div key={g.group} className="rounded-2xl border border-line bg-panel/60 p-5">
              <p className="font-mono text-xs tracking-widest text-accent uppercase">{g.group}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <Tag key={it}>{it}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <Eyebrow index={next()}>Education</Eyebrow>
        <Heading>Education</Heading>
        <div className="mt-10 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="rounded-2xl border border-line bg-panel/60 p-6">
            <p className="text-2xl font-bold">{education.school}</p>
            <p className="mt-1 text-dim">{education.university}</p>
            <p className="mt-4">{education.degree}</p>
            <p className="mt-2 font-mono text-xs tracking-widest text-dim uppercase">
              {education.period}
            </p>
            {education.gpa && (
              <p className="mt-4 text-3xl font-bold text-accent">
                {education.gpa} <span className="font-mono text-xs text-dim">GPA</span>
              </p>
            )}
            {education.note && <p className="mt-4 text-dim">{education.note}</p>}
          </div>
          <div className="rounded-2xl border border-line bg-panel/60 p-6">
            <p className="font-mono text-xs tracking-widest text-accent uppercase">Languages</p>
            <ul className="mt-4 space-y-3">
              {education.languages.map((l) => (
                <li key={l.name}>
                  <p className="font-bold">{l.name}</p>
                  <p className="text-sm text-dim">{l.level}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Awards (hidden while empty) */}
      {awards.length > 0 && (
        <div>
          <Eyebrow index={next()}>Awards</Eyebrow>
          <Heading>Awards &amp; Leadership</Heading>
          <ol className="mt-10 space-y-6 border-l border-line pl-6">
            {awards.map((a) => (
              <li key={a.title} className="relative">
                <span className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="font-mono text-xs tracking-widest text-accent uppercase">{a.date}</p>
                <p className="mt-1 text-lg font-bold">{a.title}</p>
                <p className="text-dim">{a.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

/* ───────────────────────── WORK ───────────────────────── */
function Work() {
  const total = pad(experience.length);
  return (
    <section id="work" className="py-24">
      <SectionTag>Work</SectionTag>
      <Heading>Experience</Heading>
      <div className="mt-12 space-y-8">
        {experience.map((job, idx) => (
          <article
            key={job.org + job.role}
            className="grid gap-8 rounded-3xl border border-line bg-panel/60 p-6 sm:p-10 md:grid-cols-[1fr_1.4fr]"
          >
            <div>
              <p className="font-mono text-xs tracking-widest text-dim">
                ( {pad(idx + 1)} / {total} )
              </p>
              <p className="mt-4 inline-block rounded border border-accent/40 bg-accent/10 px-2 py-1 font-mono text-lg font-bold text-accent">
                {job.start === job.end ? job.start : `${job.start} — ${job.end}`}
              </p>
              <p className="mt-6 font-mono text-xs tracking-[0.25em] text-dim uppercase">
                {job.type}
              </p>
              <h3 className="mt-2 text-3xl leading-tight font-bold uppercase">{job.role}</h3>
              <p className="mt-3 text-lg">
                {job.url ? (
                  <a href={job.url} target="_blank" className="hover:text-accent">
                    {job.org} ↗
                  </a>
                ) : (
                  job.org
                )}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-8">
              <ul className="space-y-4">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-dim">
                    <span className="text-accent">▹</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── PROJECTS ───────────────────────── */
function Projects() {
  return (
    <section id="projects" className="py-24">
      <SectionTag>Projects</SectionTag>
      <Heading>Things I&apos;ve built</Heading>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group overflow-hidden rounded-3xl border border-line bg-panel/60 transition-colors hover:border-accent/50"
          >
            <div className="aspect-video overflow-hidden bg-bg">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="grid-bg flex h-full items-center justify-center font-mono text-xs tracking-widest text-dim uppercase">
                  Screenshot coming soon
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-dim">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              {(p.code || p.demo) && (
                <div className="mt-6 flex gap-4 font-mono text-sm">
                  {p.code && (
                    <a href={p.code} target="_blank" className="text-accent hover:underline">
                      Code ↗
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" className="text-accent hover:underline">
                      Live demo ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── CONTACT ───────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-24">
      <SectionTag>Contact</SectionTag>
      <div className="mt-6 grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-5xl leading-[0.95] font-bold tracking-tight uppercase sm:text-7xl">
            {contact.headline[0]}
            <br />
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {contact.headline[1]}
            </span>
            <br />
            {contact.headline[2]}
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-dim">{contact.text}</p>
          <div className="mt-8">
            <CopyEmail email={links.email} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${links.email}`}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-bg hover:brightness-110"
            >
              Send an email ↗
            </a>
            {[
              { label: "Résumé ↓", href: links.resume },
              { label: "LinkedIn ↗", href: links.linkedin },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-bold hover:border-accent hover:text-accent"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* terminal card */}
        <div className="overflow-hidden rounded-2xl border border-line bg-panel font-mono text-sm shadow-2xl shadow-accent/5">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-dim">guest@{site.firstName.toLowerCase()}: ~</span>
          </div>
          <div className="space-y-2 p-5">
            <p>
              <span className="text-accent">guest@{site.firstName.toLowerCase()}:~$</span> ./ping
              --{site.firstName.toLowerCase()}
            </p>
            {[
              ["status", site.status.toLowerCase()],
              ["location", `${site.location}, GMT+7`],
              ["languages", "Thai · English"],
              ["focus", "backend · cloud · game design"],
              ["preferred channel", "email"],
            ].map(([k, v]) => (
              <p key={k} className="text-dim">
                <span className="text-accent-2">→</span> {k} <span className="text-accent">{v}</span>
              </p>
            ))}
            <p className="animate-pulse text-accent">▋</p>
          </div>
        </div>
      </div>
    </section>
  );
}
