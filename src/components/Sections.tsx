import { Link } from "react-router-dom";
import { Parallax, Reveal } from "./Reveal";
import { stats, testimonials } from "../data/site";

export function StatsBand() {
  return (
    <section className="border-y border-espresso/10 bg-ivory">
      <div className="container-editorial py-16 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <p className="font-serif text-4xl md:text-5xl text-espresso">{s.value}</p>
            <p className="mt-3 text-[11px] tracking-widest2 uppercase text-stone-deep">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TestimonialWall() {
  const cols = [testimonials.slice(0, 3), testimonials.slice(3, 6), testimonials.slice(6, 8)];
  return (
    <section className="py-28">
      <div className="container-editorial">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow text-bronze">Client Words</p>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 leading-tight">
            Trusted in homes across the capital region
          </h2>
          <p className="mt-5 text-stone-deep leading-relaxed">
            4.6 out of 5, from 92 Google reviews. The words that repeat most often:
            well-behaved, on time, within budget.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-8 items-start">
          {cols.map((col, ci) => (
            <div key={ci} className="space-y-8">
              {col.map((t, i) => (
                <Reveal key={t.author} delay={ci * 0.1 + i * 0.08}>
                  <figure className="bg-white/60 border border-espresso/8 p-8 hover:shadow-lg hover:shadow-espresso/5 transition-shadow duration-500">
                    <div className="text-bronze text-sm tracking-[0.3em]">★★★★★</div>
                    <blockquote className="mt-4 font-serif text-lg leading-relaxed text-espresso">
                      “{t.text}”
                    </blockquote>
                    <figcaption className="mt-6 text-[11px] tracking-widest2 uppercase text-stone-deep">
                      {t.author} <span className="block mt-1 text-espresso/40 normal-case tracking-normal">{t.detail}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden">
      <Parallax amount={80} className="absolute inset-0 -top-24 -bottom-24">
        <img
          src="https://images.pexels.com/photos/28254550/pexels-photo-28254550.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="Warm living room with fireplace and wooden panelling designed by XYZ Design Studio"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-espresso/60" />
      </Parallax>
      <div className="relative container-editorial py-36 text-center text-ivory">
        <Reveal>
          <p className="eyebrow text-ivory/70">Begin</p>
          <h2 className="font-serif text-4xl md:text-6xl mt-4 leading-tight max-w-3xl mx-auto">
            Your home deserves a conversation.
          </h2>
          <p className="mt-6 text-ivory/75 max-w-xl mx-auto leading-relaxed">
            Tell us about your space and how you want to live in it. We will take it from
            there — calmly, clearly, on schedule.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary !bg-ivory !text-espresso hover:!bg-bronze hover:!text-ivory">
              Book a Consultation
            </Link>
            <Link to="/portfolio" className="btn-outline-light">
              View Our Work
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
