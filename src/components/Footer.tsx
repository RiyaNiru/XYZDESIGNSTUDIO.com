import { Link } from "react-router-dom";
import { WhatsAppIcon } from "./Chrome";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory/80">
      <div className="container-editorial py-20 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl text-ivory">XYZ Design Studio</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
            Full-service interior design and turnkey execution for homes, penthouses and
            select commercial spaces across Delhi NCR — led by XYZ.
          </p>
          <p className="mt-8 text-[11px] tracking-widest2 uppercase text-bronze-soft">
            Studio visits by appointment
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-ivory/50">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["Portfolio", "/portfolio"],
              ["Studio", "/studio"],
              ["Services", "/services"],
              ["Process", "/process"],
              ["Book a Consultation", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-ivory transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow text-ivory/50">Reach Us</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <span className="hover:text-ivory transition-colors">
                +91 98XXX XXXXX
              </span>
            </li>
            <li>
              <a href="mailto:studio@xyzdesign.in" className="hover:text-ivory transition-colors">
                studio@xyzdesign.in
              </a>
            </li>
            <li className="text-ivory/60 leading-relaxed">
              Gurgaon, Haryana — serving Delhi, Gurgaon, Noida and the wider NCR.
            </li>
          </ul>
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-bronze-soft hover:text-ivory transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> WhatsApp the studio
          </a>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-editorial py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] tracking-widest2 uppercase text-ivory/40">
          <p>© {new Date().getFullYear()} XYZ Design Studio</p>
          <p>Interior Design · Delhi NCR</p>
        </div>
      </div>
    </footer>
  );
}
