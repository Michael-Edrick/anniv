"use client";

import { motion } from "framer-motion";

export default function Letter() {
  const handleScrollDown = () => {
    const gallerySection = document.getElementById("gallery");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full"
    >
      {/* Paper shadow layers for depth effect */}
      <div
        className="absolute inset-0 rounded-sm"
        style={{
          background: "#fce8ee",
          transform: "rotate(1.5deg) translateY(4px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute inset-0 rounded-sm"
        style={{
          background: "#fdf0f4",
          transform: "rotate(-1deg) translateY(2px)",
          zIndex: 2,
        }}
      />

      {/* Main letter paper */}
      <div
        className="relative rounded-sm px-6 pt-7 pb-7 z-10"
        style={{
          background: "#fffbfc",
          boxShadow: "0 10px 40px rgba(196,104,122,0.2), 0 2px 8px rgba(196,104,122,0.1)",
          backgroundImage: `
            repeating-linear-gradient(
              transparent,
              transparent 27px,
              rgba(244,143,177,0.12) 27px,
              rgba(244,143,177,0.12) 28px
            )
          `,
        }}
      >
        {/* Margin line */}
        <div
          className="absolute left-9 top-0 bottom-0"
          style={{ borderLeft: "1px solid rgba(244,143,177,0.2)" }}
        />

        {/* Date */}
        <p
          className="text-right text-xs text-pink-300 mb-4 font-light tracking-wider"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          9 Maret 2026
        </p>

        {/* Greeting */}
        <h2
          className="text-2xl mb-4 text-center italic"
          style={{ fontFamily: "var(--font-playfair)", color: "#c4687a" }}
        >
          Sayang,
        </h2>

        {/* Letter body */}
        <div
          className="space-y-3 text-sm leading-relaxed"
          style={{ fontFamily: "var(--font-lato)", color: "#6b3a46", fontWeight: 300 }}
        >
          <p>
            Tidak terasa, hari ini kita telah melewati 3 tahun bersama. Tiga tahun yang penuh kenangan, tawa, dan cinta yang terus tumbuh setiap harinya.
          </p>
          <p>
            Setiap hari bersamamu selalu terasa seperti hadiah ada di sisimu adalah rumah terhangat yang pernah aku kenal.
          </p>
          <p>
            Terima kasih sudah memilih untuk ada, untuk bertahan, dan untuk mencintai dengan sepenuh hati. Kamu adalah alasan mengapa hari-hariku selalu indah.
          </p>
          <p className="italic" style={{ color: "#c4687a" }}>
            Selamat anniversary ke-3, sayangku. ❤
          </p>
        </div>

        {/* Signature */}
        <p
          className="text-right mt-5 text-sm italic"
          style={{ fontFamily: "var(--font-playfair)", color: "#c4687a" }}
        >
          Dengan cinta, selalu 🌸
        </p>

        {/* Scroll down button */}
        <button
          onClick={handleScrollDown}
          className="w-full mt-6 py-2.5 rounded-full text-xs font-light tracking-widest uppercase transition-all duration-300 cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #f9c8d4, #f48fb1)",
            color: "#fff",
            fontFamily: "var(--font-lato)",
            boxShadow: "0 4px 15px rgba(244,143,177,0.4)",
          }}
        >
          Lihat kenangan kita ↓
        </button>
      </div>
    </motion.div>
  );
}
