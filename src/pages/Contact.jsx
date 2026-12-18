import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function Contact() {
  const [status, setStatus] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-anim", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name") || "there";
    setStatus(
      `Thank you, ${name}. Your enquiry has been received by Parquet Flooring Wales. We will respond within 24 hours.`
    );
    e.target.reset();
  };

  return (
    <div ref={ref}>
      {/* 1. Page Hero */}
      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <span className="contact-anim mb-3 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Get In Touch
          </span>
          <h1 className="contact-anim text-5xl font-semibold sm:text-6xl">Start Your Flooring Project.</h1>
          <p className="contact-anim mt-4 max-w-2xl text-lg text-neutral-600">
            Request a complimentary site survey, timber samples, or an itemized quotation anywhere in Wales.
          </p>
        </div>
      </section>

      {/* 2. Form & Direct Contact */}
      <section className="border-b border-neutral-200 py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 lg:grid-cols-12">
          <div className="contact-anim lg:col-span-7">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              Send an Enquiry
            </span>
            <h2 className="mb-6 text-4xl font-semibold">Tell Us About Your Space</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Rhys Davies"
                    className="w-full border border-neutral-300 px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+44 7700 900000"
                    className="w-full border border-neutral-300 px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border border-neutral-300 px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="area" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                    Approx. Area (m²)
                  </label>
                  <input
                    id="area"
                    name="area"
                    type="text"
                    placeholder="e.g. 45 m²"
                    className="w-full border border-neutral-300 px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                  Service Required
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                >
                  <option>Herringbone / Chevron Parquet</option>
                  <option>Solid &amp; Engineered Oak</option>
                  <option>Dust-Free Sanding &amp; Restoration</option>
                  <option>Commercial Fit-Out</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Location in Wales, subfloor type (concrete/timber), and preferred timeline..."
                  className="w-full border border-neutral-300 px-4 py-3.5 text-sm focus:border-[#111111] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="border border-[#111111] bg-[#111111] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-neutral-800"
              >
                Send Enquiry
              </button>

              {status && (
                <div className="border border-[#111111] bg-neutral-50 p-4 text-sm text-[#111111]" role="status">
                  {status}
                </div>
              )}
            </form>
          </div>

          <div className="contact-anim space-y-8 lg:col-span-5">
            <div className="border border-neutral-200 bg-neutral-50 p-9">
              <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                Direct Contact
              </span>
              <h3 className="mb-6 text-3xl font-semibold">Parquet Flooring Wales</h3>

              <div className="space-y-6 text-sm">
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">Service Area</div>
                  <p>Cardiff, Swansea, Newport, Vale of Glamorgan &amp; Nationwide Wales</p>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">Telephone</div>
                  <p>+44 (0) 29 2000 0000</p>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">Email</div>
                  <p>info@parquetflooringwales.co.uk</p>
                </div>
                <div>
                  <div className="mb-1 text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">Opening Hours</div>
                  <p>Monday – Saturday: 8:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#0e0e0e] p-9 text-white">
              <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-400 uppercase">
                Free Home Visit
              </span>
              <h3 className="mb-3 text-2xl font-semibold">Complimentary Sample Viewing</h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                We bring oak, walnut, and smoked parquet samples directly to your home so you can compare tones in your natural daylight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Happens Next */}
      <section className="bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="mb-2 inline-block text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
              What Happens Next
            </span>
            <h2 className="text-4xl font-semibold">From Enquiry to Installation</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "24-Hour Response", desc: "We review your project details and arrange a convenient survey time." },
              { step: "02", title: "On-Site Survey", desc: "We measure moisture levels, inspect subfloors, and show timber samples." },
              { step: "03", title: "Itemized Quote", desc: "You receive a clear, fixed-price quotation with zero hidden extras." },
            ].map((item) => (
              <div key={item.step} className="border border-neutral-200 bg-white p-8">
                <span className="font-serif text-3xl font-semibold text-neutral-400">{item.step}</span>
                <h3 className="mt-3 mb-2 text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
