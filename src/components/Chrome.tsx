import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/studio", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/contact", label: "Contact" },
];

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.2-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <a
        href="https://wa.me/919811000000?text=Hello%20XYZ%20Design%20Studio%2C%20I%20would%20like%20to%20discuss%20an%20interior%20project."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-olive text-ivory flex items-center justify-center shadow-lg shadow-espresso/20 transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>
      <Link
        to="/contact"
        className="hidden md:inline-flex bg-espresso text-ivory px-6 py-3.5 text-[11px] tracking-widest2 uppercase shadow-lg shadow-espresso/20 transition-colors duration-300 hover:bg-bronze"
      >
        Book a Consultation
      </Link>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/95 backdrop-blur border-b border-espresso/10 py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container-editorial flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-wide text-espresso">
          XYZ
          <span className={`text-[10px] tracking-widest2 uppercase block leading-none mt-0.5 ${scrolled ? "text-bronze" : "text-ivory/80"}`}>
            Design Studio
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[11px] tracking-widest2 uppercase transition-colors duration-300 ${
                  scrolled ? "text-espresso/70 hover:text-espresso" : "text-ivory/85 hover:text-ivory"
                } ${isActive ? "border-b border-bronze pb-1" : ""}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className={`text-[11px] tracking-widest2 uppercase px-6 py-3 border transition-colors duration-300 ${
              scrolled
                ? "border-espresso text-espresso hover:bg-espresso hover:text-ivory"
                : "border-ivory/70 text-ivory hover:bg-ivory hover:text-espresso"
            }`}
          >
            Book a Consultation
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className={`lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 ${
            scrolled ? "text-espresso" : "text-ivory"
          }`}
        >
          <span className={`block w-6 h-px bg-current transition-transform duration-300 ${open ? "rotate-45 translate-y-[3.5px]" : ""}`} />
          <span className={`block w-6 h-px bg-current transition-transform duration-300 ${open ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-espresso text-ivory flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
              >
                <NavLink
                  to={l.to}
                  className="font-serif text-3xl hover:text-bronze-soft transition-colors"
                >
                  {l.label}
                </NavLink>
              </motion.div>
            ))}
            <Link to="/contact" className="btn-outline-light mt-4">
              Book a Consultation
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
