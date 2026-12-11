import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Send } from "lucide-react";
import { SERVICES } from "../../data/clinicData";
import type { ContactFormErrors, ContactFormValues } from "../../types";

export function ContactForm() {
  const [searchParams] = useSearchParams();
  const initialEnquiry = searchParams.get("enquiry") === "appointment" ? "appointment" : "general";

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    enquiryType: initialEnquiry,
    service: SERVICES[0].title,
    preferredDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const digitsOnly = data.phone.replace(/\D/g, "");
    if (!data.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number (at least 7 digits).";
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues({
        name: "",
        email: "",
        phone: "",
        enquiryType: "appointment",
        service: SERVICES[0].title,
        preferredDate: "",
        message: "",
      });
    }
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const inputBaseClass =
    "w-full rounded-lg border px-3.5 py-2.5 text-sm transition focus:outline-none focus:ring-2";
  const inputNormalClass =
    "border-stone-200 bg-white text-zinc-900 focus:border-zinc-500 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";
  const inputErrorClass =
    "border-red-500 bg-red-50 text-zinc-900 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:bg-red-950/30 dark:text-zinc-100";

  return (
    <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs sm:p-8 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-1.5 text-2xl font-bold text-zinc-900 dark:text-white">Book or Enquire</h2>
      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        We respond within one business day.
      </p>

      {submitted && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
        >
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
          <div>
            <strong className="block text-sm font-bold">Thank you for reaching out!</strong>
            <p className="mt-0.5 text-xs leading-relaxed">
              Your enquiry has been received. Our team will contact you shortly to confirm your
              appointment or answer your questions.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="enquiryType"
            className="mb-1.5 block text-sm font-semibold text-zinc-800 dark:text-zinc-200"
          >
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            value={values.enquiryType}
            onChange={(e) => handleChange("enquiryType", e.target.value)}
            className={`${inputBaseClass} ${inputNormalClass}`}
          >
            <option value="appointment">Appointment Enquiry</option>
            <option value="general">General Question</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            placeholder="e.g. Jordan Taylor"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={`${inputBaseClass} ${errors.name ? inputErrorClass : inputNormalClass}`}
          />
          {errors.name && (
            <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{errors.name}</span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} ${errors.email ? inputErrorClass : inputNormalClass}`}
            />
            {errors.email && (
              <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
                {errors.email}
              </span>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={values.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={`${inputBaseClass} ${errors.phone ? inputErrorClass : inputNormalClass}`}
            />
            {errors.phone && (
              <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        {values.enquiryType === "appointment" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="service"
                className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Treatment / Service
              </label>
              <select
                id="service"
                value={values.service}
                onChange={(e) => handleChange("service", e.target.value)}
                className={`${inputBaseClass} ${inputNormalClass}`}
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="preferredDate"
                className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Preferred Date
              </label>
              <input
                id="preferredDate"
                type="date"
                value={values.preferredDate}
                onChange={(e) => handleChange("preferredDate", e.target.value)}
                className={`${inputBaseClass} ${inputNormalClass}`}
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Message *
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your symptoms, injury, or how we can help..."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className={`${inputBaseClass} ${errors.message ? inputErrorClass : inputNormalClass}`}
          />
          {errors.message && (
            <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
              {errors.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          <Send size={17} />
          {values.enquiryType === "appointment" ? "Request Appointment" : "Send Message"}
        </button>
      </form>
    </div>
  );
}
