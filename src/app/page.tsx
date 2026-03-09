"use client";

import { useState } from "react";
import Envelope from "@/components/Envelope";
import Gallery from "@/components/Gallery";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [showGallery, setShowGallery] = useState(false);

  const handleLetterOpened = () => {
    setShowGallery(true);
  };

  return (
    <main>
      {/* Background music plays from first user interaction */}
      <MusicPlayer />

      {/* Hero section envelope */}
      <section>
        <Envelope onLetterOpened={handleLetterOpened} />
      </section>

      {/* Gallery section appears after letter animation completes */}
      {showGallery && <Gallery />}
    </main>
  );
}
