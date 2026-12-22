
import { motion } from "motion/react";
import {
  ExternalLink,
  Code2,
  ArrowUpRight,
  Layers3,
  FolderGit2,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "Student Course Catalog System",
      category: "FULL-STACK DEVELOPMENT",
      description:
        "A course management application with course listings, enrollment management and CRUD operations.",
      technologies: ["Java", "Spring Boot", "MySQL", "REST API"],
      github: "https://github.com/sangramkumar2007",
      featured: true,
      accent: "from-cyan-400/20 via-blue-500/10 to-transparent",
      icon: Layers3,
    },
    {
      number: "02",
      title: "Student Course Catalog",
      category: "FULL-STACK DEVELOPMENT",
      description:
        "A web application built with a React frontend and FastAPI backend for managing course information.",
      technologies: ["React", "FastAPI", "Python", "SQLAlchemy", "MySQL"],
      github: "https://github.com/sangramkumar2007",
      featured: false,
      accent: "from-blue-500/20 via-violet-500/10 to-transparent",
      icon: Code2,
    },
  ];

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-40 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-96 w-96 rounded-full bg-cyan-400/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 md:mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />
            <span className="font-mono text-xs tracking-[0.25em] text-cyan-300">
              SELECTED WORKS
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            A selection of applications and experiments where
            ideas turn into practical software solutions.
          </p>
        </motion.div>

        {/* Project showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className={`group relative min-w-0 ${
                  project.featured ? "lg:row-span-2" : ""
                }`}
              >
                {/* Glowing outer edge */}
                <div className="absolute -inset-px rounded-[23px] bg-gradient-to-br from-cyan-400/30 via-blue-500/10 to-violet-500/20 opacity-50 blur-[1px] transition duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

                {/* Main card */}
                <div className="relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.10] bg-[#091323]/95 p-5 shadow-[0_15px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 group-hover:border-cyan-300/35 sm:p-7">

                  {/* Project preview area */}
                  <div className={`relative mb-7 flex min-h-[190px] items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br ${project.accent} sm:min-h-[220px]`}>
                    
                    {/* Grid background */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-[0.12]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                      }}
                    />

                    <div className="pointer-events-none absolute h-36 w-36 rounded-full bg-cyan-400/10 blur-[55px] transition duration-500 group-hover:scale-150 group-hover:bg-cyan-400/20" />

                    {/* Project symbol */}
                    <div className="relative flex flex-col items-center gap-4">
                      <div className="rounded-2xl border border-cyan-300/25 bg-[#0b1b30]/80 p-6 shadow-[0_0_40px_rgba(0,217,255,0.10)] transition duration-500 group-hover:scale-105 group-hover:shadow-[0_0_50px_rgba(0,217,255,0.18)]">
                        <Icon
                          size={42}
                          strokeWidth={1.3}
                          className="text-cyan-300"
                        />
                      </div>

                      <span className="font-mono text-[10px] tracking-[0.25em] text-cyan-200/70">
                        PROJECT_{project.number}
                      </span>
                    </div>

                    <span className="absolute left-4 top-4 font-mono text-xs text-slate-500">
                      / WORK_{project.number}
                    </span>

                    <span className="absolute bottom-4 right-4 text-xs text-slate-500">
                      0{index + 1} / 02
                    </span>
                  </div>

                  {/* Project details */}
                  <div className="flex flex-1 flex-col">

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-cyan-400">
                        {project.category}
                      </span>

                      <span className="font-mono text-xs text-slate-600">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="mb-4 text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-100 sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mb-7 text-sm leading-7 text-slate-400">
                      {project.description}
                    </p>

                    {/* Technology tags */}
                    <div className="mb-8 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-xs font-medium text-slate-300 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.07] hover:text-cyan-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-cyan-300"
                      >
                        <FolderGit2 size={17} />
                        View on GitHub
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open GitHub profile for ${project.title}`}
                        className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-300"
                      >
                        <ExternalLink size={17} />
                      </a>

                    </div>
                  </div>

                </div>
              </motion.article>
            );
          })}

        </div>

        {/* Closing detail */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

          <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
            IDEAS INTO APPLICATIONS
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

      </div>
    </section>
  );
}

export default Projects;
