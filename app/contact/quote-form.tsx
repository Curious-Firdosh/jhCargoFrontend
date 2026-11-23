"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const EMAIL = "import.docs@jhseacargo.com";
const inputClass = "contact-field";

const enquiryTypes = [
  "Shipping quote",
  "Sea freight (LCL / FCL)",
  "Cargo consolidation",
  "Warehousing",
  "Delivery in Dubai",
  "Documentation assistance",
  "Other",
];

function Field({
  label,
  name,
  type = "text",
  required = false,
  optional = false,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="contact-label" htmlFor={name}>
      <span>
        {label}
        {required && <span aria-hidden="true" className="text-[#2999cb]"> *</span>}
        {optional && <span className="font-normal text-slate-400"> (optional)</span>}
      </span>
      <input
        className={inputClass}
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </label>
  );
}

export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const subject = `${get("subject") || "Enquiry"} – ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company") || "-"}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Enquiry type: ${get("subject")}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(16,38,63,.09)] sm:p-8 lg:p-10">
      <div className="mb-7 border-b border-slate-100 pb-6">
        <h3 className="text-2xl font-extrabold tracking-[-.04em] text-[#10263f]">Send us your enquiry</h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Fields marked with <span className="text-[#2999cb]">*</span> are required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required autoComplete="name" placeholder="Your full name" />
        <Field label="Company Name" name="company" optional autoComplete="organization" placeholder="Company name" />
        <Field label="Email Address" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        <Field label="Phone Number" name="phone" type="tel" required autoComplete="tel" placeholder="Include country code" />

        <label className="contact-label sm:col-span-2" htmlFor="subject">
          <span>
            Subject / Enquiry Type<span aria-hidden="true" className="text-[#2999cb]"> *</span>
          </span>
          <select className={inputClass} id="subject" name="subject" required defaultValue="">
            <option value="" disabled>Select an enquiry type</option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>

        <label className="contact-label sm:col-span-2" htmlFor="message">
          <span>
            Message<span aria-hidden="true" className="text-[#2999cb]"> *</span>
          </span>
          <textarea
            className={`${inputClass} min-h-36 resize-y`}
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what you're shipping, where it's coming from and where it needs to go."
          />
        </label>

        <div className="sm:col-span-2">
          <button className="button-primary min-h-12 w-full justify-center sm:w-auto" type="submit">
            Send Enquiry <ArrowRight size={17} />
          </button>

          {sent && (
            <p
              className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-900"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
              <span>
                Your email app should now be open with your enquiry ready to send. If nothing opened, write to us at{" "}
                <a className="font-bold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> or message us on WhatsApp.
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}