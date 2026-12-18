import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

const posts = [
  {
    category: "design",
    meta: "Design • 5 Min Read",
    title: "Herringbone vs. Chevron: Choosing the Right Geometry",
    desc: "How plank angle, room proportions, and natural light determine which classic parquet pattern elevates your space.",
    img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "technical",
    meta: "Technical • 4 Min Read",
    title: "Underfloor Heating & Engineered Oak",
    desc: "Moisture barriers, thermal conductivity, and maximum surface temperatures for worry-free heated timber floors.",
    img: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "maintenance",
    meta: "Maintenance • 3 Min Read",
    title: "Maintaining Matte Lacquered & Oiled Floors",
    desc: "Simple weekly habits and pH-neutral products that keep your hardwood looking freshly laid for decades.",
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "technical",
    meta: "Technical • 4 Min Read",
    title: "Why Moisture Testing Matters Before Installation",
    desc: "Understanding relative humidity, screed drying times, and liquid DPMs in Welsh coastal climates.",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "design",
    meta: "Design • 4 Min Read",
    title: "Prime vs. Rustic Grade Oak: A Visual Guide",
    desc: "Comparing knot character, sapwood variation, and how each grade pairs with minimalist interiors.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "maintenance",
    meta: "Maintenance • 5 Min Read",
    title: "When to Sand vs. When to Replace",
    desc: "How to assess wear-layer thickness and structural integrity on heritage parquet and floorboards.",
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=85",
  },
];

export default function Blog() {
  const [filter, setFilter] = useState("all");
  const [subscribed, setSubscribed] = useState(false);
  const ref = useRef(null);

  const visiblePosts = filter === "all" ? posts : posts.filter((p) => p.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-card", {
        y: 18,
        duration: 0.45,
        stagger: 0.06,
        ease: "power2.out",
      });
    }, ref);
    return () => ctx.revert();
  }, [filter]);

  return (
    <div ref={ref}>
      {/* 1. Page Hero */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            The PFW Journal
          </span>
          <h1 className="text-5xl font-semibold sm:text-6xl">Insights, Guides &amp; Craft.</h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-600">
            Practical advice on timber selection, subfloor preparation, and caring for your hardwood floors.
          </p>
        </div>
      </section>

      {/* 2. Featured Article Spotlight */}
      <section className="border-b border-neutral-200 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-10 border border-neutral-200 bg-white lg:grid-cols-12">
            <div className="aspect-[16/10] overflow-hidden bg-neutral-100 lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1100&q=85"
                alt="Featured herringbone parquet guide"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 lg:col-span-5 lg:p-10">
              <span className="mb-3 inline-block text-[11px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                Featured Guide &bull; 6 Min Read
              </span>
              <h2 className="mb-4 text-3xl font-semibold sm:text-4xl">
                The Complete Guide to Herringbone Parquet in Welsh Homes
              </h2>
              <p className="mb-6 text-sm leading-relaxed text-neutral-600">
                Everything homeowners need to know before choosing block dimensions, border styles, and matte finishes for period and modern properties.
              </p>
              <Link
                to="/contact"
                className="inline-block border border-[#111111] bg-[#111111] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-neutral-800"
              >
                Speak With a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filter & Article Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-wrap gap-2.5">
            {["all", "design", "technical", "maintenance"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                  filter === cat
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-neutral-200 bg-white text-[#111111] hover:border-[#111111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {visiblePosts.map((post) => (
              <article
                key={post.title}
                className="blog-card group flex flex-col border border-neutral-200 bg-white transition hover:-translate-y-1 hover:border-[#111111]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-neutral-200 bg-neutral-100">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="mb-2 text-[11px] tracking-[0.14em] text-neutral-500 uppercase">{post.meta}</span>
                  <h2 className="mb-3 text-2xl font-semibold">{post.title}</h2>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-600">{post.desc}</p>
                  <Link to="/contact" className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Ask Our Specialists &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Care Guide Newsletter */}
      <section className="bg-[#0e0e0e] py-20 text-white">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <span className="mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
            Floor Care &amp; Updates
          </span>
          <h2 className="text-4xl font-semibold">Get Our Seasonal Wood Care Guide</h2>
          <p className="mt-4 mb-8 text-sm text-neutral-400">
            Receive practical tips on humidity control, cleaning, and maintaining your hardwood floor year-round.
          </p>
          {subscribed ? (
            <div className="border border-white/30 bg-white/10 p-4 text-sm">
              Thank you! Your seasonal wood care guide is on its way.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 border border-neutral-700 bg-[#171717] px-4 py-3.5 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="border border-white bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition hover:bg-neutral-200"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
