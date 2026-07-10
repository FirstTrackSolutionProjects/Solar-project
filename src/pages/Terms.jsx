const sections = [
  {
    title: "1. Agreement to Terms",
    body: "These Terms & Conditions govern the quotation, sale, and installation of solar energy systems by First Track Solution Technologies Pvt. Ltd. (\"we\", \"us\", \"the Company\") to residential customers in Odisha. By accepting a quotation or signing an installation agreement, you agree to be bound by these terms.",
  },
  {
    title: "2. Quotations & Pricing",
    body: "All quotations for On-Grid and Hybrid systems are valid for 15 days from the date of issue unless otherwise stated. Final pricing depends on site survey results, applicable government subsidy at the time of installation, and any structural or electrical work required beyond the standard scope.",
  },
  {
    title: "3. Subsidy & Loan Facilitation",
    body: "Where a government subsidy is referenced in a quotation, it is based on the scheme in effect at the time of quoting. Subsidy disbursement timelines and eligibility are determined by the relevant government authority, not by the Company. Loan facilitation, where offered, is subject to the lending partner's credit and eligibility criteria, including minimum ITR income requirements for Hybrid systems.",
  },
  {
    title: "4. Installation & Timelines",
    body: "Installation timelines communicated at the time of booking are estimates and may vary due to weather, site readiness, material availability, or delays in discom (electricity board) approvals for grid connection. We will communicate any material delay as soon as it is known.",
  },
  {
    title: "5. Customer Responsibilities",
    body: "The customer is responsible for ensuring roof access, structural suitability, and any permissions required from housing societies or local authorities. Any pre-existing roof damage identified during survey will be flagged before installation proceeds.",
  },
  {
    title: "6. Warranty",
    body: "Solar panels carry manufacturer warranty of up to 25 years as specified in the quotation. Lithium batteries used in Hybrid systems carry the guarantee and warranty terms stated at the time of sale. Warranty covers manufacturing defects and does not cover damage from misuse, unauthorized modification, or natural calamity.",
  },
  {
    title: "7. Payment Terms",
    body: "Payment schedules, including any down payment for Hybrid systems, are specified in the individual quotation. Full and final payment is due upon commissioning of the system unless a separate payment plan has been agreed in writing.",
  },
  {
    title: "8. Limitation of Liability",
    body: "The Company's liability for any claim arising from installation is limited to the repair, replacement, or refund of the specific defective component, as applicable under warranty. We are not liable for indirect losses, including loss of electricity savings due to grid outages or discom delays.",
  },
  {
    title: "9. Governing Law",
    body: "These terms are governed by the laws of India, and any disputes shall be subject to the jurisdiction of the courts in Odisha.",
  },
]

function Terms() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 md:py-20">
      <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
        Legal
      </span>
      <h1 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-3">
        Terms &amp; Conditions
      </h1>
      <p className="text-sm text-ink-400 mb-12">Last updated: July 2026</p>

      <div className="space-y-10">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="font-display text-lg font-semibold text-ink-700 mb-2">
              {s.title}
            </h2>
            <p className="text-sm text-ink-400 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-teal-700/[0.04] border border-ink-600/10 p-6">
        <p className="text-sm text-ink-500">
          Questions about these terms? Reach us at{" "}
          <a href="mailto:contact@firsttracksolutiontechnologies.com" className="text-teal-600 font-medium hover:underline">
            contact@firsttracksolutiontechnologies.com
          </a>
        </p>
      </div>
    </section>
  )
}

export default Terms