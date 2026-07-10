import { blogImage } from "../assets/asset.js"

const posts = [
  {
    category: "Subsidies",
    title: "Understanding India's Rooftop Solar Subsidy Scheme",
    desc: "A breakdown of how government subsidy is calculated and what it means for your final quotation.",
  },
  {
    category: "Comparison",
    title: "On-Grid vs. Hybrid: Which System Actually Fits Your Home?",
    desc: "The real difference isn't price — it's what happens to your power the moment the grid goes down.",
  },
  {
    category: "Getting Started",
    title: "5 Signs Your Home Is Ready for Solar",
    desc: "Roof direction, shading, and monthly usage all affect how quickly a system pays for itself.",
  },
  {
    category: "Net Metering",
    title: "How Net Metering Works in Odisha",
    desc: "What happens to the extra units your panels generate, and how they show up on your bill.",
  },
  {
    category: "Batteries",
    title: "Lithium vs. Lead-Acid: Choosing the Right Battery",
    desc: "Why Hybrid systems are built around Lithium, and what that means for backup life and warranty.",
  },
  {
    category: "Maintenance",
    title: "Keeping Panels Efficient Through the Monsoon",
    desc: "Simple upkeep steps that protect output and warranty coverage during Odisha's rainy months.",
  },
]

function Blog() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sun-100/60"
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-24">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-5">
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-ink-700 leading-[1.12] mb-6 max-w-2xl">
            Solar Insights &amp; Updates
          </h1>
          <p className="text-ink-400 text-lg max-w-xl">
            Practical, no-jargon guides on subsidies, system choice, and getting the most
            out of your solar installation.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-3xl overflow-hidden mb-12">
          <img
            src={blogImage}
            alt="Solar technicians installing rooftop panels"
            className="w-full h-56 md:h-72 object-cover"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.title}
              className="bg-cream rounded-2xl border border-ink-600/10 p-6 flex flex-col hover:border-teal-400/40 hover:shadow-lg hover:shadow-ink-700/5 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-teal-600 bg-teal-100 rounded-full px-3 py-1">
                  {post.category}
                </span>
                <span className="text-xs font-semibold text-sun-600 bg-sun-100 rounded-full px-3 py-1">
                  Coming Soon
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink-700 mb-2 leading-snug">
                {post.title}
              </h3>
              <p className="text-sm text-ink-400 leading-relaxed flex-1">{post.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default Blog