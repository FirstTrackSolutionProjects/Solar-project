import { heroImage } from "../assets/asset.js"

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* signature sun-arc motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-sun-100/70 animate-sun-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-72 h-72 rounded-full border border-sun-300/60"
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-5">
            Solar Project · New Business Proposal
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-ink-700 leading-[1.12] mb-6">
            On-Grid &amp; Hybrid Solar Solutions for Homes in Odisha
          </h1>
          <p className="text-ink-400 text-lg mb-8 max-w-md">
            Empowering minds. Enhancing skills. Building futures.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#pricing"
              className="inline-flex items-center rounded-full bg-coral-500 text-cream font-semibold px-6 py-3 hover:bg-coral-600 transition-colors"
            >
              See Pricing
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-ink-600/20 text-ink-600 font-semibold px-6 py-3 hover:border-teal-500 hover:text-teal-500 transition-colors"
            >
              Talk to Us
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-x-6 gap-y-2 text-sm text-ink-400">
            <span>www.firsttracksolutiontechnologies.com</span>
            <span className="hidden sm:inline">|</span>
            <span>contact@firsttracksolutiontechnologies.com</span>
            <span className="hidden sm:inline">|</span>
            <span>+91 82407 42313</span>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="absolute -inset-4 rounded-[2rem] bg-teal-500/10 -z-10" />
          <img
            src={heroImage}
            alt="Rooftop solar panel installation on a home"
            className="w-full h-80 md:h-[420px] object-cover rounded-3xl shadow-xl shadow-ink-700/10"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
