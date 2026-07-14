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
             First Track Solar Energy is the renewable energy division of First Track Solution Technologies Pvt. Ltd. (FTST), dedicated to delivering reliable and affordable solar solutions for homes and businesses. We simplify every step of the solar journey by handling system design, subsidy assistance, financing guidance, installation, and ongoing support. Our goal is to make clean energy accessible, helping customers reduce electricity costs while contributing to a more sustainable future.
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

      {/* PM Surya Ghar Scheme */}
      <section id="pm-surya-ghar" className="max-w-6xl mx-auto px-6 py-20">
        <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
          Government Scheme
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 max-w-2xl mb-6">
          PM Surya Ghar: Muft Bijli Yojana
        </h2>
        <p className="text-ink-400 leading-relaxed max-w-2xl mb-12">
          PM Surya Ghar: Muft Bijli Yojana is a Government of India scheme launched in 2024
          to promote rooftop solar systems for households across India. Its main aim is to
          provide free electricity — up to 300 units per month — by encouraging people to
          install solar panels on their homes.
        </p>

        {/* Launch details */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          <div className="rounded-2xl border border-ink-600/10 p-6 text-center">
            <p className="font-display text-2xl font-semibold text-teal-600 mb-1">Feb 2024</p>
            <p className="text-sm text-ink-400">Launched by the Government of India</p>
          </div>
          <div className="rounded-2xl border border-ink-600/10 p-6 text-center">
            <p className="font-display text-2xl font-semibold text-teal-600 mb-1">₹75,000 Cr</p>
            <p className="text-sm text-ink-400">Total budget allocation</p>
          </div>
          <div className="rounded-2xl border border-ink-600/10 p-6 text-center">
            <p className="font-display text-2xl font-semibold text-teal-600 mb-1">1 Crore</p>
            <p className="text-sm text-ink-400">Target households (10 million)</p>
          </div>
        </div>

        {/* Objectives + Eligibility */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-2xl bg-teal-700/[0.03] p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold text-ink-700 mb-5">
              Main Objectives
            </h3>
            <ul className="space-y-3">
              {[
                "Provide up to 300 units of free electricity per month",
                "Promote rooftop solar systems in residential homes",
                "Reduce dependence on conventional electricity",
                "Support India's renewable energy goals",
                "Create employment in the solar sector",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-500">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 text-teal-500 mt-0.5" fill="none">
                    <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-sun-50/60 border border-sun-300/40 p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold text-ink-700 mb-5">
              Eligibility Criteria
            </h3>
            <ul className="space-y-3">
              {[
                "Indian citizen",
                "Own house with suitable rooftop",
                "Valid electricity connection",
                "Not previously availed a similar central subsidy",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-500">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 text-sun-600 mt-0.5" fill="none">
                    <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Subsidy structure */}
        <div className="mb-16">
          <h3 className="font-display text-lg font-semibold text-ink-700 mb-5">
            Subsidy Structure
          </h3>
          <div className="bg-cream rounded-2xl border border-ink-600/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink-400 border-b border-ink-600/10">
                  <th className="font-medium py-3 px-6">System Capacity</th>
                  <th className="font-medium py-3 px-6 text-right">Subsidy Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { capacity: "1 KW", amount: "₹550,00 Per KW" },
                  { capacity: "2 KW", amount: "₹1100,00 Per KW" },
                  { capacity: "3 KW", amount: "₹1380,00 Per KW" },
                ].map((r) => (
                  <tr key={r.capacity} className="border-b border-ink-600/5 last:border-0">
                    <td className="py-3.5 px-6 text-ink-500">{r.capacity}</td>
                    <td className="py-3.5 px-6 text-right font-semibold text-ink-700">
                      {r.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-400 italic">
            Subsidy is transferred directly to the beneficiary's bank account (DBT).
          </p>
        </div>

        {/* How it works */}
        <div className="mb-16">
          <h3 className="font-display text-lg font-semibold text-ink-700 mb-6">
            How It Works
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Consumer applies online on the national portal",
              "DISCOM approves feasibility",
              "Consumer installs rooftop solar through a registered vendor",
              "Net meter installation",
              "Inspection and commissioning",
              "Subsidy credited to bank account",
            ].map((step, i) => (
              <div key={step} className="rounded-2xl border border-ink-600/10 p-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-500 text-cream text-xs font-semibold mb-4">
                  {i + 1}
                </span>
                <p className="text-sm text-ink-500 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits + National impact */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-ink-700 text-cream p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold mb-5">
              Benefits to Households
            </h3>
            <ul className="space-y-3">
              {[
                "Major reduction in electricity bill",
                "Possible zero bill for small families",
                "Extra income by selling surplus power",
                "20–25 years system life",
                "Low maintenance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-cream/80">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 text-sun-400 mt-0.5" fill="none">
                    <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold text-ink-700 mb-5">
              National Impact
            </h3>
            <ul className="space-y-3">
              {[
                "Promotes clean energy transition",
                "Reduces carbon emissions",
                "Boosts \u201cMake in India\u201d solar manufacturing",
                "Generates jobs in installation & maintenance",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-500">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 text-teal-500 mt-0.5" fill="none">
                    <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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