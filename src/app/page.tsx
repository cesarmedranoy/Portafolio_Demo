import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo } from '../lib/data';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const stats = [
    { label: 'Proyectos', value: projects.length + '+' },
    { label: 'Tecnologías', value: '12+' },
    { label: 'Café', value: '∞' },
  ];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        {/* Gradient orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-300/40 blur-3xl animate-float" />
          <div
            className="absolute -bottom-32 -right-20 h-[32rem] w-[32rem] rounded-full bg-violet-300/40 blur-3xl animate-float"
            style={{ animationDelay: '1.5s' }}
          />
          <div
            className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-200/40 blur-3xl animate-float"
            style={{ animationDelay: '3s' }}
          />
        </div>

        {/* Subtle grid */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-radial" />

        <div className="container mx-auto px-4 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-3 py-1 text-xs font-medium text-indigo-700 shadow-sm backdrop-blur animate-fade-up"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Disponible para nuevos proyectos
            </div>

            <div
              className="relative mx-auto mb-8 h-32 w-32 animate-fade-up"
              style={{ animationDelay: '120ms' }}
            >
              <div
                aria-hidden
                className="absolute inset-0 -m-1 rounded-full bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 blur-md opacity-70 animate-pulse-soft"
              />
              <div className="relative h-full w-full overflow-hidden rounded-full ring-4 ring-white shadow-xl">
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="128px"
                />
              </div>
            </div>

            <h1
              className="text-balance text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl md:text-7xl animate-fade-up"
              style={{ animationDelay: '220ms' }}
            >
              Hola, soy{' '}
              <span className="relative inline-block bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                {personalInfo.name.split(' ')[0]}
              </span>
            </h1>

            <p
              className="mt-4 text-xl text-slate-600 sm:text-2xl animate-fade-up"
              style={{ animationDelay: '320ms' }}
            >
              {personalInfo.title}
            </p>

            <p
              className="mx-auto mt-6 max-w-xl text-base text-slate-600 sm:text-lg animate-fade-up"
              style={{ animationDelay: '420ms' }}
            >
              {personalInfo.description}
            </p>

            <div
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up"
              style={{ animationDelay: '520ms' }}
            >
              <Link
                href="/projects"
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shine" />
                <span className="relative">Ver proyectos</span>
                <svg className="relative h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-7 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:text-indigo-700 sm:w-auto"
              >
                Hablemos
              </Link>
            </div>

            {/* Stats */}
            <div
              className="mt-16 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8 animate-fade-up sm:gap-8"
              style={{ animationDelay: '640ms' }}
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-slate-900 sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wide text-slate-500 sm:text-sm">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="container mx-auto px-4 py-20">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-indigo-600">
            Selección
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Proyectos destacados
          </h2>
          <p className="mt-4 text-slate-600">
            Una muestra de lo que he construido. Cada uno cuenta una historia diferente.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 120}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={300} className="mt-12 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
          >
            Ver todos los proyectos
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </Reveal>
      </section>

      {/* ===== CTA ===== */}
      <section className="container mx-auto px-4 pb-24">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-10 text-center text-white shadow-2xl shadow-indigo-500/30 sm:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_30%_20%,white,transparent_40%),radial-gradient(circle_at_70%_80%,white,transparent_40%)]"
          />
          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Tienes una idea? Convirtámosla en realidad.
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-indigo-100">
            Escríbeme y agendamos una llamada. Sin compromiso.
          </p>
          <Link
            href="/contact"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Iniciar conversación
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
