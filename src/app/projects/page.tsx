import { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Explora mi colección de proyectos de desarrollo web y aplicaciones',
  openGraph: {
    title: 'Proyectos - Portafolio',
    description: 'Explora mi colección de proyectos de desarrollo web',
    images: ['/og-image.jpg'],
  },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16 sm:py-20">
      <header className="mb-12 max-w-2xl animate-fade-up">
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-indigo-600">
          Portafolio
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Mis proyectos
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Una colección de proyectos en los que he trabajado. Cada uno tiene su contexto,
          decisiones técnicas y aprendizajes.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 100}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
