import { Link } from "react-router-dom"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund & Cancellation", href: "/refund-cancellation" },
  { label: "Privacy Policy", href: "/privacy-policy" },
]

function Footer() {
  return (
    <footer className="border-t border-ink-600/10">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">
        <div className="min-w-0">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center">
              <span className="w-3.5 h-3.5 rounded-full bg-sun-400" />
            </span>
            <span className="font-display text-lg font-semibold text-ink-700">
              First Track Solar Energy
            </span>
          </Link>
          <p className="text-sm text-ink-400 max-w-sm leading-relaxed">
            Bringing clean, reliable On-Grid and Hybrid solar solutions to homes across
            Odisha — empowering minds, enhancing skills, and building futures through
            sustainable energy.
          </p>
        </div>

        <div className="md:justify-self-end">
          <p className="text-xs uppercase tracking-wide text-ink-400 font-semibold mb-4">
            Quick Links
          </p>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="text-sm text-ink-500 hover:text-teal-500 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:justify-self-end">
          <p className="text-xs uppercase tracking-wide text-ink-400 font-semibold mb-4">
            Legal
          </p>
          <ul className="space-y-3">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="text-sm text-ink-500 hover:text-teal-500 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-600/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} First Track Solar Energy
          </p>
          <p className="text-xs text-ink-400">
            Empowering minds. Enhancing skills. Building futures.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer