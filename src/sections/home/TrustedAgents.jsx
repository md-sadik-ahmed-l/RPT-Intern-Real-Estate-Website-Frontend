import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AgentCard from "@/components/AgentCard";
import { agents } from "@/data";

export default function TrustedAgents() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Our Team
          </span>
          <h2 className="font-heading text-3xl font-bold text-text dark:text-white mt-2">
            Trusted Agents
          </h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Work with experienced professionals who understand your needs
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>

        <div className="text-center mt-10" data-aos="fade-up">
          <Link
            href="/agents"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            Meet All Agents <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
