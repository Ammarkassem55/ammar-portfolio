import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/project";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <span className="mb-4 block text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            My Work
          </span>

          <h2 className="mb-5 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-base leading-8 text-slate-400">
            A selection of projects I&apos;ve built to practice, improve my
            skills, and solve real-world problems.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900/70 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
            >
              <div className="relative aspect-video overflow-hidden bg-navy-800">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-navy-950/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30" />

                {project.featured && (
                  <span className="absolute left-5 top-5 rounded-full border border-cyan-400/20 bg-navy-950/90 px-3 py-1 text-xs font-medium text-cyan-400">
                    Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-cyan-400">
                  {project.title}
                </h3>

                <p className="mb-6 flex-1 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 border-t border-white/10 pt-5">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
                  >
                    GitHub ↗
                  </Link>

                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                    >
                      Live Demo ↗
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
