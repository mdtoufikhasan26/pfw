import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const services = [
  {
    meta: "01 / Signature",
    title: "Herringbone & Chevron Parquet",
    desc: "Precision-laid solid and engineered parquet blocks in classic 90-degree herringbone or 45-degree French chevron, complete with double-border inlays.",
    bullets: ["90° Herringbone & 45° French Chevron", "Custom perimeter & fireplace borders", "Kiln-dried European oak & walnut"],
    img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=900&q=85",
  },
  {
    meta: "02 / Supply & Fit",
    title: "Solid & Engineered Oak Planks",
    desc: "Wide-plank European oak compatible with underfloor heating. Available in prime, rustic, brushed, and smoked finishes.",
    bullets: ["14mm–20mm multi-ply engineered oak", "UFH compatible up to 27°C", "Secret-nailed, floated, or full-bond"],
    img: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=85",
  },
  {
    meta: "03 / Restoration",
    title: "Dust-Free Sanding & Refinishing",
    desc: "Revive worn hardwood and Victorian floorboards using 99% dust-free Bona & Lagler machinery, gap-filling, and commercial-grade matte lacquers.",
    bullets: ["99% HEPA dust-free extraction", "Resin & sliver gap filling", "Bona Traffic HD & Osmo Polyx-Oil"],
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85",
  },
  {
    meta: "04 / Commercial",
    title: "Commercial & Hospitality Fit-Outs",
    desc: "High-traffic hardwood installations for galleries, boutiques, offices, and restaurants across Wales, scheduled to minimize downtime.",
    bullets: ["Out-of-hours & weekend fitting", "Heavy-traffic commercial lacquers", "Full RAMS & public liability cover"],
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
  },
];

const serviceFaqs = [
  {
    q: "Do you supply the wood as well as install it?",
    a: "Yes. We offer a complete supply-and-fit service sourced directly from European mills, or we can expertly install timber you have already purchased.",
  },
  {
    q: "Can you level uneven concrete or timber subfloors?",
    a: "Yes. We carry out laser leveling, apply liquid damp-proof membranes (DPM), pour self-leveling compounds, and lay 6mm/9mm SP101 flooring-grade ply.",
  },
  {
    q: "How soon can we walk on a newly finished floor?",
    a: "Water-based Bona lacquers allow light foot traffic after 4–6 hours and full furniture placement after 48–72 hours.",
  },
];

export default function Services() {
  const ref = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".srv-card", {
        y: 22,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
      {/* 1. Page Hero */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Our Services
          </span>
          <h1 className="text-5xl font-semibold sm:text-6xl">Bespoke Hardwood &amp; Parquet Solutions.</h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600">
            From intricate French chevron layouts to heritage floor restoration, every installation is engineered for stability and finished to architectural standards.
          </p>
        </div>
      </section>

      {/* 2. Core Services Grid */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className="srv-card group flex flex-col border border-neutral-200 bg-white transition hover:-translate-y-1 hover:border-[#111111]"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-neutral-200 bg-neutral-100">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span className="mb-2 text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{s.meta}</span>
                <h2 className="mb-3 text-3xl font-semibold">{s.title}</h2>
                <p className="mb-5 text-sm leading-relaxed text-neutral-600">{s.desc}</p>
                <ul className="mb-6 flex-1 space-y-2 text-xs text-neutral-700">
                  {s.bullets.map((b) => (
                    <li key={b}>&#10003; {b}</li>
                  ))}
                </ul>
                <Link to="/contact" className="text-xs font-semibold tracking-[0.14em] uppercase">
                  Request Quote &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Subfloor Preparation & Engineering */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Technical Foundation
            </span>
            <h2 className="text-4xl font-semibold">Subfloor Preparation &amp; Moisture Control</h2>
            <p className="mt-3 text-sm text-neutral-600">
              Long-lasting hardwood floors depend on a flat, dry, and structurally sound subfloor. We handle every stage in-house.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Hygrometer Testing", desc: "Digital relative humidity & carbide moisture checks on concrete screeds." },
              { title: "Liquid DPM", desc: "Two-coat epoxy damp-proof membranes to block rising subfloor moisture." },
              { title: "Self-Leveling Screed", desc: "Laser-guided latex leveling compounds for dead-flat parquet surfaces." },
              { title: "SP101 Ply Boarding", desc: "6mm & 9mm flooring-grade plywood over existing timber joists." },
            ].map((item) => (
              <div key={item.title} className="border border-neutral-200 bg-white p-7">
                <h3 className="mb-2 text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Finishes & Treatments */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Surface Protection
            </span>
            <h2 className="text-4xl font-semibold">Bespoke Finishes &amp; Treatments</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Extra-Matte Lacquer",
                desc: "Commercial-grade Bona Traffic HD for invisible protection with zero plastic shine.",
              },
              {
                title: "Natural Hardwax Oil",
                desc: "Osmo Polyx-Oil penetrates deep into the grain, allowing easy spot-repairs.",
              },
              {
                title: "Brushed & Smoked",
                desc: "Wire-brushed texture and kiln-smoked tones for rich architectural depth.",
              },
            ].map((f) => (
              <div key={f.title} className="border border-neutral-200 bg-white p-8">
                <h3 className="mb-3 text-2xl font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Service FAQ */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-10 text-center">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Service Questions
            </span>
            <h2 className="text-4xl font-semibold">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200 bg-white px-6">
            {serviceFaqs.map((item, idx) => (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between text-left text-lg font-medium"
                >
                  <span>{item.q}</span>
                  <span className="ml-4 text-2xl font-light">{openFaq === idx ? "−" : "+"}</span>
                </button>
                {openFaq === idx && (
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-[#0e0e0e] py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
            Ready to Start?
          </span>
          <h2 className="text-4xl font-semibold">Book a Complimentary Site Survey</h2>
          <p className="mt-4 mb-8 text-base text-neutral-400">
            We bring timber samples to your property, measure moisture levels, and provide a transparent, itemized quotation.
          </p>
          <Link
            to="/contact"
            className="inline-block border border-white bg-white px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition hover:bg-neutral-200"
          >
            Schedule Survey
          </Link>
        </div>
      </section>
    </div>
  );
}
