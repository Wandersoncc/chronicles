import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { regions, regionBySlug } from "@/content/regions";
import { OriginsRegion } from "@/components/regions/OriginsRegion";
import { ForgeRegion } from "@/components/regions/ForgeRegion";
import { ArchivesRegion } from "@/components/regions/ArchivesRegion";
import { AcademyRegion } from "@/components/regions/AcademyRegion";
import { MessengersHallRegion } from "@/components/regions/MessengersHallRegion";

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = regionBySlug(slug);
  if (!region) return { title: "Unknown Region" };
  return {
    title: `${region.title} — ${region.plainName}`,
    description: `${region.plainName}: ${region.tagline}`,
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = regionBySlug(slug);
  if (!region) notFound();

  switch (region.id) {
    case "origins":
      return <OriginsRegion region={region} />;
    case "forge":
      return <ForgeRegion region={region} />;
    case "archives":
      return <ArchivesRegion region={region} />;
    case "academy":
      return <AcademyRegion region={region} />;
    case "messengers-hall":
      return <MessengersHallRegion region={region} />;
    default:
      notFound();
  }
}
