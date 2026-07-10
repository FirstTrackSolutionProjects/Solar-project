import { contactImage } from "../assets/asset.js"

const contacts = [
  { label: "Website", value: "firsttracksolutiontechnologies.com", href: "https://firsttracksolutiontechnologies.com" },
  { label: "Email", value: "contact@firsttracksolutiontechnologies.com", href: "mailto:contact@firsttracksolutiontechnologies.com" },
  { label: "WhatsApp", value: "+91 90401 70727", href: "https://wa.me/919040170727" },
  { label: "Mobile", value: "+91 82407 42313", href: "tel:+918240742313" },
]

function ContactCTA() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-ink-700 text-cream">
        <img
          src={contactImage}
          alt="Solar panels on a residential rooftop"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="relative px-8 py-16 md:px-16 md:py-20 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Let's Power Your Home with Solar
            </h2>
            <p className="text-cream/70 mb-8">
              Get in touch with First Track Solution Technologies Pvt. Ltd. today.
            </p>
            <a
              href="mailto:contact@firsttracksolutiontechnologies.com"
              className="inline-flex items-center rounded-full bg-coral-500 text-cream font-semibold px-6 py-3 hover:bg-coral-600 transition-colors"
            >
              Request a Free Consultation
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="block rounded-xl bg-cream/5 border border-cream/10 p-5 hover:bg-cream/10 transition-colors"
              >
                <p className="text-xs uppercase tracking-wide text-sun-400 font-semibold mb-1.5">
                  {c.label}
                </p>
                <p className="text-sm text-cream break-words">{c.value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
