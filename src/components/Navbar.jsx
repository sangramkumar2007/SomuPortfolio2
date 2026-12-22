
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false)
    useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let currentSection = "Home";

      links.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section && section.getBoundingClientRect().top <= 160) {
          currentSection = link.name;
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Journey", href: "#journey" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavigation = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed left-0 right-0 z-50 px-4 transition-all duration-500 sm:px-6 ${scrolled ? "top-2" : "top-4"}`}
    >
      <nav className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 transition-all duration-500 backdrop-blur-2xl ${
  scrolled
    ? "border-cyan-300/25 bg-[#050b18]/95 py-2 shadow-[0_10px_45px_rgba(0,0,0,0.55)]"
    : "border-cyan-300/15 bg-[#050b18]/85 py-3 shadow-[0_8px_40px_rgba(0,0,0,0.35)]"}`}>

        {/* Brand */}
        <a
          href="#home"
          onClick={() => handleNavigation("Home")}
          className="group flex items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-2xl font-black text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)] transition group-hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]">
            S.
          </span>

          <span className="hidden text-xs font-bold tracking-[0.22em] text-slate-300 sm:block">
            SANGRAM
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavigation(link.name)}
              className={`relative rounded-xl px-3 py-2 text-sm transition duration-300 ${
                active === link.name
                  ? "text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link.name}

              {active === link.name && (
                <motion.span
                  layoutId="navbar-active"
                  className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_12px_#22d3ee]"
                />
              )}
            </a>
          ))}
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          onClick={() => handleNavigation("Contact")}
          className="hidden items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/[0.06] px-4 py-2.5 text-sm font-semibold text-cyan-300 transition duration-300 hover:border-cyan-300 hover:bg-cyan-400/15 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] lg:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-cyan-300 transition hover:border-cyan-400/40 lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[calc(100%+12px)] overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#07101f]/95 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-2xl lg:hidden"
            >
              {links.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => handleNavigation(link.name)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
                    active === link.name
                      ? "bg-cyan-400/10 text-cyan-300"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.name}
                  {active === link.name && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]" />
                  )}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => handleNavigation("Contact")}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 font-semibold text-[#04101d]"
              >
                Let's Talk <ArrowUpRight size={17} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}

export default Navbar;
