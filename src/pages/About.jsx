import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-anim", {
        y: 20,
        duration: 0.65,
        stagger: 0.08,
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
          <span className="about-anim mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            About PFW
          </span>
          <h1 className="about-anim text-5xl font-semibold sm:text-6xl">
            Craftsmanship Rooted in Precision.
          </h1>
          <p className="about-anim mt-4 max-w-2xl text-lg text-neutral-600">
            Parquet Flooring Wales was founded with a singular focus: to deliver architectural-grade hardwood floors with honest materials, meticulous subfloor preparation, and enduring beauty.
          </p>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="about-anim aspect-[4/3] overflow-hidden border border-neutral-200 lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=85"
              alt="Craftsman finished hardwood floor"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="about-anim mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Our Story
            </span>
            <h2 className="about-anim text-4xl font-semibold">
              Fifteen Years of Hardwood Mastery Across Wales
            </h2>
            <p className="about-anim mt-5 text-base leading-relaxed text-neutral-600">
              From Victorian townhouses in Cardiff to contemporary coastal homes in Gower, our team has installed and restored over 650 bespoke timber floors.
            </p>
            <p className="about-anim mt-4 text-base leading-relaxed text-neutral-600">
              We partner directly with sustainably managed European sawmills and leading adhesive manufacturers. Every project is managed in-house from initial moisture testing to the final coat of matte lacquer or hardwax oil.
            </p>
            <div className="about-anim mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="border border-[#111111] bg-[#111111] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-neutral-800"
              >
                View Services
              </Link>
              <Link
                to="/contact"
                className="border border-[#111111] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition hover:bg-[#111111] hover:text-white"
              >
                Speak With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Milestones Bar */}
      <section className="grid grid-cols-2 border-b border-neutral-200 lg:grid-cols-4">
        {[
          { num: "2011", label: "Founded in Cardiff" },
          { num: "650+", label: "Completed Projects" },
          { num: "100%", label: "In-House Craftsmen" },
          { num: "25 Yr", label: "Structural Warranty" },
        ].map((item) => (
          <div key={item.label} className="border-r border-b border-neutral-200 px-6 py-9 text-center last:border-r-0 lg:border-b-0">
            <div className="font-serif text-4xl font-semibold">{item.num}</div>
            <div className="mt-2 text-[11px] tracking-[0.16em] text-neutral-500 uppercase">{item.label}</div>
          </div>
        ))}
      </section>

      {/* 4. Core Principles */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Our Principles
            </span>
            <h2 className="text-4xl font-semibold">Why Homeowners &amp; Architects Choose PFW</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                meta: "01 / Materials",
                title: "FSC-Certified Timber",
                desc: "We source only kiln-dried, sustainably harvested European oak, walnut, and reclaimed pine with full traceability.",
              },
              {
                meta: "02 / Preparation",
                title: "Subfloor Engineering",
                desc: "Digital hygrometer testing, DPM membranes, and self-leveling compounds ensure zero movement or cupping.",
              },
              {
                meta: "03 / Cleanliness",
                title: "Dust-Free Execution",
                desc: "HEPA-filtered extraction systems keep your home spotless during sanding, cutting, and finishing.",
              },
            ].map((item) => (
              <div key={item.title} className="border border-neutral-200 bg-white p-8">
                <span className="mb-2 block text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{item.meta}</span>
                <h3 className="mb-3 text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Master Craftsmen / Team */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-2xl">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              The Team
            </span>
            <h2 className="text-4xl font-semibold">Master Floor Layers &amp; Restorers</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                role: "Founder & Master Parquetier",
                name: "Rhys Morgan",
                bio: "18 years specializing in bespoke herringbone, French chevron, and heritage timber restoration.",
              },
              {
                role: "Lead Subfloor & UFH Engineer",
                name: "Dafydd Jenkins",
                bio: "Specialist in moisture diagnostics, laser screed leveling, and underfloor heating timber systems.",
              },
              {
                role: "Restoration & Finishing Lead",
                name: "Carys Williams",
                bio: "Certified Bona & Lagler technician overseeing dust-free sanding and bespoke matte oil finishes.",
              },
            ].map((member) => (
              <div key={member.name} className="border border-neutral-200 bg-white p-8">
                <span className="mb-2 block text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{member.role}</span>
                <h3 className="mb-3 text-2xl font-semibold">{member.name}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Service Areas Across Wales */}
      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Coverage
          </span>
          <h2 className="text-3xl font-semibold sm:text-4xl">Serving Homes &amp; Businesses Across Wales</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600">
            Cardiff &bull; Swansea &bull; Newport &bull; Penarth &bull; Cowbridge &bull; Bridgend &bull; Carmarthen &bull; Brecon &bull; Gower Peninsula
          </p>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="bg-[#0e0e0e] py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
            Work With PFW
          </span>
          <h2 className="text-4xl font-semibold">Let&rsquo;s Plan Your Hardwood Floor</h2>
          <p className="mt-4 mb-8 text-base text-neutral-400">
            Book a complimentary site survey and view timber samples in your own space.
          </p>
          <Link
            to="/contact"
            className="inline-block border border-white bg-white px-8 py-4 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition hover:bg-neutral-200"
          >
            Book Free Survey
          </Link>
        </div>
      </section>
    </div>
  );
}
