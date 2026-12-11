import { ContactForm } from "../components/contact/ContactForm";
import { ContactInfo } from "../components/contact/ContactInfo";

export function ContactPage() {
  return (
    <section className="pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
  );
}
