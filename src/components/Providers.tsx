"use client";

import { AudioProvider } from "@/lib/audio/AudioProvider";
import { ExperienceProvider } from "@/lib/ExperienceProvider";
import { QuickNav } from "@/components/ui/QuickNav";
import { AudioControls } from "@/components/ui/AudioControls";

/** Client-side context providers and persistent chrome shared across the app. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ExperienceProvider>
      <AudioProvider>
        {children}
        <QuickNav />
        <AudioControls />
      </AudioProvider>
    </ExperienceProvider>
  );
}
