import { useState } from "react"
import { toast } from "react-toastify"
import getApplyUploadUrls from "../../services/apply/get_apply_upload_urls.apply.service.js"

const inputClass =
  "w-full rounded-lg border bg-cream px-4 py-2.5 text-sm text-ink-700 placeholder:text-ink-400/60 outline-none transition-colors"

// ─── Helper: base + conditional border class ──────────────────────────────────
function borderClass(hasError) {
  return hasError
    ? "border-red-400 focus:border-red-400"
    : "border-ink-600/15 focus:border-teal-400"
}

// ─── Field wrapper ─────────────────────────────────────────────────────────────
function Field({ label, colSpan, children, fieldDef }) {
  return (
    <div className={colSpan === 12 ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold tracking-wide text-ink-600 uppercase mb-1.5">
        {label} {fieldDef.config.required && "*"}
      </label>
      {children}
    </div>
  )
}

// ─── Section header ────────────────────────────────────────────────────────────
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

// ─── Text / Email / Tel input field ───────────────────────────────────────────
function InputField({ name, value, onChange, config, hasError }) {
  return (
    <input
      id={name}
      name={name}
      type={config.type}
      required={config.required}
      placeholder={config.placeholder}
      value={value}
      onChange={onChange}
      className={`${inputClass} ${borderClass(hasError)}`}
    />
  )
}

// ─── Date input field ──────────────────────────────────────────────────────────
function DateField({ name, value, onChange, config, hasError }) {
  return (
    <input
      id={name}
      name={name}
      type="date"
      required={config.required}
      value={value}
      onChange={onChange}
      className={`${inputClass} ${borderClass(hasError)}`}
    />
  )
}

// ─── Select / Dropdown field ───────────────────────────────────────────────────
function SelectField({ name, value, onChange, options, config, hasError }) {
  return (
    <select
      id={name}
      name={name}
      required={config.required}
      value={value}
      onChange={onChange}
      className={`${inputClass} ${borderClass(hasError)}`}
    >
      <option value="" disabled>
        {config.placeholder}
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  )
}

// ─── Radio card group field ────────────────────────────────────────────────────
function RadioCardGroup({ name, value, onChange, options, config, hasError }) {
  return (
    <div
      className={`flex flex-col sm:flex-row gap-4 rounded-xl transition-colors ${
        hasError ? "outline outline-1 outline-red-400 rounded-xl p-1" : ""
      }`}
    >
      {options.map((opt) => (
        <label
          key={opt}
          className="flex-1 flex items-center gap-3 rounded-xl border border-ink-600/15 px-5 py-4 cursor-pointer has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50 transition-colors"
        >
          <input
            type="radio"
            name={name}
            value={opt}
            required={config.required}
            checked={value === opt}
            onChange={onChange}
            className="accent-teal-500"
          />
          <span>
            <span className="block text-sm font-semibold text-ink-700">{opt}</span>
          </span>
        </label>
      ))}
    </div>
  )
}

// ─── File upload field ─────────────────────────────────────────────────────────
function FileUploadField({ name, label, onChange, config, hasError }) {
  const [fileName, setFileName] = useState("")
  const inputId = `file-${name}`

  function handleChange(e) {
    const file = e.target.files?.[0]
    setFileName(file?.name || "")
    onChange(e)
  }

  return (
    <div>
      <label
        htmlFor={inputId}
        className={`flex items-center gap-3 rounded-lg border border-dashed bg-teal-700/[0.03] px-4 py-3 cursor-pointer hover:border-teal-400 transition-colors ${
          hasError ? "border-red-400" : "border-ink-600/20"
        }`}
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
          name={name}
          type="file"
          required={config.required}
          className="hidden"
          onChange={handleChange}
        />
      </label>
      {config.helperText && (
        <p className="mt-1 text-xs text-ink-400">{config.helperText}</p>
      )}
    </div>
  )
}

// ─── Dynamic field dispatcher ──────────────────────────────────────────────────
function FormField({ name, fieldDef, formData, onChange, errors }) {
  const { label, type, options, config } = fieldDef
  const hasError = errors.has(name)

  const fieldElement = (() => {
    switch (type) {
      case "text":
      case "email":
      case "tel":
        return (
          <InputField
            name={name}
            value={formData[name] ?? ""}
            onChange={onChange}
            config={{ ...config, type }}
            hasError={hasError}
          />
        )
      case "date":
        return (
          <DateField
            name={name}
            value={formData[name] ?? ""}
            onChange={onChange}
            config={config}
            hasError={hasError}
          />
        )
      case "select":
        return (
          <SelectField
            name={name}
            value={formData[name] ?? ""}
            onChange={onChange}
            options={options}
            config={config}
            hasError={hasError}
          />
        )
      case "radio":
        return (
          <RadioCardGroup
            name={name}
            value={formData[name] ?? ""}
            onChange={onChange}
            options={options}
            config={config}
            hasError={hasError}
          />
        )
      case "file":
        return (
          <FileUploadField
            name={name}
            label={label}
            onChange={onChange}
            config={config}
            hasError={hasError}
          />
        )
      default:
        return null
    }
  })()

  // Radio cards don't use the Field label wrapper (they are full-width, label-free)
  if (type === "radio") {
    return <div className="sm:col-span-2">{fieldElement}</div>
  }

  return (
    <Field label={label} colSpan={config.colSpan} fieldDef={fieldDef}>
      {fieldElement}
    </Field>
  )
}

// ─── Collect all required field names from formConfig ─────────────────────────
function getRequiredFields(formConfig) {
  const required = []
  for (const fields of Object.values(formConfig)) {
    for (const [name, fieldDef] of Object.entries(fields)) {
      if (fieldDef.config?.required) {
        required.push({ name, type: fieldDef.type })
      }
    }
  }
  return required
}

// ─── Check whether a field value is empty ─────────────────────────────────────
function isEmpty(value, type) {
  if (type === "file") return !value          // File object or undefined
  return value === undefined || value === null || String(value).trim() === ""
}

// ─── Collect all file-type field names from formConfig ───────────────────────
function getFileFields(formConfig) {
  const fileFields = []
  for (const fields of Object.values(formConfig)) {
    for (const [name, fieldDef] of Object.entries(fields)) {
      if (fieldDef.type === "file") fileFields.push(name)
    }
  }
  return fileFields
}

// ─── RenderForm ────────────────────────────────────────────────────────────────
const RenderForm = ({
  onChange: externalOnChange,
  formData,
  formConfig,
  onSubmit,
  submitButtonText = "Submit",
}) => {
  const [errors, setErrors] = useState(new Set())
  const [uploading, setUploading] = useState(false)

  // Clear error for a field as soon as the user interacts with it
  function handleChange(e) {
    const { name } = e.target
    if (errors.has(name)) {
      setErrors((prev) => {
        const next = new Set(prev)
        next.delete(name)
        return next
      })
    }
    externalOnChange(e)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    // ── Validate required fields ──────────────────────────────────────────────
    const requiredFields = getRequiredFields(formConfig)
    const newErrors = new Set()

    for (const { name, type } of requiredFields) {
      if (isEmpty(formData[name], type)) {
        newErrors.add(name)
      }
    }

    if (newErrors.size > 0) {
      setErrors(newErrors)
      const firstErrorName = [...newErrors][0]
      const el =
        document.getElementById(firstErrorName) ??
        document.getElementById(`file-${firstErrorName}`)
      el?.scrollIntoView({ behavior: "smooth", block: "center" })
      return
    }

    // ── UPLOAD FILES ──────────────────────────────────────────────────────────
    // Collect file fields that hold a File object (not already an uploaded key)
    const allFileFields = getFileFields(formConfig)
    const pendingUploads = allFileFields
      .filter((name) => formData[name] instanceof File)
      .map((name) => ({
        inputName: name,
        filename: formData[name].name,
        filetype: formData[name].type,
      }))

    if (pendingUploads.length > 0) {
      setUploading(true)
      try {
        // One round-trip: get all presigned PUT URLs at once
        const urlMap = await getApplyUploadUrls(pendingUploads)

        // Upload each file to its presigned S3 URL in parallel
        const uploadResults = await Promise.allSettled(
          pendingUploads.map(({ inputName, filetype }) =>
            fetch(urlMap[inputName].uploadUrl, {
              method: "PUT",
              headers: { "Content-Type": filetype },
              body: formData[inputName],
            }).then((res) => {
              if (!res.ok) throw new Error(`Upload failed for "${inputName}"`)
              return { inputName, fileKey: urlMap[inputName].fileKey }
            })
          )
        )

        // Separate successes from failures
        const failed = uploadResults.filter((r) => r.status === "rejected")
        const succeeded = uploadResults.filter((r) => r.status === "fulfilled")

        // Toast each failure
        if (failed.length > 0) {
          failed.forEach((r) => toast.error(r.reason?.message ?? "File upload failed"))
          setUploading(false)
          return // Abort submit — user must fix and retry
        }

        // Replace File references with S3 file keys in formData
        const enrichedFormData = { ...formData, files: { ...(formData.files ?? {}) }, }
        for (const { value } of succeeded) {
          enrichedFormData[value.inputName] = value.fileKey
          enrichedFormData.files[value.inputName] = value.fileKey
        }

        setErrors(new Set())
        setUploading(false)
        onSubmit(enrichedFormData)
        return
      } catch (err) {
        console.error(err)
        toast.error(err.message ?? "Failed to upload files")
        setUploading(false)
        return
      }
    }
    // ── END UPLOAD FILES ──────────────────────────────────────────────────────

    setErrors(new Set())
    onSubmit(e, formData)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-14">
      {Object.entries(formConfig).map(([sectionTitle, fields], sectionIndex) => (
        <div
          key={sectionTitle}
          className="rounded-2xl border border-ink-600/10 p-6 md:p-8"
        >
          <SectionHeader step={sectionIndex + 1} title={sectionTitle} />
          <div className="grid sm:grid-cols-2 gap-5">
            {Object.entries(fields).map(([fieldName, fieldDef]) => (
              <FormField
                key={fieldName}
                name={fieldName}
                fieldDef={fieldDef}
                formData={formData}
                onChange={handleChange}
                errors={errors}
              />
            ))}
          </div>
        </div>
      ))}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={uploading}
          className="inline-flex items-center gap-2.5 rounded-full bg-coral-500 text-cream font-semibold px-8 py-3.5 hover:bg-coral-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {uploading && (
            <svg
              className="animate-spin w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12" cy="12" r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          )}
          {uploading ? "Uploading…" : submitButtonText}
        </button>
      </div>
    </form>
  )
}

export default RenderForm