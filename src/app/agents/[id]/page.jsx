import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, Phone, Mail, Award, Home } from "lucide-react";
import PropertyGrid from "@/components/PropertyGrid";
import { agents, properties, agentReviews } from "@/data";

export function generateStaticParams() {
  return agents.map((a) => ({ id: a.id }));
}

export default async function AgentDetailsPage({ params }) {
  const { id } = await params;
  const agent = agents.find((a) => a.id === id);

  if (!agent) notFound();

  const agentProperties = properties.filter((p) => p.agentId === agent.id);

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center gap-8" data-aos="fade-up">
            <Image
              src={agent.image}
              alt={agent.name}
              width={160}
              height={160}
              className="rounded-2xl object-cover ring-4 ring-white/20"
            />
            <div className="text-center sm:text-left text-white">
              <h1 className="font-heading text-3xl font-bold">{agent.name}</h1>
              <p className="text-gray-300 mt-1">{agent.title}</p>
              <div className="flex items-center justify-center sm:justify-start gap-1 mt-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(agent.rating) ? "fill-accent text-accent" : "text-gray-500"}`}
                  />
                ))}
                <span className="ml-2 text-sm">{agent.rating} ({agent.reviews} reviews)</span>
              </div>
              <div className="flex flex-wrap gap-4 mt-4 justify-center sm:justify-start">
                <a href={`tel:${agent.phone}`} className="inline-flex items-center gap-2 text-sm hover:text-accent transition-colors">
                  <Phone className="h-4 w-4" /> {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="inline-flex items-center gap-2 text-sm hover:text-accent transition-colors">
                  <Mail className="h-4 w-4" /> {agent.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section data-aos="fade-up">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-4">About</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{agent.bio}</p>
            </section>

            <section data-aos="fade-up">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-4">Specialties</h2>
              <div className="flex flex-wrap gap-2">
                {agent.specialties.map((s) => (
                  <span key={s} className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                    {s}
                  </span>
                ))}
              </div>
            </section>

            {agentProperties.length > 0 && (
              <section data-aos="fade-up">
                <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-6">
                  Listed Properties
                </h2>
                <PropertyGrid properties={agentProperties} columns={2} />
              </section>
            )}

            <section data-aos="fade-up">
              <h2 className="font-heading text-xl font-semibold text-text dark:text-white mb-6">Reviews</h2>
              <div className="space-y-4">
                {agentReviews.map((review) => (
                  <div key={review.id} className="rounded-2xl bg-white dark:bg-gray-800 p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-text dark:text-white">{review.author}</p>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-accent text-accent" : "text-gray-300"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{review.content}</p>
                    <p className="text-xs text-gray-400 mt-2">{review.date}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside>
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-md" data-aos="fade-up">
                <h3 className="font-heading text-lg font-semibold text-text dark:text-white mb-4">Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="font-semibold text-text dark:text-white">{agent.experience} years</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Home className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-500">Properties Sold</p>
                      <p className="font-semibold text-text dark:text-white">{agent.propertiesSold}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="block w-full rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
              >
                Contact Agent
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
