import { useState, type FormEvent } from "react";
import { Reveal } from "../components/Reveal";
import { WhatsAppIcon } from "../components/Chrome";
import { supabase } from "../lib/supabase";

const projectTypes = ["Apartment / Flat", "Villa / Farmhouse", "Penthouse", "Commercial / Hospitality", "Renovation"];
const budgets = ["Under ₹10 lakh", "₹10–25 lakh", "₹25–50 lakh", "₹50 lakh – ₹1 crore", "Above ₹1 crore", "Not sure yet"];
const timelines = ["Immediately", "1–3 months", "3–6 months", "Just exploring"];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  project_type: projectTypes[0],
  location: "",
  size: "",
  budget: budgets[5],
  timeline: timelines[1],
  message: "",
};

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: keyof typeof initialForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [key]: e.target.value });

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const { error } = await supabase.from("enquiries").insert(form);
    setStatus(error ? "error" : "success");
    if (!error) setForm(initialForm);
  }

  return (
    <section className="pt-40 pb-28 md:pt-48">
      <div className="container-editorial grid lg:grid-cols-12 gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-bronze">Contact</p>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl leading-[1.05]">
            Book a design consultation.
          </h1>
          <p className="mt-6 leading-relaxed text-stone-deep">
            Tell us about your space and how you want to live in it. We will call you back
            within one working day to arrange a site visit — the first step of every
            project we take on.
          </p>

          <div className="mt-12 space-y-6 text-sm">
            <div>
              <p className="eyebrow text-bronze">Call or WhatsApp</p>
              <span className="mt-2 block text-lg font-normal text-espresso">+91 98XXX XXXXX</span>
              <a
                href="https://wa.me/919811000000?text=Hello%20XYZ%20Design%20Studio%2C%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 border border-olive/40 text-olive px-5 py-2.5 text-[11px] tracking-widest2 uppercase hover:bg-olive hover:text-ivory transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" /> Message the studio
              </a>
            </div>
            <div>
              <p className="eyebrow text-bronze">Email</p>
              <a href="mailto:studio@xyzdesign.in" className="mt-2 block text-espresso hover:text-bronze transition-colors">
                studio@xyzdesign.in
              </a>
            </div>
            <div>
              <p className="eyebrow text-bronze">Studio</p>
              <p className="mt-2 leading-relaxed text-stone-deep">
                Gurgaon, Haryana — serving Delhi, Gurgaon, Noida and the wider NCR.
                Studio visits by appointment.
              </p>
              <a
                href="https://www.google.com/maps/search/Gurgaon+Haryana"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-[11px] tracking-widest2 uppercase border-b border-espresso/30 pb-0.5 hover:border-bronze hover:text-bronze transition-colors"
              >
                Open in Maps
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          {status === "success" ? (
            <div className="border border-espresso/15 bg-white/60 p-12 text-center">
              <p className="font-serif text-3xl">Thank you.</p>
              <p className="mt-4 text-stone-deep leading-relaxed">
                Your enquiry has reached the studio. We will call you back within one
                working day to schedule your consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <label className="block">
                  <span className="eyebrow text-stone-deep">Name *</span>
                  <input className="field mt-2" value={form.name} onChange={set("name")} placeholder="Your full name" />
                </label>
                <label className="block">
                  <span className="eyebrow text-stone-deep">Phone *</span>
                  <input className="field mt-2" value={form.phone} onChange={set("phone")} placeholder="+91" inputMode="tel" />
                </label>
              </div>

              <label className="block">
                <span className="eyebrow text-stone-deep">Email</span>
                <input className="field mt-2" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" />
              </label>

              <div className="grid sm:grid-cols-2 gap-8">
                <label className="block">
                  <span className="eyebrow text-stone-deep">Project Type</span>
                  <select className="field mt-2" value={form.project_type} onChange={set("project_type")}>
                    {projectTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow text-stone-deep">Location</span>
                  <input className="field mt-2" value={form.location} onChange={set("location")} placeholder="City / locality" />
                </label>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <label className="block">
                  <span className="eyebrow text-stone-deep">Property Size</span>
                  <input className="field mt-2" value={form.size} onChange={set("size")} placeholder="e.g. 2,500 sq ft" />
                </label>
                <label className="block">
                  <span className="eyebrow text-stone-deep">Approximate Budget</span>
                  <select className="field mt-2" value={form.budget} onChange={set("budget")}>
                    {budgets.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="eyebrow text-stone-deep">Timeline</span>
                <select className="field mt-2" value={form.timeline} onChange={set("timeline")}>
                  {timelines.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>

              <label className="block">
                <span className="eyebrow text-stone-deep">About the Project</span>
                <textarea
                  className="field mt-2 min-h-28 resize-none"
                  value={form.message}
                  onChange={set("message")}
                  placeholder="A few lines about your home and what you have in mind"
                />
              </label>

              {status === "error" && (
                <p className="text-sm text-red-800 bg-red-50 border border-red-200 px-4 py-3">
                  Something went wrong sending your enquiry — please try again, or reach us
                  directly on WhatsApp or by phone.
                </p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-50">
                {status === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
