import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../components/Reveal";
import { ClosingCta } from "../components/Sections";
import { projectTypes, projects } from "../data/site";

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof projectTypes)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow text-bronze">Portfolio</p>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl leading-[1.05] max-w-3xl">
              The work speaks first.
            </h1>
            <p className="mt-6 max-w-xl text-stone-deep leading-relaxed">
              Homes, penthouses, farmhouses and select commercial spaces across Delhi NCR —
              each designed, built and handed over by one studio.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-editorial flex flex-wrap gap-3">
          {projectTypes.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2.5 text-[11px] tracking-widest2 uppercase border transition-colors duration-300 ${
                filter === t
                  ? "bg-espresso text-ivory border-espresso"
                  : "border-espresso/25 text-espresso/70 hover:border-espresso"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="pb-28">
        <div className="container-editorial">
          <motion.div layout className="grid md:grid-cols-2 gap-x-8 gap-y-16">
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <motion.div
                  layout
                  key={p.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={i % 2 === 1 ? "md:mt-24" : ""}
                >
                  <Link to={`/portfolio/${p.slug}`} className="group block">
                    <div className="overflow-hidden">
                      <img
                        src={p.cover}
                        alt={`${p.title} — ${p.type} interior in ${p.location} by XYZ Design Studio`}
                        loading="lazy"
                        className="w-full aspect-[4/5] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="mt-5 flex items-baseline justify-between">
                      <div>
                        <h2 className="font-serif text-2xl md:text-3xl group-hover:text-bronze transition-colors duration-300">
                          {p.title}
                        </h2>
                        <p className="mt-1 text-sm text-stone-deep">{p.location} · {p.type}</p>
                      </div>
                      <span className="text-[11px] tracking-widest2 uppercase text-stone-deep group-hover:text-bronze transition-colors">
                        {p.year}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
