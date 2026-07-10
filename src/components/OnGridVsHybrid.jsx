function Bulb({ lit }) {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
      <path
        d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.45.9 1.15.9 1.9V16h5.4v-.3c0-.75.3-1.45.9-1.9A6 6 0 0 0 12 3z"
        stroke={lit ? "#E8A33D" : "currentColor"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={lit ? "#FDEFCB" : "none"}
      />
    </svg>
  )
}

function OnGridVsHybrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-4">
        Which One Is Right For You
      </span>
      <h2 className="text-3xl md:text-4xl font-semibold text-ink-700 mb-14 max-w-2xl">
        On-Grid vs. Hybrid — Key Difference
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-ink-600/10 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Bulb lit={false} />
            <span className="font-display font-semibold text-ink-700">On-Grid</span>
          </div>
          <p className="text-lg text-ink-600 mb-3">
            During a power cut, the light goes <span className="font-semibold">OFF</span>.
          </p>
          <p className="text-sm text-ink-400">
            No battery backup — the system works only in sync with the grid supply.
          </p>
        </div>

        <div className="rounded-2xl border border-sun-300/50 bg-sun-50/60 p-8">
          <div className="flex items-center gap-3 mb-6">
            <Bulb lit={true} />
            <span className="font-display font-semibold text-ink-700">Hybrid</span>
          </div>
          <p className="text-lg text-ink-600 mb-3">
            During a power cut, the light stays <span className="font-semibold text-teal-600">ON</span>.
          </p>
          <p className="text-sm text-ink-400">
            Supported by the Lithium battery, ensuring uninterrupted backup power.
          </p>
        </div>
      </div>
    </section>
  )
}

export default OnGridVsHybrid
