import { notFound } from "next/navigation";
import { properties } from "@/data";
import PropertyDetailsClient from "./PropertyDetailsClient";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default async function PropertyDetailsPage({ params }) {
  const { id } = await params;
  const property = properties.find((p) => p.id === id);

  if (!property) notFound();

  return <PropertyDetailsClient property={property} />;
}
