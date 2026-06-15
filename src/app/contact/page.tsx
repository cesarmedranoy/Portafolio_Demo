import type { Metadata } from 'next';
import { personalInfo } from '@/lib/data';
import ContactForm from './contact-form';

export const metadata: Metadata = {
  title: 'Contacto',
  description: `Envíame un mensaje a ${personalInfo.name}. Hablemos de tu próximo proyecto.`,
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `Contacto | ${personalInfo.name}`,
    description: 'Escríbeme por el formulario o mis redes. Respondo en menos de 24h.',
    url: `${personalInfo.siteUrl}/contact`,
    type: 'website',
  },
};

const channels = [
  {
    label: 'Correo',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: '@' + personalInfo.github.split('/').pop(),
    href: personalInfo.github,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'in/' + personalInfo.linkedin.split('/').pop(),
    href: personalInfo.linkedin,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.26ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 max-w-2xl animate-fade-up">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
            Disponible para proyectos
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Trabajemos <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">juntos</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Cuéntame qué tienes en mente. Desde una landing hasta una plataforma completa,
            todo empieza con una conversación.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-5">
          <aside
            className="lg:col-span-2 space-y-3 animate-fade-up"
            style={{ animationDelay: '120ms' }}
          >
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-500/20">
                  <span className="h-5 w-5">{c.icon}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">
                    {c.label}
                  </span>
                  <span className="block truncate text-sm font-semibold text-slate-900">
                    {c.value}
                  </span>
                </span>
                <svg
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            ))}
          </aside>

          <section
            className="lg:col-span-3 animate-fade-up"
            style={{ animationDelay: '220ms' }}
          >
            <div className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br from-indigo-200/40 via-violet-200/30 to-fuchsia-200/30 blur-2xl"
              />
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
