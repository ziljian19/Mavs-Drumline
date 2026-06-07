import { ContactForm } from "@/components/forms/contact-form";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Get In Touch</p>
          <h1 className="mt-3 font-display text-5xl text-white">CONTACT US</h1>
          <p className="mt-4 text-gray-400">
            Have a question or want to learn more? Send us a message and we&apos;ll get back to you.
          </p>
        </div>
        <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
