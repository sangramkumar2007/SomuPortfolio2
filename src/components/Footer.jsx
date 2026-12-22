
import { motion } from "motion/react";
import {
  ArrowUp,
  Code2,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    {
      label: "GitHub",
      detail: "Explore my code",
      icon: Code2,
      href: "https://github.com/sangramkumar2007",
    },
    {
      label: "LinkedIn",
      detail: "Connect professionally",
      icon: ExternalLink,
      href: "https://www.linkedin.com/in/sangram-kumar-mohapatra-346a47375/",
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#030611] px-5 pb-8 pt-16 sm:px-8 md:pt-20">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-80 w-80 rounded-full bg-cyan-400/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr] lg:gap-16">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#home"
              aria-label="Sangram - Back to home"
              className="group inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/[0.08] text-2xl font-black text-cyan-300 shadow-[0_0_25px_rgba(0,217,255,0.10)] transition duration-300 group-hover:border-cyan-300/60 group-hover:shadow-[0_0_35px_rgba(0,217,255,0.2)]">
                S.
              </span>

              <span className="text-lg font-bold tracking-[0.18em] text-white">
                SANGRAM
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Building digital experiences through creativity,
              curiosity and technology. Always learning, always
              moving forward.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-cyan-400/[0.04] px-4 py-2">
              <Sparkles size={14} className="text-cyan-400" />

              <span className="font-mono text-[10px] tracking-wider text-slate-400">
                BUILD. LEARN. INNOVATE.
              </span>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-6 font-semibold text-white">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-2 text-sm text-slate-400 transition duration-300 hover:text-cyan-300"
                >
                  <span className="h-1 w-1 rounded-full bg-slate-600 transition group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_#00d9ff]" />

                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 font-semibold text-white">
              Connect With Me
            </h3>

            <div className="space-y-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 transition duration-300 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04]"
                  >
                    <div className="rounded-lg border border-cyan-400/15 bg-cyan-400/[0.06] p-2 text-cyan-300 transition group-hover:border-cyan-400/40">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-200 transition group-hover:text-cyan-300">
                        {social.label}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        {social.detail}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">

          <div>
            <p className="text-xs text-slate-500">
              © {currentYear}{" "}
              <span className="font-medium text-slate-300">
                Sangram Kumar Mohapatra.
              </span>{" "}
              All rights reserved.
            </p>

            <p className="mt-2 font-mono text-[10px] tracking-wider text-slate-600">
              DESIGNED & DEVELOPED WITH CURIOSITY.
            </p>
          </div>

          <a
            href="#home"
            className="group flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.05] px-5 py-3 text-xs font-semibold text-cyan-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/[0.10] hover:shadow-[0_0_20px_rgba(0,217,255,0.10)]"
          >
            BACK TO TOP

            <span className="rounded-full bg-cyan-400/10 p-1 transition group-hover:-translate-y-0.5">
              <ArrowUp size={14} />
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
