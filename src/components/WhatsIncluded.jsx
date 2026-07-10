const items = [
  {
    title: "Lithium Battery",
    desc: "6000-cell capacity  ·  5-year guarantee  ·  10-year warranty",
  },
  {
    title: "Free Electricity",
    desc: "300 units of free bill usage every month",
  },
  {
    title: "Full-Setup Insurance",
    desc: "Complete system covered for 1 full year",
  },
  {
    title: "Solar Panel Warranty",
    desc: "Industry-leading 25-year warranty coverage",
  },
  {
    title: "Panel Brands",
    desc: "Adani  ·  Tata  ·  UTL  ·  Luminous",
  },
  {
    title: "Panel Structure",
    desc: "Fabricated and supplied by JWS Company",
  },
]

function WhatsIncluded() {
  return (
    <section id="included" className="max-w-6xl mx-auto px-6 py-20">
      <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
        What's Included
      </span>
      <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-14 max-w-2xl">
        Features, Warranties &amp; Coverage
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="rounded-2xl bg-cream border border-ink-600/10 p-6 hover:border-teal-400/40 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-500 text-cream text-xs font-semibold mb-5">
              {i + 1}
            </span>
            <h3 className="font-display text-lg font-semibold text-ink-700 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-ink-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhatsIncluded
