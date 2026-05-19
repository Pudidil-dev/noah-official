import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { MusicShelf } from "@/components/sections/MusicShelf";
import { UpcomingPreview } from "@/components/sections/UpcomingPreview";
import { NewsPreview } from "@/components/sections/NewsPreview";
import { CommunityCTA } from "@/components/sections/CommunityCTA";
import { NewsletterFeed } from "@/components/sections/NewsletterFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutPreview />
      <MusicShelf />
      <UpcomingPreview />
      <NewsPreview />
      <CommunityCTA />
      <NewsletterFeed />
    </>
  );
}
