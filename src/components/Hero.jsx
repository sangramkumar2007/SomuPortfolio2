
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Sparkles,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#050914] px-6 pb-20 pt-32 sm:px-10 lg:px-16"
    >
      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute right-[-120px] top-[15%] h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[150px]" />
        <div className="absolute bottom-[-180px] left-[35%] h-[400px] w-[400px] rounded-full bg-violet-700/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Intro label */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="h-px w-10 bg-cyan-400 shadow-[0_0_12px_#00d9ff]" />

            <p className="text-xs font-semibold tracking-[0.32em] text-cyan-300 sm:text-sm">
              HELLO, WORLD!
            </p>

            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1 text-[10px] font-medium tracking-wider text-cyan-300">
              DEVELOPER PORTFOLIO
            </span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            I'm
            <span className="relative ml-3 inline-block bg-gradient-to-r from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent">
              Sangram.
              <span className="absolute -bottom-2 left-0 h-[3px] w-2/3 rounded-full bg-gradient-to-r from-cyan-400 to-transparent" />
            </span>
          </h1>

          {/* Role */}
          <div className="mt-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_14px_#00d9ff]" />

            <h2 className="text-xl font-semibold text-slate-200 sm:text-2xl">
              Full-Stack Developer
            </h2>
          </div>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            I build modern digital experiences by combining
            <span className="text-slate-200"> creativity, technology, </span>
            and problem-solving. Passionate about developing
            meaningful software and exploring the world of technology.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-300 to-blue-500 px-6 py-3.5 text-sm font-bold text-[#050914] shadow-[0_0_25px_rgba(0,217,255,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_38px_rgba(0,217,255,0.4)]"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-xs tracking-widest text-slate-500">
              FIND ME ON
            </span>

            <a
              href="https://github.com/sangramkumar2007"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Code2 size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/sangram-kumar-mohapatra-346a47375/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <ExternalLink size={19} />
            </a>
          </div>
        </motion.div>

        {/* Futuristic visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center"
        >
          {/* Outer ambient glow */}
          <div className="absolute h-[75%] w-[75%] rounded-full bg-blue-500/10 blur-[75px]" />

          {/* Orbital rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute h-[85%] w-[85%] rounded-full border border-cyan-400/15"
          >
            <span className="absolute left-[12%] top-[17%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_#00d9ff]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute h-[68%] w-[68%] rounded-full border border-blue-400/25"
          >
            <span className="absolute bottom-[8%] right-[10%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_18px_#3478ff]" />
          </motion.div>

          {/* Rotating geometric frame */}
          <motion.div
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="absolute h-[53%] w-[53%] rounded-[38px] border border-cyan-300/30 bg-gradient-to-br from-cyan-400/[0.09] via-blue-500/[0.06] to-violet-500/[0.08] shadow-[0_0_55px_rgba(0,217,255,0.12)] backdrop-blur-xl"
          />

          {/* Central identity */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex h-32 w-32 items-center justify-center rounded-[30px] border border-cyan-300/40 bg-[#0b1830]/90 shadow-[0_0_35px_rgba(0,217,255,0.18),inset_0_0_30px_rgba(0,217,255,0.06)] sm:h-40 sm:w-40"
          >
            <span className="text-6xl font-black tracking-tighter text-transparent bg-gradient-to-br from-white via-cyan-200 to-blue-400 bg-clip-text sm:text-7xl">
              S.
            </span>
          </motion.div>

          {/* Floating details */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute right-[7%] top-[17%] rounded-xl border border-cyan-400/20 bg-[#0b1830]/80 p-3 text-cyan-300 shadow-[0_0_25px_rgba(0,217,255,0.1)] backdrop-blur-xl"
          >
            <Sparkles size={19} />
          </motion.div>

          <div className="absolute bottom-[18%] left-[5%] h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_25px_#3478ff]" />

          <div className="absolute bottom-[12%] right-[18%] h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_20px_#00d9ff]" />

          {/* Small code label */}
          <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b1830]/80 px-4 py-2 text-[10px] tracking-[0.25em] text-slate-400 backdrop-blur-xl sm:text-xs">
            <span className="text-cyan-400">{"<"}</span>
            BUILDING THE FUTURE
            <span className="text-cyan-400">{"/>"}</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/[0.03] p-3 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
      >
        <ArrowDown size={19} />
      </motion.a>
    </section>
  );
}

export default Hero;
