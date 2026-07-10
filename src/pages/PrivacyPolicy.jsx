const sections = [
  {
    title: "1. Information We Collect",
    body: "When you request a quotation, book a consultation, or fill out a form on this website, we collect information such as your name, phone number, email address, home address, and details relevant to your solar requirement (e.g. roof size, monthly electricity usage).",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to prepare quotations, schedule site surveys, process subsidy and loan applications on your behalf, communicate installation updates, and provide after-sales support. We do not use your data for purposes unrelated to your solar installation without your consent.",
  },
  {
    title: "3. Sharing With Third Parties",
    body: "We may share necessary details with government subsidy portals, lending partners (for loan facilitation), and logistics partners solely for the purpose of completing your installation. We do not sell your personal information to advertisers or unrelated third parties.",
  },
  {
    title: "4. Data Retention",
    body: "We retain customer information for as long as necessary to provide installation, warranty, and after-sales services, and as required to comply with applicable tax and regulatory record-keeping obligations.",
  },
  {
    title: "5. Cookies & Website Analytics",
    body: "This website may use basic cookies and analytics tools to understand how visitors use our pages, so we can improve content and navigation. This data is aggregated and not used to personally identify individual visitors.",
  },
  {
    title: "6. Data Security",
    body: "We take reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, or disclosure. No method of transmission over the internet is 100% secure, and we encourage you to share sensitive documents only through verified channels.",
  },
  {
    title: "7. Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information held by us, subject to any legal or contractual obligations that require us to retain certain records (such as active warranty or loan documentation).",
  },
  {
    title: "8. Changes to This Policy",
    body: "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The \"Last updated\" date at the top of this page will reflect the most recent revision.",
  },
]

function PrivacyPolicy() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16 md:py-20">
      <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
        Legal
      </span>
      <h1 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-3">
        Privacy Policy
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
          For privacy-related requests, contact us at{" "}
          <a href="mailto:contact@firsttracksolutiontechnologies.com" className="text-teal-600 font-medium hover:underline">
            contact@firsttracksolutiontechnologies.com
          </a>
        </p>
      </div>
    </section>
  )
}

export default PrivacyPolicy