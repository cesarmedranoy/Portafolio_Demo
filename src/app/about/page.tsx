import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { personalInfo } from '@/lib/data';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

const skills = [
  { name: 'TypeScript', level: 'Avanzado' },
  { name: 'React & Next.js', level: 'Avanzado' },
  { name: 'Node.js / Express', level: 'Intermedio' },
  { name: 'PostgreSQL / Mongo', level: 'Intermedio' },
  { name: 'Tailwind CSS', level: 'Avanzado' },
  { name: 'Git & GitHub', level: 'Avanzado' },
  { name: 'Docker', level: 'Básico' },
  { name: 'AWS', level: 'Básico' },
];

const timeline = [
  {
    year: '2024 — Hoy',
    title: 'Desarrollo Web Full Stack',
    body: 'Estudiando Desarrollo de Software en Tecsup y construyendo aplicaciones con Next.js y TypeScript.',
  },
  {
    year: '2023',
    title: 'Primeros proyectos',
    body: 'Aprendí los fundamentos de HTML, CSS y JavaScript y subí mis primeros proyectos a GitHub.',
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <header className="mb-14 max-w-2xl animate-fade-up">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-indigo-600">
            Sobre mí
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Construyo software que se{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              siente bien
            </span>
          </h1>
        </header>

        <div className="grid gap-10 md:grid-cols-3">
          <Reveal className="md:col-span-1">
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-indigo-300 via-violet-300 to-fuchsia-300 blur-2xl opacity-50"
              />
              <div className="relative aspect-square overflow-hidden rounded-3xl ring-4 ring-white shadow-xl">
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900">
              ¡Hola! Soy {personalInfo.name}
            </h2>
            <div className="mt-4 space-y-4 text-slate-700">
              <p>
                Soy desarrollador apasionado por crear experiencias web excepcionales.
                Me especializo en construir aplicaciones modernas, accesibles y
                escalables con TypeScript en el stack.
              </p>
              <p>
                Mi enfoque está en escribir código limpio, mantenible y eficiente,
                buscando las mejores prácticas y las herramientas adecuadas para cada
                problema —no las de moda.
              </p>
              <p>
                Cuando no estoy programando, me gusta explorar nuevas tecnologías,
                colaborar en proyectos abiertos y aprender de la comunidad.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Contáctame
              </Link>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:text-indigo-700"
              >
                Ver GitHub
              </a>
            </div>
          </Reveal>
        </div>

        {/* Skills */}
        <section className="mt-20">
          <Reveal className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Habilidades técnicas
            </h2>
            <p className="mt-2 text-slate-600">
              Las herramientas con las que trabajo todos los días.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {skills.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10">
                  <div
                    aria-hidden
                    className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-gradient-to-br from-indigo-400/0 to-violet-400/0 transition-all group-hover:from-indigo-400/30 group-hover:to-violet-400/30 group-hover:blur-xl"
                  />
                  <p className="relative font-semibold text-slate-900">{s.name}</p>
                  <p className="relative mt-1 text-xs text-slate-500">{s.level}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mt-20">
          <Reveal className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Trayectoria
            </h2>
          </Reveal>
          <ol className="relative border-l border-slate-200 pl-8">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 100} className="mb-10 last:mb-0">
                <span className="absolute -left-2 grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 ring-4 ring-white" />
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  {t.year}
                </p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{t.title}</h3>
                <p className="mt-1 text-slate-600">{t.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
