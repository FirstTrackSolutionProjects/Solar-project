import { Link } from "react-router-dom"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink-600/10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center">
            <span className="w-3.5 h-3.5 rounded-full bg-sun-400" />
          </span>
          <span className="font-display text-lg font-semibold text-ink-700 tracking-tight">
            First Track Solution
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-500">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link to={link.href} className="hover:text-teal-500 transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          to="/sign-in"
          className="hidden sm:inline-flex items-center rounded-full bg-teal-500 text-cream text-sm font-semibold px-5 py-2.5 hover:bg-teal-600 transition-colors"
        >
          Sign In
        </Link>
      </nav>
    </header>
  )
}

export default Navbar