import { Link } from "react-router-dom"
import { logoImage} from "../assets/asset"

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
   { label: "Career", href: "/career" },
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
             <img
                src={logoImage}
                alt="First Track Solar Energy"
                className="w-12 h-12 object-contain brightness-145 contrast-110"
            />
            <span className="font-display text-lg font-semibold text-ink-700">
              First Track <span className="text-coral-600">Solar Energy</span>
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