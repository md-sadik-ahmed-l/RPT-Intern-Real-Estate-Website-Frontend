import Image from "next/image";
import { Target, Eye, Heart } from "lucide-react";
import { teamMembers } from "@/data";

export const metadata = {
  title: "About Us - Homely",
  description: "Learn about Homely's mission, vision, and the team behind our real estate platform.",
};

export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center" data-aos="fade-up">
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">About Homely</h1>
          <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
            Connecting people with places they&apos;ll love to call home since 2010.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <section className="max-w-3xl mx-auto text-center mb-20" data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-text dark:text-white mb-6">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Homely was founded with a simple mission: make finding the perfect property easy,
            transparent, and enjoyable. What started as a small team of passionate real estate
            professionals has grown into a trusted platform serving thousands of clients
            across the nation. We combine cutting-edge technology with personalized service
            to deliver an unmatched real estate experience.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: Target, title: "Mission", text: "To simplify the real estate journey by providing accessible, reliable, and innovative property solutions for everyone." },
            { icon: Eye, title: "Vision", text: "To become the most trusted real estate platform, setting the standard for transparency, technology, and customer satisfaction." },
            { icon: Heart, title: "Values", text: "Integrity, excellence, and client-first approach guide every decision we make and every interaction we have." },
          ].map((item, index) => (
            <div
              key={item.title}
              className="text-center rounded-2xl bg-white dark:bg-gray-800 p-8 shadow-md"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-text dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </section>

        <section data-aos="fade-up">
          <h2 className="font-heading text-2xl font-bold text-text dark:text-white text-center mb-10">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <h3 className="font-heading font-semibold text-text dark:text-white">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
