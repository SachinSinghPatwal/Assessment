import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Globe, Mail, MapPin, Phone, Send, Share2 } from "lucide-react";
import { BackgroundBeams } from "../components/ui/BackgroundBeams";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";
import type { ContactFormErrors, ContactFormValues } from "../types";

export function ContactPage() {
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
    "border-slate-200 bg-white text-slate-900 focus:border-teal-500 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100";
  const inputErrorClass =
    "border-red-500 bg-red-50 text-slate-900 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500 dark:bg-red-950/30 dark:text-slate-100";

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 py-16 text-center text-white sm:py-20">
        <BackgroundBeams />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Book an appointment, ask a clinical question, or visit our physiotherapy center in
            Austin.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-1.5 text-2xl font-bold text-slate-900 dark:text-white">
              Send Us a Message or Book an Appointment
            </h2>
            <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
              Fill out the form below and our care coordinator will respond within one business day.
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
                    Your enquiry has been received. Our team will contact you shortly to confirm
                    your appointment or answer your questions.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Enquiry Type
                </span>
                <div className="flex flex-wrap gap-5">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="enquiryType"
                      value="appointment"
                      checked={values.enquiryType === "appointment"}
                      onChange={() => handleChange("enquiryType", "appointment")}
                      className="accent-teal-600"
                    />
                    Appointment Enquiry
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name="enquiryType"
                      value="general"
                      checked={values.enquiryType === "general"}
                      onChange={() => handleChange("enquiryType", "general")}
                      className="accent-teal-600"
                    />
                    General Question
                  </label>
                </div>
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
                  className={`${inputBaseClass} ${
                    errors.name ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.name && (
                  <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </span>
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
                    className={`${inputBaseClass} ${
                      errors.email ? inputErrorClass : inputNormalClass
                    }`}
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
                    className={`${inputBaseClass} ${
                      errors.phone ? inputErrorClass : inputNormalClass
                    }`}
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
                  className={`${inputBaseClass} ${
                    errors.message ? inputErrorClass : inputNormalClass
                  }`}
                />
                {errors.message && (
                  <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-teal-600/25 transition hover:bg-teal-700"
              >
                <Send size={17} />
                {values.enquiryType === "appointment" ? "Request Appointment" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Center Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
                Clinic Contact Details
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                      Center Address
                    </strong>
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {CLINIC_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                    <Phone size={19} />
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                      Phone Number
                    </strong>
                    <a
                      href={`tel:${CLINIC_INFO.phone}`}
                      className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                    <Mail size={19} />
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                      Email Address
                    </strong>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Clock size={19} className="text-teal-600 dark:text-teal-400" />
                Opening Hours
              </h3>
              <ul className="space-y-2.5 text-sm">
                {CLINIC_INFO.hours.map((item) => (
                  <li
                    key={item.days}
                    className="flex justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0 dark:border-slate-800"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {item.days}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                Connect With Us
              </h3>
              <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
                Follow VitaMove for mobility tips, injury prevention guides, and clinic updates.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on Facebook"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
                >
                  <Share2 size={15} />
                  Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on Instagram"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
                >
                  <Globe size={15} />
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
                >
                  <Share2 size={15} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
