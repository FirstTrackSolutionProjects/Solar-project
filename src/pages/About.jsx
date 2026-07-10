import { Link } from "react-router-dom"
import { aboutImage } from "../assets/asset.js"

const values = [
  {
    title: "Reliability",
    desc: "Every system is built on tier-1 components and installed by trained technicians, so it keeps performing for decades, not just years.",
  },
  {
    title: "Affordability",
    desc: "We structure every quotation around government subsidy and loan eligibility, so going solar doesn't mean a large upfront burden.",
  },
  {
    title: "Transparency",
    desc: "Quotation, subsidy, loan amount, and effective out-of-pocket cost are laid out clearly before you commit to anything.",
  },
]

const highlights = [
  { stat: "25 Yrs", label: "Panel warranty coverage" },
  { stat: "300 Units", label: "Free electricity every month" },
  { stat: "3 KW", label: "Standard On-Grid & Hybrid capacity" },
  { stat: "4 Brands", label: "Adani · Tata · UTL · Luminous" },
]

function About() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sun-100/60"
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-5">
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-semibold text-ink-700 leading-[1.12] mb-6">
              Making Solar Simple for Homes in Odisha
            </h1>
            <p className="text-ink-400 text-lg leading-relaxed max-w-md">
              First Track Solution Technologies Pvt. Ltd. was built around a simple idea:
              switching to solar shouldn't require homeowners to navigate subsidy paperwork,
              loan eligibility, and installation logistics on their own. We handle the
              complexity so families can focus on the outcome — lower bills and reliable power.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-teal-500/10 -z-10" />
            <img
              src={aboutImage}
              alt="Solar engineer inspecting rooftop panels"
              className="w-full h-80 md:h-[420px] object-cover rounded-3xl shadow-xl shadow-ink-700/10"
            />
          </div>
        </div>
      </section>

      {/* Mission / Values */}
      <section className="bg-teal-700/[0.03]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
            What We Stand For
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 max-w-2xl mb-14">
            Empowering Minds. Enhancing Skills. Building Futures.
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-cream rounded-2xl p-6 border border-ink-600/10 hover:border-teal-400/40 hover:shadow-lg hover:shadow-ink-700/5 transition-all"
              >
                <h3 className="font-display text-lg font-semibold text-ink-700 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-ink-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-2xl border border-ink-600/10 p-6 text-center">
              <p className="font-display text-3xl font-semibold text-teal-600 mb-1">{h.stat}</p>
              <p className="text-sm text-ink-400">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-3xl bg-ink-700 text-cream px-8 py-14 md:px-16 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-2">
              Curious how solar works for your home?
            </h2>
            <p className="text-cream/70">
              Talk to our team about On-Grid and Hybrid options built for Odisha.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-coral-500 text-cream font-semibold px-6 py-3 hover:bg-coral-600 transition-colors whitespace-nowrap"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  )
}

export default About