import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Reveal, Parallax } from "../components/Reveal";
import { projects } from "../data/site";
import { WhatsAppIcon } from "../components/Chrome";

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <section className="pt-40 pb-32 text-center">
        <div className="container-editorial">
          <h1 className="font-serif text-4xl">Project not found</h1>
          <Link to="/portfolio" className="btn-outline mt-8">Back to Portfolio</Link>
        </div>
      </section>
    );
  }

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <section className="relative h-[85svh] min-h-[520px] overflow-hidden">
        <Parallax amount={60} className="absolute inset-0 -top-16 -bottom-16">
          <img
            src={project.cover.replace("w=1600", "w=2200")}
            alt={`${project.title} — hero image of a ${project.type.toLowerCase()} interior in ${project.location}`}
            className="w-full h-full object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative h-full flex flex-col items-center justify-center text-center text-ivory px-6">
          <Reveal>
            <p className="eyebrow text-ivory/75">{project.type} · {project.year}</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl">{project.title}</h1>
            <p className="mt-4 text-ivory/85 tracking-wide">{project.location} · {project.area}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-editorial grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <dl className="space-y-6 text-sm">
              <div>
                <dt className="eyebrow text-bronze">Location</dt>
                <dd className="mt-2">{project.location}</dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Area</dt>
                <dd className="mt-2">{project.area}</dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Scope</dt>
                <dd className="mt-2 leading-relaxed">{project.scope}</dd>
              </div>
              <div>
                <dt className="eyebrow text-bronze">Year</dt>
                <dd className="mt-2">{project.year}</dd>
              </div>
            </dl>
          </Reveal>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <p className="font-serif text-3xl md:text-4xl leading-snug">{project.intro}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-14 eyebrow text-bronze">The Brief</h2>
              <p className="mt-4 text-lg leading-relaxed text-stone-deep">{project.brief}</p>
              <h2 className="mt-12 eyebrow text-bronze">The Approach</h2>
              <p className="mt-4 text-lg leading-relaxed text-stone-deep">{project.approach}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-editorial space-y-20 md:space-y-32">
          {project.images.map((img, i) => (
            <Reveal key={img.src}>
              <figure className={i % 3 === 1 ? "md:w-3/4 md:ml-auto" : i % 3 === 2 ? "md:w-3/4" : ""}>
                <div className="overflow-hidden group">
                  <img
                    src={img.src}
                    alt={`${project.title} — ${img.caption}`}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-4 text-[11px] tracking-widest2 uppercase text-stone-deep">
                  {img.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white/50 border-y border-espresso/10 py-24">
        <div className="container-editorial max-w-3xl text-center">
          <Reveal>
            <div className="text-bronze text-sm tracking-[0.3em]">★★★★★</div>
            <blockquote className="mt-6 font-serif text-2xl md:text-3xl leading-relaxed">
              “{project.quote.text}”
            </blockquote>
            <p className="mt-6 text-[11px] tracking-widest2 uppercase text-stone-deep">
              {project.quote.author}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="container-editorial flex flex-col md:flex-row items-stretch justify-between gap-6">
          {[
            { p: prev, label: "Previous Project", align: "text-left" },
            { p: next, label: "Next Project", align: "text-right md:text-right" },
          ].map(({ p, label, align }) => (
            <Link
              key={p.slug}
              to={`/portfolio/${p.slug}`}
              className={`group flex-1 border border-espresso/12 p-8 hover:border-bronze transition-colors duration-300 ${align}`}
            >
              <p className="eyebrow text-stone-deep">{label}</p>
              <p className="mt-3 font-serif text-2xl group-hover:text-bronze transition-colors">{p.title}</p>
              <p className="mt-1 text-sm text-stone-deep">{p.location}</p>
            </Link>
          ))}
        </div>
        <div className="container-editorial mt-12 text-center">
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] tracking-widest2 uppercase text-bronze hover:text-espresso transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" /> Ask us about a project like this
          </a>
        </div>
      </section>
    </>
  );
}
