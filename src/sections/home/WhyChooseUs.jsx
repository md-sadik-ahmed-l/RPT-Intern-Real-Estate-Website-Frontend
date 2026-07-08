import { Shield, Home, Users, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted & Secure",
    description:
      "Every listing is verified. We ensure transparency and security in every transaction.",
  },
  {
    icon: Home,
    title: "Wide Selection",
    description:
      "Browse thousands of properties across diverse locations, types, and price ranges.",
  },
  {
    icon: Users,
    title: "Expert Agents",
    description:
      "Our experienced agents provide personalized guidance throughout your journey.",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description:
      "Stay informed with the latest market trends, analytics, and investment opportunities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Why Homely
          </span>
          <h2 className="font-heading text-3xl font-bold text-text dark:text-white mt-2">
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl hover:bg-background dark:hover:bg-gray-800 transition-colors"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-text dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
