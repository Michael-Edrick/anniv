"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.4;

    // Attempt autoplay immediately
    const tryPlay = () => {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };

    tryPlay();

    // Fallback: play on first user interaction anywhere on the page
    const onFirstInteraction = () => {
      if (!isPlaying) {
        audio.play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    };

    document.addEventListener("click", onFirstInteraction, { once: true });
    document.addEventListener("touchstart", onFirstInteraction, { once: true });

    return () => {
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("touchstart", onFirstInteraction);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      audio.play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          audio.muted = false;
        })
        .catch(() => {});
      return;
    }

    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  };

  return (
    <>
      <audio ref={audioRef} src="/music/backsound.mp3" loop preload="auto" />

      {/* Floating music button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 0.5, type: "spring" }}
        onClick={toggleMute}
        title={isMuted ? "Nyalakan musik" : "Matikan musik"}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full flex items-center justify-center z-50 transition-all duration-300 cursor-pointer"
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 4px 20px rgba(196, 104, 122, 0.25)",
          border: "1px solid rgba(244, 143, 177, 0.35)",
        }}
        whileHover={{ scale: 1.12, boxShadow: "0 6px 25px rgba(196,104,122,0.35)" }}
        whileTap={{ scale: 0.92 }}
      >
        {/* Animated music bars when playing */}
        {isPlaying && !isMuted ? (
          <div className="flex items-end gap-px h-5">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full"
                style={{ background: "linear-gradient(180deg, #f48fb1, #c4687a)" }}
                animate={{ height: ["40%", "100%", "60%", "80%", "40%"] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        ) : (
          <span className="text-base" style={{ color: "#c4687a" }}>
            {isMuted ? "🔇" : "🎵"}
          </span>
        )}
      </motion.button>
    </>
  );
}
