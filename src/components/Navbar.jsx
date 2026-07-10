import { useState } from "react"
import { Link } from "react-router-dom"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink-600/10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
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
          className="hidden md:inline-flex items-center rounded-full bg-teal-500 text-cream text-sm font-semibold px-5 py-2.5 hover:bg-teal-600 transition-colors"
        >
          Sign In
        </Link>

        {/* Hamburger toggle — mobile only */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-ink-600/5 transition-colors"
        >
          <span className="relative w-5 h-4">
            <span
              className={`absolute left-0 top-0 w-5 h-0.5 bg-ink-700 rounded-full transition-all duration-300 ${
                open ? "top-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] w-5 h-0.5 bg-ink-700 rounded-full transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] w-5 h-0.5 bg-ink-700 rounded-full transition-all duration-300 ${
                open ? "top-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-6 pb-6 pt-2 flex flex-col gap-1 border-t border-ink-600/10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-ink-600 hover:text-teal-500 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <Link
              to="/sign-in"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-full rounded-full bg-teal-500 text-cream text-sm font-semibold px-5 py-3 hover:bg-teal-600 transition-colors"
            >
              Sign In
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar