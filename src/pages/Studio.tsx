import { Reveal, Parallax } from "../components/Reveal";
import { StatsBand, TestimonialWall, ClosingCta } from "../components/Sections";

export default function Studio() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow text-bronze">The Studio</p>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl leading-[1.05] max-w-3xl">
              Two decades of quiet, well-built interiors.
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-editorial grid md:grid-cols-12 gap-12 items-start">
          <Reveal className="md:col-span-6">
            <div className="overflow-hidden">
              <Parallax amount={40}>
                <img
                  src="https://images.pexels.com/photos/30082415/pexels-photo-30082415.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="XYZ, founder of XYZ Design Studio, reviewing drawings"
                  className="w-full aspect-[3/4] object-cover"
                />
              </Parallax>
            </div>
            <p className="mt-4 text-[11px] tracking-widest2 uppercase text-stone-deep">
              XYZ · Founder & Principal Designer
            </p>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-6 space-y-8 text-lg leading-relaxed text-stone-deep">
            <p className="font-serif text-2xl md:text-3xl leading-snug text-espresso">
              “A home should feel inevitable — as if it could not have been any other way.
              Getting there takes time, listening, and a site team you can trust.”
            </p>
            <p>
              XYZ Design Studio was founded on a simple observation: interiors fail not
              in the drawings but on site. So the studio was built as a design-and-build
              practice — the same people who imagine your home also manage its execution,
              with supervisors who have run sites across Delhi NCR for years.
            </p>
            <p>
              Our clients — families building their primary homes, weekend farmhouses,
              first apartments — come to us mostly through referrals. They stay because the
              crews are courteous, the schedules hold, and the budget conversation happens
              at the start, not at the end.
            </p>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      <section className="py-28">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-bronze">Behind the Scenes</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">The craft, up close.</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-8">
            {[
              {
                src: "https://images.pexels.com/photos/4977410/pexels-photo-4977410.jpeg?auto=compress&cs=tinysrgb&w=1200",
                alt: "Selecting stone and marble samples in the studio's material library",
                caption: "Material library — stone, tile and laminate samples",
              },
              {
                src: "https://images.pexels.com/photos/6580001/pexels-photo-6580001.jpeg?auto=compress&cs=tinysrgb&w=1200",
                alt: "Arranging fabric swatches and colour palettes for a client presentation",
                caption: "Palette work — fabrics and finishes for a living room",
              },
              {
                src: "https://images.pexels.com/photos/6568669/pexels-photo-6568669.jpeg?auto=compress&cs=tinysrgb&w=1200",
                alt: "Designer examining a wall material sample at a project site",
                caption: "On site — checking finishes against approved samples",
              },
            ].map((img, i) => (
              <Reveal key={img.src} delay={i * 0.1}>
                <figure>
                  <div className="overflow-hidden group">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-4 text-[11px] tracking-widest2 uppercase text-stone-deep">
                    {img.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/50 border-y border-espresso/10 py-24">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-bronze">Recognition</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Trusted, reviewed, referred.</h2>
            <p className="mt-5 text-stone-deep leading-relaxed">
              A 4.6 rating across 92 Google reviews — earned one home at a time, mostly
              through word of mouth from the families we have built for.
            </p>
          </Reveal>
          <div className="mt-12 flex flex-wrap gap-4">
            {["Google Reviews · 4.6 / 92 reviews", "Referral-led practice since 2006", "Delhi NCR — Delhi · Gurgaon · Noida"].map((b, i) => (
              <Reveal key={b} delay={i * 0.08}>
                <span className="inline-block border border-espresso/20 px-6 py-3 text-[11px] tracking-widest2 uppercase text-stone-deep">
                  {b}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialWall />
      <ClosingCta />
    </>
  );
}
