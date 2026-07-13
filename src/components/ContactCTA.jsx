import { contactImage } from "../assets/asset.js"

const contacts = [
  { label: "Website", value: "firsttracksolarenergy.in", href: "https://firsttracksolarenergy.in" },
  { label: "Email", value: "contact@firsttracksolarenergy.in", href: "mailto:contact@firsttracksolarenergy.in" },
  { label: "WhatsApp", value: "+91 90401 70727", href: "https://wa.me/919040170727" },
  { label: "Mobile", value: "+91 82407 42313", href: "tel:+918240742313" },
]

function ContactCTA() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
      <div className="relative overflow-hidden rounded-3xl bg-ink-700 text-cream">
        <img
          src={contactImage}
          alt="Solar panels on a residential rooftop"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <div className="relative px-6 py-12 sm:px-8 sm:py-16 md:px-16 md:py-20 grid md:grid-cols-2 gap-10 md:gap-12">
          <div className="min-w-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 leading-tight">
              Let's Power Your Home with Solar
            </h2>
            <p className="text-cream/70 mb-8 text-sm sm:text-base">
              Get in touch with First Track Solution Technologies Pvt. Ltd. today.
            </p>
            
             <a href="mailto:contact@firsttracksolutiontechnologies.com"
              className="inline-flex items-center justify-center text-center rounded-full bg-coral-500 text-cream font-semibold px-6 py-3 hover:bg-coral-600 transition-colors w-full sm:w-auto">
              Request a Free Consultation
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 min-w-0">
            {contacts.map((c) => (
              
                <a key={c.label}
                href={c.href}
                className="block min-w-0 rounded-xl bg-cream/5 border border-cream/10 p-5 hover:bg-cream/10 transition-colors"
              >
                <p className="text-xs uppercase tracking-wide text-sun-400 font-semibold mb-1.5">
                  {c.label}
                </p>
                <p className="text-sm text-cream break-all">{c.value}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA