import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Parallax } from "../components/Reveal";
import { StatsBand, TestimonialWall, ClosingCta } from "../components/Sections";
import { featured, processSteps, services } from "../data/site";

const heroImg =
  "https://images.pexels.com/photos/28853362/pexels-photo-28853362.jpeg?auto=compress&cs=tinysrgb&w=2200";

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <>
      <section className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <motion.div
          initial={reduce ? undefined : { scale: 1.12 }}
          animate={reduce ? undefined : { scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={heroImg}
            alt="Signature living room interior by XYZ Design Studio, Gurgaon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/45" />
        </motion.div>

        <div className="relative h-full flex flex-col items-center justify-center text-center text-ivory px-6">
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="eyebrow text-ivory/80"
          >
            Interior Design · Gurgaon · Delhi NCR
          </motion.p>
          <motion.h1
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="mt-6 font-serif text-5xl md:text-7xl leading-[1.1] max-w-4xl"
          >
            Spaces crafted to be lived in, beautifully.
          </motion.h1>
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link to="/portfolio" className="btn-primary !bg-ivory !text-espresso hover:!bg-bronze hover:!text-ivory">
              View Our Work
            </Link>
            <Link to="/contact" className="btn-outline-light">
              Book a Consultation
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ivory/70"
        >
          <div className="w-px h-14 bg-ivory/50 mx-auto" />
          <p className="mt-3 text-[10px] tracking-widest2 uppercase">Scroll</p>
        </motion.div>
      </section>

      <section className="py-28 md:py-36">
        <div className="container-editorial grid md:grid-cols-12 gap-12 items-center">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-bronze">The Studio</p>
            <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-tight">
              A quiet, considered practice for complete interiors.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-stone-deep">
              XYZ Design Studio designs and builds complete interiors — from the first
              space plan to the last cushion. Led by XYZ, our teams have spent
              two decades refining one thing: homes that feel effortless because every
              detail behind them was handled.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-stone-deep">
              We are known across Delhi NCR for designer false ceilings, modular kitchens
              and turnkey execution delivered on time and within budget — by crews clients
              describe as skilled, courteous and calm.
            </p>
            <Link to="/studio" className="mt-8 inline-block text-[11px] tracking-widest2 uppercase border-b border-bronze pb-1 text-espresso hover:text-bronze transition-colors">
              About the studio
            </Link>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      <section className="py-28 md:py-32">
        <div className="container-editorial">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bronze">Selected Work</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">Featured projects</h2>
            </div>
            <Link to="/portfolio" className="text-[11px] tracking-widest2 uppercase border-b border-espresso/40 pb-1 hover:border-bronze hover:text-bronze transition-colors">
              Full Portfolio
            </Link>
          </Reveal>

          <div className="mt-16 space-y-24">
            {featured.map((p, i) => (
              <Reveal key={p.slug}>
                <Link
                  to={`/portfolio/${p.slug}`}
                  className={`group grid md:grid-cols-12 gap-8 items-end ${i % 2 === 1 ? "" : ""}`}
                >
                  <div className={`md:col-span-8 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                    <div className="overflow-hidden">
                      <img
                        src={p.cover}
                        alt={`${p.title} — ${p.type} interior in ${p.location} by XYZ Design Studio`}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-4 ${i % 2 === 1 ? "md:order-1 md:text-right" : ""}`}>
                    <p className="eyebrow text-bronze">{p.type}</p>
                    <h3 className="mt-3 font-serif text-3xl md:text-4xl group-hover:text-bronze transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-stone-deep">{p.location} · {p.area} · {p.year}</p>
                    <p className="mt-4 text-stone-deep leading-relaxed">{p.intro}</p>
                    <span className="mt-6 inline-block text-[11px] tracking-widest2 uppercase border-b border-espresso/30 pb-1 group-hover:border-bronze group-hover:text-bronze transition-colors">
                      View Case Study
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/50 border-y border-espresso/10 py-28">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-bronze">What We Do</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">From plan to handover, one studio.</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-espresso/10 border border-espresso/10">
            {services.slice(0, 8).map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 0.08} className="bg-ivory">
                <div className="p-8 h-full">
                  <p className="font-serif text-xl text-espresso">{s.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-deep">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/services" className="btn-outline">All Services</Link>
          </Reveal>
        </div>
      </section>

      <section className="py-28 md:py-32">
        <div className="container-editorial">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow text-bronze">The Process</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Clear steps, no surprises.</h2>
          </Reveal>
          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {processSteps.slice(0, 6).map((step, i) => (
              <Reveal key={step.number} delay={(i % 3) * 0.1}>
                <div className="border-t border-espresso/20 pt-6">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-3xl text-bronze">{step.number}</span>
                    <span className="text-[11px] tracking-widest2 uppercase text-stone-deep">{step.duration}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-deep">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/process" className="btn-outline">The Full Process</Link>
          </Reveal>
        </div>
      </section>

      <TestimonialWall />
      <ClosingCta />
    </>
  );
}
