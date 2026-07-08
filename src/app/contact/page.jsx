import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { faqs } from "@/data";

export const metadata = {
  title: "Contact Us - Homely",
  description: "Get in touch with our team for property inquiries and support.",
};

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center" data-aos="fade-up">
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">Contact Us</h1>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          <div className="space-y-8" data-aos="fade-left">
            <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md space-y-5">
              <h3 className="font-heading text-lg font-semibold text-text dark:text-white">Office Information</h3>
              {[
                { icon: MapPin, text: "123 Real Estate Ave, Suite 100, Los Angeles, CA 90001" },
                { icon: Phone, text: "+1 (555) 000-1234" },
                { icon: Mail, text: "info@homely.com" },
                { icon: Clock, text: "Mon - Fri: 9:00 AM - 6:00 PM" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <item.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  {item.text}
                </div>
              ))}
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden shadow-md">
              <iframe
                title="Office location"
                src="https://maps.google.com/maps?q=Los+Angeles,CA&z=14&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <section className="mt-20" data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-text dark:text-white text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md">
                <h3 className="font-heading font-semibold text-text dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
