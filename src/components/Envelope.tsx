"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Letter from "./Letter";

interface EnvelopeProps {
  onLetterOpened: () => void;
}

/**
 * 2-click interaction:
 *  Click 1 → "flap-open"     : flap rotates open, letter peek visible inside
 *  Click 2 → "letter-rising" : letter rises up, then settles in front of envelope
 */
type Phase = "closed" | "flap-open" | "letter-rising" | "letter-settling" | "open";

const ENV_H = 240;
const FOLD_Y = 130;

const LETTER_Y = {
  risen: -310,   // letter fully above envelope
  settled: -20,  // final position in front of envelope
  // peek is computed dynamically see dynamicPeekY state
  peekFallback: 310,
};

export default function Envelope({ onLetterOpened }: EnvelopeProps) {
  const [phase, setPhase] = useState<Phase>("closed");
  const [letterOnTop, setLetterOnTop] = useState(false);
  const [settledY, setSettledY] = useState(LETTER_Y.settled);
  // dynamicPeekY: null = not yet measured; computed once after letter mounts
  const [dynamicPeekY, setDynamicPeekY] = useState<number | null>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // After letter mounts in flap-open phase, measure its height and compute the
  // correct peek Y so that letter top sits exactly 10px below the wrapper top edge.
  useEffect(() => {
    if (phase === "flap-open" && letterRef.current && dynamicPeekY === null) {
      const letterHeight = letterRef.current.offsetHeight;
      // letter natural top relative to wrapper top: (ENV_H - 20) - letterHeight
      const letterNaturalTop = ENV_H - 20 - letterHeight;
      // Target: letter top at 10px inside wrapper (just below wrapper top edge)
      const targetTop = 10;
      setDynamicPeekY(targetTop - letterNaturalTop);
    }
  }, [phase, dynamicPeekY]);

  const handleClick = () => {
    // Click 1: open flap
    if (phase === "closed") {
      setPhase("flap-open");
      return;
    }

    // Click 2: letter rises then settles
    if (phase === "flap-open") {
      setPhase("letter-rising");

      // Compute how far down the letter needs to settle so its top is visible in the document.
      // On wide screens the default (-20) is fine; on narrow/small screens the letter is taller
      // and would otherwise extend above the document origin.
      const computeSettledY = () => {
        const letterHeight = letterRef.current?.offsetHeight ?? 600;
        const wrapperTop =
          (wrapperRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
        const letterNaturalTop = wrapperTop + ENV_H - 20 - letterHeight;
        // Ensure letter top lands at least 10px from page top
        const minY = 10 - letterNaturalTop;
        return Math.max(LETTER_Y.settled, minY);
      };

      setTimeout(() => {
        setSettledY(computeSettledY());
        setPhase("letter-settling");
        setLetterOnTop(true);
      }, 1300);

      setTimeout(() => {
        setPhase("open");
        onLetterOpened();
      }, 1300 + 900);
    }
  };

  const flapIsOpen = phase !== "closed";
  const letterMounted = phase !== "closed";

  const peekY = dynamicPeekY ?? LETTER_Y.peekFallback;

  const getLetterAnimate = () => {
    if (phase === "flap-open")       return { y: peekY };
    if (phase === "letter-rising")   return { y: LETTER_Y.risen };
    if (phase === "letter-settling") return { y: settledY };
    if (phase === "open")            return { y: settledY };
    return { y: peekY };
  };

  const getLetterTransition = () => {
    if (phase === "letter-rising") {
      return { y: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const } };
    }
    if (phase === "letter-settling") {
      return { y: { duration: 0.9, ease: [0.34, 1.2, 0.64, 1] as const } };
    }
    return { duration: 0 };
  };

  const getCursor = () => {
    if (phase === "closed" || phase === "flap-open") return "pointer";
    return "default";
  };

  return (
    <div
      className="flex flex-col items-center px-4 pt-[280px] sm:pt-[360px]"
      style={{ minHeight: "100vh", paddingBottom: "80px" }}
    >
      {/* Floating decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {(["❤️", "🌸", "💕", "✨", "🌷"] as const).map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl select-none"
            style={{
              // Fixed positions in top 20% of screen so they never overlap page content
              left:  ["10%", "72%", "40%", "85%", "25%"][i],
              top:   ["8%",  "5%",  "14%", "7%",  "18%"][i],
            }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3], rotate: [-5, 5, -5] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-pink-400 font-light tracking-widest text-sm mb-8 uppercase"
        style={{ fontFamily: "var(--font-lato)" }}
      >
        Untuk Sayang Tersayang
      </motion.p>

      {/* ── Envelope wrapper ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8, type: "spring", stiffness: 100 }}
        ref={wrapperRef}
        className="relative w-72 sm:w-96"
        style={{
          height: ENV_H,
          cursor: getCursor(),
          touchAction: "manipulation",
          // Allow overflow above always (flap rotation needs space above; letter peek stays
          // inside wrapper by design via dynamicPeekY). Allow below too once letter is on top.
          clipPath: letterOnTop
            ? "inset(-9999px 0px -9999px 0px)"
            : "inset(-9999px 0px 0px 0px)",
        }}
        onClick={handleClick}
      >
        {/* LAYER 1 Envelope back */}
        <div
          className="absolute inset-0 rounded-lg overflow-hidden"
          style={{ zIndex: 1 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 50%, #f48fb1 100%)",
              boxShadow: "0 20px 60px rgba(196,104,122,0.3)",
            }}
          />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 384 240" preserveAspectRatio="none">
            <path d="M 0 0 L 0 240 L 192 130 Z" fill="rgba(255,182,193,0.4)" />
            <path d="M 384 0 L 384 240 L 192 130 Z" fill="rgba(255,182,193,0.4)" />
            <line x1="0" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.4)" strokeWidth="1" />
            <line x1="384" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.4)" strokeWidth="1" />
          </svg>
        </div>

        {/* LAYER 2 Letter */}
        {/* clip-path on the wrapper handles bottom clipping; letter can freely overflow above */}
        {letterMounted && (
          <motion.div
            ref={letterRef}
            className="absolute left-3 right-3"
            style={{
              bottom: 20,
              zIndex: letterOnTop ? 20 : 2,
            }}
            initial={{ y: LETTER_Y.peekFallback }}
            animate={getLetterAnimate()}
            transition={getLetterTransition()}
          >
            <Letter />
          </motion.div>
        )}

        {/* LAYER 3 Side walls (cover left & right triangles, letter only visible through center opening) */}
        {/* These must be ABOVE the letter (z=2) but BELOW the front pocket (z=4) */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3 }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 384 240" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sideGradL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce4ec" />
                <stop offset="60%" stopColor="#f8bbd0" />
                <stop offset="100%" stopColor="#f48fb1" />
              </linearGradient>
              <linearGradient id="sideGradR" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fce4ec" />
                <stop offset="60%" stopColor="#f8bbd0" />
                <stop offset="100%" stopColor="#f48fb1" />
              </linearGradient>
            </defs>
            {/* Left side triangle same shape as the envelope back left wall */}
            <path d="M 0 0 L 0 240 L 192 130 Z" fill="url(#sideGradL)" />
            {/* Right side triangle */}
            <path d="M 384 0 L 384 240 L 192 130 Z" fill="url(#sideGradR)" />
            {/* Fold lines on top of side walls */}
            <line x1="0" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
            <line x1="384" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
          </svg>
        </div>

        {/* LAYER 4 Front pocket (covers letter bottom while inside) */}
        <div
          className="absolute bottom-0 left-0 right-0 rounded-b-lg overflow-hidden"
          style={{ height: ENV_H - FOLD_Y + 10, zIndex: 4 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, #fce4ec 0%, #f8bbd0 40%, #f48fb1 100%)",
            }}
          />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 384 120" preserveAspectRatio="none">
            <path d="M 0 120 L 192 0 L 384 120 Z" fill="rgba(248,187,208,0.6)" />
            <line x1="0" y1="120" x2="192" y2="0" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
            <line x1="384" y1="120" x2="192" y2="0" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
          </svg>
        </div>

        {/* LAYER 4 Flap (rotates open on click 1) */}
        {/* When closed: zIndex 5 (front, seals the envelope).
            When open: zIndex 0 (folded to back, behind everything so letter can rise freely). */}
        <motion.div
          className="absolute top-0 left-0 right-0"
          style={{
            // Stay in front (zIndex 5) while animating open so the rotation is visible.
            // Drop to behind (zIndex 0) only once the letter starts rising.
            zIndex: (phase === "closed" || phase === "flap-open") ? 5 : 0,
            transformOrigin: "top center",
            transformStyle: "preserve-3d",
          }}
          animate={{ rotateX: flapIsOpen ? -180 : 0 }}
          transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
        >
          <svg viewBox="0 0 384 130" preserveAspectRatio="none" className="w-full" style={{ display: "block", height: `${FOLD_Y}px` }}>
            <defs>
              <linearGradient id="flapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fce4ec" />
                <stop offset="100%" stopColor="#f48fb1" />
              </linearGradient>
            </defs>
            <path d="M 0 0 L 384 0 L 192 130 Z" fill="url(#flapGrad)" />
            <line x1="0" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
            <line x1="384" y1="0" x2="192" y2="130" stroke="rgba(244,143,177,0.5)" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Heart seal (only when closed) */}
        <AnimatePresence>
          {phase === "closed" && (
            <motion.div
              exit={{ scale: 0, opacity: 0, transition: { duration: 0.25 } }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ zIndex: 6, paddingTop: "30px" }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                style={{ background: "linear-gradient(135deg, #e91e63, #c2185b)" }}
              >
                <span className="text-white text-lg">❤</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Hint text changes per phase */}
      <AnimatePresence mode="wait">
        {phase === "closed" && (
          <motion.p
            key="hint-closed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-10 text-pink-300 text-sm font-light tracking-wider"
          >
            ✉️ klik untuk membuka
          </motion.p>
        )}
        {phase === "flap-open" && (
          <motion.p
            key="hint-open"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-10 text-pink-400 text-sm font-light tracking-wider"
          >
            💌 klik lagi untuk membaca surat
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
