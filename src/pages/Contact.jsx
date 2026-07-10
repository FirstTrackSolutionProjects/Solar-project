import { useState } from "react"
import ContactCTA from "../components/ContactCTA.jsx"

const systemOptions = ["On-Grid System", "Hybrid System", "Not sure yet"]

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sun-100/60"
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-24">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-5">
            Contact
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-ink-700 leading-[1.12] mb-6 max-w-2xl">
            Get in Touch
          </h1>
          <p className="text-ink-400 text-lg max-w-xl">
            Tell us a little about your home and power needs, and our team will get back
            to you with a free consultation.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-5">
                  <svg viewBox="0 0 20 20" className="w-6 h-6 text-teal-600" fill="none">
                    <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-700 mb-2">
                  Thanks — we've got it!
                </h3>
                <p className="text-sm text-ink-400 max-w-sm mx-auto">
                  Someone from our team will reach out shortly to schedule your free
                  consultation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-ink-600 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-ink-600/15 bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink-600 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91"
                      className="w-full rounded-lg border border-ink-600/15 bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-ink-600/15 bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1.5">
                    Interested In
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {systemOptions.map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2 text-sm text-ink-500 border border-ink-600/15 rounded-full px-4 py-2 cursor-pointer has-[:checked]:border-teal-500 has-[:checked]:text-teal-600 has-[:checked]:bg-teal-50"
                      >
                        <input type="radio" name="system" value={opt} className="accent-teal-500" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your home, roof size, or any questions you have"
                    className="w-full rounded-lg border border-ink-600/15 bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none focus:border-teal-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center rounded-full bg-coral-500 text-cream font-semibold px-6 py-3 hover:bg-coral-600 transition-colors"
                >
                  Request Free Consultation
                </button>
              </form>
            )}
          </div>

          <div className="rounded-2xl bg-teal-700/[0.04] border border-ink-600/10 p-6 md:p-8">
            <h3 className="font-display text-lg font-semibold text-ink-700 mb-4">
              What Happens Next
            </h3>
            <ol className="space-y-4">
              {[
                "We review your details and give you a call within 1 business day.",
                "A technician assesses your roof and daily usage, either on-site or over a call.",
                "You receive a clear quotation covering subsidy, loan, and effective cost.",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-500 text-cream text-xs font-semibold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-sm text-ink-500 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}

export default Contact