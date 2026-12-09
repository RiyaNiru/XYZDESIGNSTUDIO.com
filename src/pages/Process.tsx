import { Reveal, Parallax } from "../components/Reveal";
import { ClosingCta } from "../components/Sections";
import { processSteps } from "../data/site";

export default function Process() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow text-bronze">The Process</p>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl leading-[1.05] max-w-3xl">
              Six steps between empty rooms and home.
            </h1>
            <p className="mt-6 max-w-xl text-stone-deep leading-relaxed">
              A published schedule, milestone updates with site photos, and one supervisor
              responsible from start to finish. Timelines below reflect a typical
              full-home project.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-editorial space-y-0">
          {processSteps.map((step, i) => (
            <Reveal key={step.number}>
              <div className="grid md:grid-cols-12 gap-6 py-14 border-t border-espresso/15 last:border-b items-baseline">
                <div className="md:col-span-2 flex md:block items-baseline gap-4">
                  <span className="font-serif text-5xl text-bronze">{step.number}</span>
                </div>
                <div className="md:col-span-3">
                  <h2 className="font-serif text-3xl">{step.title}</h2>
                  <p className="mt-2 text-[11px] tracking-widest2 uppercase text-stone-deep">{step.duration}</p>
                </div>
                <p className="md:col-span-6 md:col-start-7 text-lg leading-relaxed text-stone-deep">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <Parallax amount={70} className="absolute inset-0 -top-20 -bottom-20">
          <img
            src="https://images.pexels.com/photos/6568666/pexels-photo-6568666.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="XYZ design team reviewing wood samples and drawings together"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-espresso/55" />
        </Parallax>
        <div className="relative container-editorial py-28 text-center text-ivory">
          <Reveal>
            <p className="eyebrow text-ivory/70">Our Promise</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight max-w-2xl mx-auto">
              You will always know what is happening on your site — and what comes next.
            </h2>
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
