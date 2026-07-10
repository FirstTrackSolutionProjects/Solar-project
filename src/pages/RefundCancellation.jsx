const sections = [
  {
    title: "1. Booking Cancellation",
    body: "Customers may cancel their booking free of charge at any time before the site survey is conducted. Once a site survey has taken place, a nominal survey fee (communicated at the time of booking, if applicable) may be deducted from any refund.",
  },
  {
    title: "2. Cancellation After Down Payment",
    body: "For Hybrid systems where a down payment has been made, cancellation before material procurement will be refunded in full, less any bank or payment gateway charges. Once materials (panels, batteries, structure) have been procured or dispatched for your specific installation, the down payment becomes non-refundable, as these are ordered based on your confirmed specifications.",
  },
  {
    title: "3. Cancellation After Installation Has Begun",
    body: "Once installation work has commenced on-site, cancellation is not eligible for a refund on work completed or materials already installed. Any uninstalled materials will be adjusted against the final invoice.",
  },
  {
    title: "4. Subsidy-Linked Refunds",
    body: "If a government subsidy application is rejected due to eligibility reasons outside the Company's control, the customer remains responsible for the subsidy-adjusted amount as per the original quotation. We will assist in reapplying or appealing where possible.",
  },
  {
    title: "5. Loan-Linked Cancellations",
    body: "If financing is declined by the lending partner after booking, the customer may cancel without penalty, provided no materials have been procured for the installation. Any processing fees charged directly by the lender are non-refundable by the Company.",
  },
  {
    title: "6. Refund Timelines",
    body: "Approved refunds are processed within 7–10 business days to the original mode of payment.",
  },
  {
    title: "7. Warranty Claims Are Not Cancellations",
    body: "This policy covers cancellation of a booking or order. Issues with an already-commissioned system are handled under the warranty terms in our Terms & Conditions, not under this refund policy.",
  },
]

function RefundCancellation() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 md:py-20">
      <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
        Legal
      </span>
      <h1 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-3">
        Refund &amp; Cancellation Policy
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
          To request a cancellation or refund, contact us at{" "}
          <a href="mailto:contact@firsttracksolutiontechnologies.com" className="text-teal-600 font-medium hover:underline">
            contact@firsttracksolutiontechnologies.com
          </a>{" "}
          or call{" "}
          <a href="tel:+918240742313" className="text-teal-600 font-medium hover:underline">
            +91 82407 42313
          </a>.
        </p>
      </div>
    </section>
  )
}

export default RefundCancellation