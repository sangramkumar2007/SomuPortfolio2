
import { motion } from "motion/react";
import {
  Award,
  ExternalLink,
  ShieldCheck,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";

function Certificates() {
  const certificates = [
    {
      number: "01",
      title: "Software Engineering Program",
      issuer: "Hewlett Packard Enterprise — Forage",
      description:
        "Practical experience with software engineering tasks, API development and testing.",
      category: "Software Development",
      accent: "rgba(0, 217, 255, 0.17)",
    },
    {
      number: "02",
      title: "Software Development Internship",
      issuer: "Sruti Intellect",
      description:
        "Internship experience focused on software development and practical application building.",
      category: "Internship",
      accent: "rgba(52, 120, 255, 0.17)",
    },
    {
      number: "03",
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      description:
        "Learning cybersecurity fundamentals, digital threats and security awareness.",
      category: "Cybersecurity",
      accent: "rgba(168, 85, 247, 0.16)",
    },
  ];

  return (
    <section
      id="certificates"
      className="relative isolate overflow-hidden px-5 py-24 sm:px-8 md:py-32"
    >
      {/* Ambient lighting */}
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
              ACHIEVEMENTS & LEARNING
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Credentials{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              & Growth.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Learning experiences, practical exposure and milestones
            that contribute to my development as a technology professional.
          </p>
        </motion.div>

        {/* Credential overview */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-y border-white/[0.08] py-4">
          <div className="flex items-center gap-3">
            <BadgeCheck size={18} className="text-cyan-400" />
            <span className="font-mono text-xs tracking-wider text-slate-300">
              PROFESSIONAL DEVELOPMENT
            </span>
          </div>

          <span className="font-mono text-xs text-slate-500">
            03 / LEARNING MILESTONES
          </span>
        </div>

        {/* Certificate cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              style={{ "--certificate-glow": certificate.accent }}
              className="group relative min-w-0"
            >
              {/* Luminous border */}
              <div className="absolute -inset-px rounded-[22px] bg-gradient-to-br from-cyan-400/30 via-blue-500/10 to-violet-500/20 opacity-50 blur-[1px] transition duration-500 group-hover:opacity-100 group-hover:blur-[3px]" />

              {/* Card */}
              <div className="relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[21px] border border-white/[0.09] bg-[#0b1526]/95 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-cyan-300/35 sm:p-6">

                {/* Ambient glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-[65px] transition-opacity duration-500 group-hover:opacity-90"
                  style={{ background: certificate.accent }}
                />

                <div className="relative flex h-full flex-col">

                  {/* Card header */}
                  <div className="mb-8 flex items-start justify-between">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-xl bg-cyan-400/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative rounded-xl border border-cyan-300/20 bg-cyan-400/[0.08] p-4 transition duration-300 group-hover:border-cyan-300/50">
                        <Award
                          size={28}
                          strokeWidth={1.6}
                          className="text-cyan-300"
                        />
                      </div>
                    </div>

                    <span className="font-mono text-sm text-slate-600">
                      {certificate.number}
                    </span>
                  </div>

                  {/* Certificate information */}
                  <div>
                    <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-cyan-400">
                      {certificate.category.toUpperCase()}
                    </p>

                    <h3 className="mb-4 text-xl font-bold leading-snug text-white transition-colors group-hover:text-cyan-100">
                      {certificate.title}
                    </h3>

                    <p className="mb-5 text-sm font-medium leading-6 text-cyan-200/80">
                      {certificate.issuer}
                    </p>

                    <p className="text-sm leading-7 text-slate-400">
                      {certificate.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.08] pt-6 mt-8">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_9px_#00d9ff]" />

                      <span className="text-xs text-slate-500">
                        Learning milestone
                      </span>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-slate-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
                    />
                  </div>

                </div>
              </div>
            </motion.article>
          ))}

        </div>

        {/* Closing detail */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

          <span className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
            KNOWLEDGE IN PROGRESS
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </div>

      </div>
    </section>
  );
}

export default Certificates;
