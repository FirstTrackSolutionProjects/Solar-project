import { useState } from "react"
import indianStates from "../data/indianStates.js"

const inputClass =
  "w-full rounded-lg border border-ink-600/15 bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none focus:border-teal-400"

function Field({ label, children, span }) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold tracking-wide text-ink-600 uppercase mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}

function FileUpload({ label, hint }) {
  const [fileName, setFileName] = useState("")
  const inputId = `file-${label.replace(/\s+/g, "-").toLowerCase()}`

  return (
    <div>
      <label className="block text-xs font-semibold tracking-wide text-ink-600 uppercase mb-1.5">
        {label}
      </label>
      <label
        htmlFor={inputId}
        className="flex items-center gap-3 rounded-lg border border-dashed border-ink-600/20 bg-teal-700/[0.03] px-4 py-3 cursor-pointer hover:border-teal-400 transition-colors"
      >
        <span className="flex-shrink-0 w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-teal-600" fill="none">
            <path
              d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="text-sm text-ink-500 truncate">
          {fileName || "Click to upload a file"}
        </span>
        <input
          id={inputId}
          type="file"
          required
          className="hidden"
          onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
        />
      </label>
      <p className="mt-1 text-xs text-ink-400">{hint}</p>
    </div>
  )
}

function SectionHeader({ step, title }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-8 h-8 rounded-full bg-teal-500 text-cream text-xs font-semibold flex items-center justify-center flex-shrink-0">
        {step}
      </span>
      <h2 className="font-display text-lg font-semibold text-ink-700">{title}</h2>
    </div>
  )
}

function Apply() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (submitted) {
    return (
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
          <svg viewBox="0 0 20 20" className="w-7 h-7 text-teal-600" fill="none">
            <path d="M4 10.5l3.5 3.5L16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="text-3xl font-semibold text-ink-700 mb-3">Application Received</h1>
        <p className="text-ink-400 leading-relaxed max-w-md mx-auto">
          Thank you for applying with First Track Solution Technologies. Our team will
          verify your documents and reach out to schedule your site survey.
        </p>
      </section>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sun-100/60"
        />
        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-10 md:pt-20">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-teal-500 uppercase mb-5">
            Solar Application
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-ink-700 leading-[1.12] mb-5">
            Apply for Your Solar System
          </h1>
          <p className="text-ink-400 text-lg max-w-xl">
            Fill in your details below and upload the required documents. Fields marked
            with * are mandatory.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <form onSubmit={handleSubmit} className="space-y-14">
          {/* System Type */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="1" title="Choose Your Solar System" />
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex-1 flex items-center gap-3 rounded-xl border border-ink-600/15 px-5 py-4 cursor-pointer has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 transition-colors">
                <input type="radio" name="systemType" value="On-Grid" required className="accent-teal-500" />
                <span>
                  <span className="block text-sm font-semibold text-ink-700">On-Grid System</span>
                  <span className="block text-xs text-ink-400">Most cost-effective, no battery backup</span>
                </span>
              </label>
              <label className="flex-1 flex items-center gap-3 rounded-xl border border-ink-600/15 px-5 py-4 cursor-pointer has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 transition-colors">
                <input type="radio" name="systemType" value="Hybrid" required className="accent-teal-500" />
                <span>
                  <span className="block text-sm font-semibold text-ink-700">Hybrid System</span>
                  <span className="block text-xs text-ink-400">Lithium battery backup during outages</span>
                </span>
              </label>
            </div>
          </div>

          {/* Personal Details */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="2" title="Personal Details" />
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Consumer Full Name *">
                <input type="text" required placeholder="Full name" className={inputClass} />
              </Field>
              <Field label="Consumer Mobile Number *">
                <input type="tel" required placeholder="+91" className={inputClass} />
              </Field>
              <Field label="Gender *">
                <select required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Date of Birth *">
                <input type="date" required className={inputClass} />
              </Field>
              <Field label="Consumer E-mail ID *" span>
                <input type="email" required placeholder="you@example.com" className={inputClass} />
              </Field>
            </div>
          </div>

          {/* Address Details */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="3" title="Address Details" />
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="State Name *">
                <select required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select state</option>
                  {indianStates.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </Field>
              <Field label="District Name *">
                <input type="text" required placeholder="Enter district" className={inputClass} />
              </Field>
              <Field label="Block Name *">
                <input type="text" required placeholder="Block name" className={inputClass} />
              </Field>
              <Field label="Gram Panchayat Name *">
                <input type="text" required placeholder="Gram Panchayat" className={inputClass} />
              </Field>
              <Field label="Building Name / Plot No *">
                <input type="text" required placeholder="Building name or plot number" className={inputClass} />
              </Field>
              <Field label="Village Name *">
                <input type="text" required placeholder="Village name" className={inputClass} />
              </Field>
              <Field label="Post Office Name *">
                <input type="text" required placeholder="Post office name" className={inputClass} />
              </Field>
              <Field label="PIN Code *">
                <input type="text" required inputMode="numeric" maxLength={6} placeholder="6-digit PIN code" className={inputClass} />
              </Field>
              <Field label="Land Mark *" span>
                <input type="text" required placeholder="Nearby landmark" className={inputClass} />
              </Field>
            </div>
          </div>

          {/* Identity Documents */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="4" title="Identity Documents" />
            <div className="grid sm:grid-cols-2 gap-5">
              <FileUpload
                label="Consumer Aadhar Card Photo (Front & Back) *"
                hint="Upload 1 file: PDF, document, image or video. Max 10 MB."
              />
              <FileUpload
                label="Consumer PAN Card Photo *"
                hint="Upload 1 file: PDF, document or image. Max 10 MB."
              />
              <FileUpload
                label="Consumer Photo *"
                hint="Upload 1 file: PDF, image or spreadsheet. Max 10 MB."
              />
              <FileUpload
                label="Consumer Signature *"
                hint="Upload 1 file: PDF, document or image. Max 10 MB."
              />
            </div>
          </div>

          {/* Electricity Connection */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="5" title="Electricity Connection Details" />
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <Field label="Consumer Electric Number *">
                <input type="text" required placeholder="Electric consumer number" className={inputClass} />
              </Field>
              <Field label="Sub Div *">
                <input type="text" required placeholder="Sub division" className={inputClass} />
              </Field>
              <Field label="Sec ESO *">
                <input type="text" required placeholder="Sec ESO" className={inputClass} />
              </Field>
            </div>
            <FileUpload
              label="Consumer Electric Photos *"
              hint="Upload 1 file: document or image. Max 10 MB."
            />
          </div>

          {/* Bank Details */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="6" title="Bank Details" />
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <Field label="Bank Name *">
                <input type="text" required placeholder="Bank name" className={inputClass} />
              </Field>
              <Field label="Consumer Bank Account Number *">
                <input type="text" required placeholder="Account number" className={inputClass} />
              </Field>
              <Field label="IFSC Code *" span>
                <input type="text" required placeholder="IFSC code" className={inputClass} />
              </Field>
            </div>
            <FileUpload
              label="Consumer Bank Passbook / Cancelled Cheque Photo *"
              hint="Upload 1 file: PDF, document or image. Max 10 MB."
            />
          </div>

          {/* Site Documentation */}
          <div className="rounded-2xl border border-ink-600/10 p-6 md:p-8">
            <SectionHeader step="7" title="Site Documentation" />
            <FileUpload
              label="GPS Photo with Rooftop *"
              hint="Upload 1 file: PDF, document or image. Max 10 MB."
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center rounded-full bg-coral-500 text-cream font-semibold px-8 py-3.5 hover:bg-coral-600 transition-colors"
            >
              Submit Application
            </button>
          </div>
        </form>
      </section>
    </>
  )
}

export default Apply