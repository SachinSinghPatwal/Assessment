import { ContactForm } from "../components/contact/ContactForm";
import { ContactInfo } from "../components/contact/ContactInfo";
import { PageBanner } from "../components/ui/PageBanner";

export function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        description="Book an appointment, ask a clinical question, or visit our physiotherapy center in Austin."
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </>
  );
}
