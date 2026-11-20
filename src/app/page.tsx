import type { Metadata } from "next";
import { HomeExperience } from "@/components/HomeExperience";

export const metadata: Metadata = {
  title: "The Realm",
  description:
    "Enter The Realm — an interactive map of Wanderson's journey through skills, projects and study.",
};

export default function Home() {
  return <HomeExperience />;
}
