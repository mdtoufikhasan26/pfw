import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "How long does a typical herringbone parquet installation take?",
    a: "Most residential rooms (25–45 m²) take 3 to 5 days, including subfloor leveling, moisture barrier application, precision block laying, and final finishing.",
  },
  {
    q: "Can engineered oak be installed over underfloor heating?",
    a: "Yes. We supply 14mm–20mm multi-ply engineered European oak specifically rated for water and electric underfloor heating, up to a 27°C surface temperature.",
  },
  {
    q: "Is your floor sanding service really dust-free?",
    a: "We use Bona and Lagler machines connected to HEPA-filtered extraction units, capturing 99% of airborne dust so your home stays clean.",
  },
  {
    q: "Do you bring wood samples during the site survey?",
    a: "Yes. During your complimentary survey anywhere in Wales, we bring a curated range of oak, walnut, smoked, and brushed samples to view in your own lighting.",
  },
];

export default function Home() {
  const containerRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-image", {
        scale: 1.04,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".reveal-card", {
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 90%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* 1. Hero Section */}
      <section className="border-b border-neutral-200 py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="hero-stagger mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Parquet Flooring Wales
            </span>
            <h1 className="hero-stagger text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Architectural Hardwood, Laid to Endure.
            </h1>
            <p className="hero-stagger mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
              Precision-crafted herringbone, chevron, and solid oak flooring installed and restored across Wales. Clean black-and-white architecture paired with warm, natural timber.
            </p>
            <div className="hero-stagger mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="border border-[#111111] bg-[#111111] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-neutral-800"
              >
                Explore Services
              </Link>
              <Link
                to="/contact"
                className="border border-[#111111] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition hover:bg-[#111111] hover:text-white"
              >
                Book a Free Survey
              </Link>
            </div>
          </div>

          <div className="hero-image relative aspect-[4/5] overflow-hidden border border-neutral-200 bg-neutral-100 lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1000&q=85"
              alt="Herringbone hardwood parquet flooring in natural oak"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-[#0e0e0e]/90 px-5 py-4 text-[11px] tracking-[0.14em] text-white uppercase">
              <span>Cardiff &amp; South Wales</span>
              <span>Bespoke Parquet</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats & Trust Bar */}
      <section className="grid grid-cols-2 border-b border-neutral-200 lg:grid-cols-4">
        {[
          { num: "15+", label: "Years Experience" },
          { num: "650+", label: "Floors Installed" },
          { num: "99%", label: "Dust-Free Sanding" },
          { num: "25 Yr", label: "Craftsmanship Warranty" },
        ].map((stat) => (
          <div key={stat.label} className="border-r border-b border-neutral-200 px-6 py-9 text-center last:border-r-0 lg:border-b-0">
            <div className="font-serif text-4xl font-semibold">{stat.num}</div>
            <div className="mt-2 text-[11px] tracking-[0.16em] text-neutral-500 uppercase">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* 3. About / Why PFW */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="aspect-[16/11] overflow-hidden border border-neutral-200 lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=85"
              alt="Wide plank oak wood flooring installation"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Who We Are
            </span>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Master Hardwood Specialists Serving All of Wales.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              At PFW, every floor begins with precision engineering. We test subfloor moisture with calibrated hygrometers, apply damp-proof membranes, and laser-level screeds before laying a single block of timber.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-700">
              <li>&#10003; FSC-certified European Oak, Walnut &amp; Smoked Ash</li>
              <li>&#10003; Compatible with water &amp; electric underfloor heating</li>
              <li>&#10003; Fully insured, in-house master floor layers</li>
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-block border border-[#111111] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition hover:bg-[#111111] hover:text-white"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Signature Services */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                What We Do
              </span>
              <h2 className="text-4xl font-semibold sm:text-5xl">Signature Flooring Services</h2>
            </div>
            <Link
              to="/services"
              className="border border-[#111111] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition hover:bg-[#111111] hover:text-white"
            >
              View All Services
            </Link>
          </div>

          <div className="services-grid grid gap-8 md:grid-cols-3">
            {[
              {
                meta: "01 / Installation",
                title: "Herringbone & Chevron",
                desc: "Geometric parquet blocks precision-cut and bonded for residential and commercial spaces with razor-sharp borders.",
                img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80",
              },
              {
                meta: "02 / Supply & Fit",
                title: "Solid & Engineered Oak",
                desc: "Sustainably sourced European oak planks in brushed, smoked, or natural matte finishes, tailored to your subfloor.",
                img: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80",
              },
              {
                meta: "03 / Restoration",
                title: "Sanding & Refinishing",
                desc: "99% dust-free Bona & Lagler sanding systems that revive aged Victorian pine and heritage parquet floors.",
                img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="reveal-card group flex flex-col border border-neutral-200 bg-white transition hover:-translate-y-1 hover:border-[#111111]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-neutral-200 bg-neutral-100">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="mb-2 text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{item.meta}</span>
                  <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
                  <Link to="/services" className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Learn More &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Timber & Finish Options */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Timber &amp; Finishes
            </span>
            <h2 className="text-4xl font-semibold">Curated Wood Grades &amp; Tones</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Natural Prime Oak", spec: "Clean grain, minimal knots, matte lacquer" },
              { name: "Smoked Herringbone", spec: "Deep kiln-toned warmth, brushed oil" },
              { name: "Rustic Character", spec: "Rich natural knots, hand-scraped texture" },
              { name: "Nordic Whitewash", spec: "Light-toned UV oil for airy interiors" },
            ].map((timber) => (
              <div key={timber.name} className="border border-neutral-200 bg-white p-7">
                <h3 className="mb-2 text-2xl font-semibold">{timber.name}</h3>
                <p className="text-sm text-neutral-600">{timber.spec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our 4-Step Process (Dark Section) */}
      <section className="bg-[#0e0e0e] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
              How We Work
            </span>
            <h2 className="text-4xl font-semibold sm:text-5xl">Our 4-Step Installation Process</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "Site Survey", desc: "Moisture testing, subfloor inspection, and timber sample viewing." },
              { step: "02", title: "Subfloor Prep", desc: "DPM application, ply boarding, or self-leveling screed." },
              { step: "03", title: "Precision Laying", desc: "Laser-aligned parquet or plank bonding with expansion gaps." },
              { step: "04", title: "Finish & Care", desc: "Bona lacquer or hardwax oil sealing plus aftercare guide." },
            ].map((p) => (
              <div key={p.step} className="border border-neutral-800 bg-[#151515] p-7">
                <span className="font-serif text-3xl font-semibold text-neutral-400">{p.step}</span>
                <h3 className="mt-4 mb-2 text-2xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Recent Projects Gallery */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                Portfolio
              </span>
              <h2 className="text-4xl font-semibold sm:text-5xl">Recent Welsh Installations</h2>
            </div>
            <Link
              to="/contact"
              className="border border-[#111111] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition hover:bg-[#111111] hover:text-white"
            >
              Discuss Your Project
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Pontcanna Victorian Townhouse",
                loc: "Cardiff • Prime Oak Herringbone",
                img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
              },
              {
                title: "Gower Coastal Residence",
                loc: "Swansea • Wide-Plank Engineered Oak",
                img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
              },
              {
                title: "Heritage Hall Restoration",
                loc: "Newport • Dust-Free Sand & Seal",
                img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=85",
              },
            ].map((proj) => (
              <div key={proj.title} className="group overflow-hidden border border-neutral-200">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{proj.title}</h3>
                  <p className="mt-1 text-xs tracking-[0.12em] text-neutral-500 uppercase">{proj.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Testimonials
            </span>
            <h2 className="text-4xl font-semibold">Trusted by Homeowners &amp; Architects</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                quote: "PFW transformed our entire ground floor with smoked oak herringbone. The border work around the fireplace is millimetre-perfect.",
                author: "Gareth &amp; Nia Evans, Cardiff",
              },
              {
                quote: "Zero dust, punctual every morning, and our 100-year-old pine floorboards look brand new. Worth every penny.",
                author: "Dr. Helen Pritchard, Penarth",
              },
              {
                quote: "As an interior architect, I rely on PFW for their subfloor moisture testing and clean, reliable finishes.",
                author: "Owen Thomas, Studio Thomas",
              },
            ].map((t) => (
              <blockquote key={t.author} className="flex flex-col justify-between border border-neutral-200 bg-white p-8">
                <p className="text-base leading-relaxed text-neutral-700">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 text-xs font-semibold tracking-[0.12em] text-neutral-500 uppercase">
                  — {t.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Common Questions
            </span>
            <h2 className="text-4xl font-semibold">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {faqs.map((item, idx) => (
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

      {/* 10. Blog Preview */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                Journal
              </span>
              <h2 className="text-4xl font-semibold">Wood Floor Guides &amp; Insights</h2>
            </div>
            <Link
              to="/blog"
              className="border border-[#111111] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition hover:bg-[#111111] hover:text-white"
            >
              Read All Articles
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                meta: "Design • 5 Min Read",
                title: "Herringbone vs. Chevron: Choosing the Right Geometry",
                desc: "How plank angle, room proportions, and natural light determine which classic parquet pattern elevates your space.",
              },
              {
                meta: "Technical • 4 Min Read",
                title: "Underfloor Heating & Engineered Oak",
                desc: "Moisture barriers, thermal conductivity, and maximum surface temperatures for worry-free heated timber floors.",
              },
              {
                meta: "Maintenance • 3 Min Read",
                title: "Maintaining Matte Lacquered & Oiled Floors",
                desc: "Simple weekly habits and pH-neutral products that keep your hardwood looking freshly laid for decades.",
              },
            ].map((post) => (
              <article key={post.title} className="flex flex-col border border-neutral-200 bg-white p-7">
                <span className="mb-2 text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{post.meta}</span>
                <h3 className="mb-3 text-2xl font-semibold">{post.title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-600">{post.desc}</p>
                <Link to="/blog" className="text-xs font-semibold tracking-[0.14em] uppercase">
                  Read Article &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Final CTA Banner */}
      <section className="bg-[#111111] py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
            Start Your Project
          </span>
          <h2 className="text-4xl font-semibold sm:text-5xl">Ready for a Timeless Hardwood Floor?</h2>
          <p className="mt-4 mb-8 text-base text-neutral-400">
            Book your free home survey and sample viewing anywhere in Cardiff, Swansea, Newport, or across Wales.
          </p>
          <Link
            to="/contact"
            className="inline-block border border-white bg-white px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition hover:bg-neutral-200"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
