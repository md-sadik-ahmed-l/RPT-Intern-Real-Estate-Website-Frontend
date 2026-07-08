"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import AgentCard from "@/components/AgentCard";
import { agents } from "@/data";

export default function AgentsPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return agents;
    const q = search.toLowerCase();
    return agents.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.title.toLowerCase().includes(q) ||
        a.specialties.some((s) => s.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Our Team
          </span>
          <h1 className="font-heading text-3xl font-bold text-text dark:text-white mt-2">
            Meet Our Agents
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Experienced professionals ready to help you find your perfect property
          </p>
        </div>

        <div className="max-w-md mx-auto mb-10 relative" data-aos="fade-up">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 py-3 pl-12 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No agents found matching your search.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
