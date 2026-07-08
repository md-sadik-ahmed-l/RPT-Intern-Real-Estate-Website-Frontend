"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@heroui/react";

export default function AgentCard({ agent }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow text-center"
      data-aos="fade-up"
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={agent.image}
          alt={agent.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-0 right-0 text-white">
          <h3 className="font-heading text-xl font-bold">{agent.name}</h3>
          <p className="text-sm text-gray-200">{agent.title}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < Math.floor(agent.rating) ? "fill-accent text-accent" : "text-gray-300"}`}
            />
          ))}
          <span className="ml-1 text-sm text-gray-600 dark:text-gray-300">
            {agent.rating} ({agent.reviews})
          </span>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {agent.experience} years experience · {agent.propertiesSold} properties sold
        </p>

        <div className="flex gap-2">
          <Link href={`/agents/${agent.id}`} className="flex-1">
            <Button variant="bordered" className="w-full border-secondary text-secondary dark:text-white dark:border-gray-500">
              View Profile
            </Button>
          </Link>
          <Link href={`/agents/${agent.id}`}>
            <Button isIconOnly color="primary" className="bg-primary text-white" aria-label="Contact agent">
              <Phone className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
