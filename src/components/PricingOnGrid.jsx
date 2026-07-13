import { Link } from "react-router-dom"

const rows = [
  { label: "Quotation Value", amount: "₹2,10,000" },
  { label: "Loan Amount", amount: "₹1,98,000" },
  { label: "Subsidy", amount: "₹1,38,000" },
  { label: "Remaining Loan (after subsidy)", amount: "₹60,000" },
]

function PricingOnGrid() {
  return (
    <section id="pricing" className="bg-teal-700/[0.03]">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
          Pricing Breakdown
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-10">
          On-Grid Solar System — 3 KW
        </h2>

        <div className="grid md:grid-cols-[1fr_280px] gap-6 items-start">
          <div className="bg-cream rounded-2xl border border-ink-600/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-ink-400 border-b border-ink-600/10">
                  <th className="font-medium py-3 px-6">Item</th>
                  <th className="font-medium py-3 px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-b border-ink-600/5 last:border-0">
                    <td className="py-3.5 px-6 text-ink-500">{r.label}</td>
                    <td className="py-3.5 px-6 text-right font-semibold text-ink-700">
                      {r.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-ink-700 text-cream rounded-2xl p-6 text-center flex flex-col">
            <p className="text-xs uppercase tracking-wide text-cream/60 mb-2">
              Effective Out-of-Pocket Loan
            </p>
            <p className="font-display text-3xl font-semibold text-sun-400 mb-2">₹60,000</p>
            <p className="text-xs text-cream/60 mb-6">after subsidy adjustment on loan</p>
            <Link
              to="/apply"
              className="mt-auto inline-flex items-center justify-center rounded-full bg-coral-500 text-cream text-sm font-semibold px-5 py-3 hover:bg-coral-600 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>

        <p className="mt-6 text-sm text-ink-400 italic">
          Note: Power supply switches off during grid outages, as this system operates without battery backup.
        </p>
      </div>
    </section>
  )
}

export default PricingOnGrid