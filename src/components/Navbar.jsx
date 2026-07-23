import { useState } from "react"
import { href, Link } from "react-router-dom"
import { logoImage } from "../assets/asset"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
   { label: "Career", href: "/career" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  {label: "Apply Now", href: "/apply", button:true}
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-ink-600/10">
      <nav className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img
    src={logoImage}
    alt="First Track Solar Energy"
    className="w-12 h-12 object-contain brightness-145 contrast-110"
/>
          <span className="font-display text-lg font-semibold tracking-tight">
            First Track <span className="text-coral-600">Solar Energy</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-500">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link to={link.href}  onClick={() => setOpen(false)}
        className={
          link.button
            ? "block w-full text-center rounded-lg bg-coral-500 text-white font-semibold py-3 px-5 hover:bg-coral-600 transition-colors"
            : "block py-3 text-base font-medium text-ink-600 hover:text-teal-500 transition-colors"
        }
      >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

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
        <ul className="px-6 pb-6 pt-2 flex flex-col gap-2 border-t border-ink-600/10">
  {navLinks.map((link) => (
    <li key={link.href}>
      <Link
        to={link.href}
        onClick={() => setOpen(false)}
        className={
          link.button
            ? "block w-full text-center rounded-lg bg-coral-500 text-white font-semibold py-3 hover:bg-coral-600 transition-colors"
            : "block py-3 text-base font-medium text-ink-600 hover:text-teal-500 transition-colors"
        }
      >
        {link.label}
      </Link>
    </li>
  ))}
</ul>
      </div>
    </header>
  )
}

export default Navbar