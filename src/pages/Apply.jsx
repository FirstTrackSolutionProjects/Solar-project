import { useState } from "react"
import indianStates from "../data/indianStates.js"
import { SOLAR_PLANS_ENUM } from "../constants/enums.js"
import RenderForm from "../components/CustomComponents/RenderForm.jsx"
import sendApplicationService from "../services/apply/send_application.apply.service.js"
import { toast } from "react-toastify"

// ─── Form Config ───────────────────────────────────────────────────────────────
const formConfig = {
  "Choose Your Solar System": {
    systemType: {
      type: "radio",
      options: Object.values(SOLAR_PLANS_ENUM).filter(val => val!==SOLAR_PLANS_ENUM.NOT_SURE),
      config: {
        required: true,
        colSpan: 12,
      },
    },
  },
  "Personal Details": {
    name: {
      label: "Full Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your full Name",
        colSpan: 6,
      },
    },
    phone: {
      label: "Phone Number",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Phone Number",
        colSpan: 6,
      },
    },
    gender: {
      label: "Gender",
      type: "select",
      options: ["Male", "Female"],
      config: {
        required: true,
        placeholder: "Select your Gender",
        colSpan: 6,
      },
    },
    dob: {
      label: "Date of Birth",
      type: "date",
      config: {
        required: true,
        colSpan: 6,
      },
    },
    email: {
      label: "Email Address",
      type: "email",
      config: {
        required: true,
        placeholder: "Enter your Email Address",
        colSpan: 12,
      },
    },
  },
  "Address Details": {
    state: {
      label: "State Name",
      type: "select",
      options: indianStates,
      config: {
        required: true,
        placeholder: "Select your state",
        colSpan: 6,
      },
    },
    district: {
      label: "District Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your district",
        colSpan: 6,
      },
    },
    block: {
      label: "Block Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your block",
        colSpan: 6,
      },
    },
    gramPanchayat: {
      label: "Gram Panchayat Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Gram Panchayat",
        colSpan: 6,
      },
    },
    buildingName: {
      label: "Building Name / Plot No",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Building Name / Plot No",
        colSpan: 6,
      },
    },
    village: {
      label: "Village Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Village Name",
        colSpan: 6,
      },
    },
    city: {
      label: "City",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your city",
        colSpan: 6,
      }
    },
    postOffice: {
      label: "Post Office Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Post Office Name",
        colSpan: 6,
      },
    },
    pincode: {
      label: "PIN Code",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your PIN Code",
        colSpan: 6,
      },
    },
    landmark: {
      label: "Landmark",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Landmark",
        colSpan: 6,
      },
    },
  },
  "Identity Documents": {
    aadharCard: {
      label: "Consumer Aadhar Card Photo (Front & Back)",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
    panCard: {
      label: "Consumer PAN Card Photo",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
    consumerPhoto: {
      label: "Consumer Photo",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
    consumerSignature: {
      label: "Consumer Signature",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
  },
  "Electricity Connection Details": {
    consumerElectricNumber: {
      label: "Consumer Electric Number",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Consumer Electric Number",
        colSpan: 6,
      },
    },
    subDiv: {
      label: "Sub Division",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Sub Division",
        colSpan: 6,
      },
    },
    secEso: {
      label: "SEC ESO",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Sec ESO",
        colSpan: 6,
      },
    },
    consumerElectricPhoto: {
      label: "Consumer Electric Photo",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
  },
  "Bank Details": {
    bankName: {
      label: "Bank Name",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Bank Name",
        colSpan: 6,
      },
    },
    bankAccountNumber: {
      label: "Bank Account Number",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Bank Account Number",
        colSpan: 6,
      },
    },
    bankIfscCode: {
      label: "Bank IFSC Code",
      type: "text",
      config: {
        required: true,
        placeholder: "Enter your Bank IFSC Code",
        colSpan: 6,
      },
    },
    bankPassbookOrChequePhoto: {
      label: "Consumer Bank Passbook / Cancelled Cheque Photo",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
  },
  "Site Documentation": {
    gpsPhotoWithRooftop: {
      label: "GPS Photo with Rooftop",
      type: "file",
      config: {
        required: true,
        colSpan: 6,
        helperText: "Upload 1 file: PDF, document, image or video. Max 10 MB.",
      },
    },
  },
}

// ─── Main Apply page ───────────────────────────────────────────────────────────
function Apply() {
  const [formData, setFormData] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value, files } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }))
  }

  async function handleSubmit(data) {
    try {
      console.log(data)
      await sendApplicationService(data);
      setSubmitted(true)
      toast.success("Application submitted successfully!")
      window.scrollTo({ top: 0, behavior: "smooth" })
    } catch (error) {
      console.error(error)
      toast.error(error.message ?? "Failed to apply")
    }
  }

  if (submitted) {
    return (
      <section className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
          <svg viewBox="0 0 20 20" className="w-7 h-7 text-teal-600" fill="none">
            <path
              d="M4 10.5l3.5 3.5L16 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-semibold text-ink-700 mb-3">Application Received</h1>
        <p className="text-ink-400 leading-relaxed max-w-md mx-auto">
          Thank you for applying with First Track Solar Energy. Our team will verify your
          documents and reach out to schedule your site survey.
        </p>
      </section>
    )
  }

  return (
    <>
      {/* Page hero */}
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

      {/* Form */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <RenderForm onChange={handleChange} formData={formData} formConfig={formConfig} onSubmit={handleSubmit} submitButtonText={"Submit Application"} />
      </section>
    </>
  )
}

export default Apply