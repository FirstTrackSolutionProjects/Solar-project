import { solutionsImage } from "../assets/asset.js"

const onGridPoints = [
  "Directly connected to the grid — most cost-effective option",
  "Ideal for daytime usage and lowering monthly bills",
  "Power supply switches off during grid outages",
]

const hybridPoints = [
  "Backed by a Lithium battery for uninterrupted backup",
  "Power stays on during grid outages / load-shedding",
  "Loan needs minimum ITR filing of ₹3.0 Lac",
]

function Check({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={`w-4 h-4 flex-shrink-0 ${className}`} fill="none">
      <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OurSolutions() {
  return (
    <section id="solutions" className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-14">
        <div>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
            Our Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 leading-tight">
            Two Solar Solutions, Built for Every Need
          </h2>
        </div>
        <img
          src={solutionsImage}
          alt="Technician inspecting rooftop solar panels"
          className="w-full h-56 md:h-64 object-cover rounded-2xl shadow-lg shadow-ink-700/10"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* On-Grid */}
        <div className="rounded-2xl border border-ink-600/10 bg-cream p-8 flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display text-xl font-semibold text-ink-700">On-Grid System</h3>
            <span className="text-xs font-semibold text-teal-600 bg-teal-100 rounded-full px-3 py-1">
              3 KW
            </span>
          </div>
          <ul className="mt-6 space-y-3 flex-1">
            {onGridPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-ink-400">
                <Check className="text-teal-500 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-ink-600/10 flex items-baseline justify-between text-sm">
            <span className="text-ink-400">Quotation: <span className="font-semibold text-ink-700">₹2.10 Lac</span></span>
            <span className="text-ink-400">Loan: <span className="font-semibold text-ink-700">₹1,98,000</span></span>
          </div>
        </div>

        {/* Hybrid */}
        <div className="rounded-2xl bg-ink-700 text-cream p-8 flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-display text-xl font-semibold">Hybrid System</h3>
            <span className="text-xs font-semibold text-ink-700 bg-sun-400 rounded-full px-3 py-1">
              3 KW
            </span>
          </div>
          <ul className="mt-6 space-y-3 flex-1">
            {hybridPoints.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-cream/80">
                <Check className="text-sun-400 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-cream/15 flex items-baseline justify-between text-sm">
            <span className="text-cream/70">Quotation: <span className="font-semibold text-cream">₹3.20 Lac</span></span>
            <span className="text-cream/70">Loan: <span className="font-semibold text-cream">₹1,98,000</span></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurSolutions
