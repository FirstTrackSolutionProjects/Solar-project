const features = [
  {
    title: "Government-Backed Subsidy",
    desc: "Substantial subsidy support brings down the effective cost of solar installation for every household.",
    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 8.4-7 9.5-4-1.1-7-5-7-9.5V6l7-3z" />
    ),
  },
  {
    title: "Lower Monthly Bills",
    desc: "300 units of free electricity every month once the system is installed and commissioned.",
    icon: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
  },
  {
    title: "Long-Term Protection",
    desc: "Up to 25 years of panel warranty and full-setup insurance for complete peace of mind.",
    icon: (
      <path d="M12 3l7 3v5c0 4.5-3 8.4-7 9.5-4-1.1-7-5-7-9.5V6l7-3zm-1 12l5-5-1.4-1.4L11 12.2l-2.1-2.1L7.5 11.5 11 15z" />
    ),
  },
  {
    title: "Trusted Brand Partners",
    desc: "Only top-tier panel brands — Adani, Tata, UTL, and Luminous — are used in every installation.",
    icon: <path d="M12 2l2.4 4.9L20 8l-4 3.9.9 5.6L12 15l-4.9 2.5.9-5.6L4 8l5.6-1.1L12 2z" />,
  },
]

function AboutOpportunity() {
  return (
    <section id="opportunity" className="bg-teal-700/[0.03]">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
          About The Opportunity
        </span>
        <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 max-w-2xl mb-14">
          Bringing Clean, Reliable Solar Power to Odisha
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-cream rounded-2xl p-6 border border-ink-600/10 hover:border-teal-400/40 hover:shadow-lg hover:shadow-ink-700/5 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-sun-100 flex items-center justify-center mb-5">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-sun-600">
                  {f.icon}
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink-700 mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutOpportunity
