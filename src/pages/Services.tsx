import { Reveal } from "../components/Reveal";
import { ClosingCta } from "../components/Sections";
import { services } from "../data/site";

const feeNote = [
  {
    title: "Design Fee",
    text: "A fixed fee based on area and scope, quoted after the first site visit. It covers space planning, concepts, 3D visualisation, drawings and material selection.",
  },
  {
    title: "Execution Cost",
    text: "Itemised, rate-locked estimates before work begins — materials, labour and supervision listed separately, so you always know what you are paying for.",
  },
  {
    title: "Milestone Payments",
    text: "Payments are linked to completed milestones on a published schedule — never large sums upfront for work not yet done.",
  },
];

export default function Services() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-editorial">
          <Reveal>
            <p className="eyebrow text-bronze">Services</p>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl leading-[1.05] max-w-3xl">
              Everything a home needs, under one roof.
            </h1>
            <p className="mt-6 max-w-xl text-stone-deep leading-relaxed">
              Design and execution from a single, accountable studio — so nothing gets lost
              between the drawing and the done.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-editorial">
          <div className="border-t border-espresso/15">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={Math.min(i * 0.05, 0.3)}>
                <div className="group grid md:grid-cols-12 gap-6 py-10 border-b border-espresso/15 items-baseline">
                  <p className="md:col-span-1 font-serif text-2xl text-bronze">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="md:col-span-4 font-serif text-3xl group-hover:text-bronze transition-colors duration-300">
                    {s.title}
                  </h2>
                  <p className="md:col-span-6 md:col-start-7 leading-relaxed text-stone-deep">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/50 border-y border-espresso/10 py-28">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-bronze">How Engagement Works</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Fees, explained simply.</h2>
            <p className="mt-5 text-stone-deep leading-relaxed">
              No hidden percentages, no vague lump sums. Three clear parts:
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {feeNote.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <div className="border-t border-bronze pt-6">
                  <h3 className="font-serif text-2xl">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-deep">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
