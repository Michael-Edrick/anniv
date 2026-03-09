"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const memories = [
  {
    id: 1,
    imageSrc: "/photos/1.jpg",
    caption:
      "Waktu itu, aku tidak tahu bahwa pertemuan itu akan menjadi titik awal dari segalanya. Kamu hadir begitu saja sederhana, tulus dan tanpa aku sadari, kamu sudah membuatku ingin mengenal kamu lebih dalam.",
  },
  {
    id: 2,
    imageSrc: "/photos/2.jpg",
    caption:
      "Semakin aku mengenal kamu, semakin aku yakin ada yang berbeda. Bukan sekadar rasa suka biasa. Ada sesuatu di cara kamu bicara, cara kamu peduli yang membuatku berpikir, aku ingin orang ini ada di hidupku.",
  },
  {
    id: 3,
    imageSrc: "/photos/3.jpg",
    caption:
      "Dan akhirnya kita memulai. Dari sini, cerita kita benar-benar dimulai sederhana, tapi penuh harapan. Kita belum tahu ke mana ini akan membawa kita, tapi rasanya, kita tidak takut.",
  },
  {
    id: 4,
    imageSrc: "/photos/4.jpg",
    caption:
      "Hari-hari bersamamu selalu punya warnanya sendiri. Bahkan yang biasa pun terasa hangat. Kamu adalah orang yang bisa membuat duduk diam saja terasa cukup dan itu bukan hal yang mudah dicari.",
  },
  {
    id: 5,
    imageSrc: "/photos/5.jpg",
    caption:
      "Pelan-pelan aku mulai menyadari ini bukan sekadar rasa suka yang biasa. Kamu sudah masuk ke dalam cara aku berpikir, cara aku bermimpi, cara aku melihat hari-hari ke depan. Dan di titik itu, aku tahu: aku tidak mau melepaskan ini.",
  },
  {
    id: 6,
    imageSrc: "/photos/6.jpg",
    caption:
      "Walaupun badai datang. Bukan sekali, bukan sebentar. Ada masa-masa yang berat, yang melelahkan, yang membuat kita hampir menyerah. Tapi kamu tidak pergi. Dan aku pun tidak.",
  },
  {
    id: 7,
    imageSrc: "/photos/7.jpg",
    caption:
      "Dari masa-masa yang berat, kita bangkit pelan-pelan, bersama. Kamu mengulurkan tangan di saat aku hampir menyerah, dan aku mencoba melakukan hal yang sama untukmu. Kita belajar bahwa bertahan bukan soal kuat sendiri, tapi soal saling menopang.",
  },
  {
    id: 8,
    imageSrc: "/photos/8.jpg",
    caption:
      "Tidak ada yang aku banggakan lebih dari cara kita saling support satu sama lain. Kamu percaya pada mimpiku bahkan di hari aku sendiri meragukannya. Dan aku selalu percaya padamu selalu, tanpa syarat.",
  },
  {
    id: 9,
    imageSrc: "/photos/9.jpg",
    caption:
      "Kita memulai dari nol. Benar-benar dari nol. Tidak banyak yang kita punya, tapi kita punya satu sama lain. Dan ternyata, itu sudah lebih dari cukup untuk memulai sesuatu yang besar.",
  },
  {
    id: 10,
    imageSrc: "/photos/10.jpg",
    caption:
      "Kita pernah berbicara tentang mimpi-mimpi itu malam-malam panjang, penuh rencana dan harapan. Waktu itu mungkin terdengar seperti angan-angan. Tapi kamu tidak pernah berhenti percaya bahwa kita bisa mewujudkannya.",
  },
  {
    id: 11,
    imageSrc: "/photos/11.jpg",
    caption:
      "Lalu tiba saatnya kita memutuskan untuk melompat. Meninggalkan zona aman, mempertaruhkan waktu dan tenaga, memilih untuk percaya pada diri sendiri dan satu sama lain. Banyak yang meragukan, tapi tidak kamu. Tidak kita.",
  },
  {
    id: 12,
    imageSrc: "/photos/12.jpg",
    caption:
      "Dan kemudian, kita benar-benar melakukannya. Membangun bisnis bersama sesuatu yang benar-benar milik kita berdua. Bukan hanya pencapaian. Ini adalah bukti nyata bahwa semua yang kita lewati bersama tidak pernah sia-sia.",
  },
  {
    id: 13,
    imageSrc: "/photos/13.jpg",
    caption:
      "Satu per satu, mimpi itu terwujud. Bukan karena keberuntungan tapi karena kita mau berjuang, jatuh, bangun lagi, dan terus berjalan. Bersama. Kamu adalah partner terbaik yang bisa aku minta.",
  },
  {
    id: 14,
    imageSrc: "/photos/14.jpg",
    caption:
      "Ada momen ketika aku berhenti sebentar, melihat sekelilingku, dan tersenyum sendiri. Kita benar-benar melakukannya. Dari yang dulu hanya kita bicarakan di bawah langit malam, sekarang sudah menjadi nyata. Dan semua itu kita bangun bersama.",
  },
  {
    id: 15,
    imageSrc: "/photos/15.jpg",
    caption:
      "Kita masih terus berkembang. Masih terus belajar sebagai individu, sebagai pasangan, sebagai tim. Dan setiap kali aku melihat ke belakang, aku tidak bisa membayangkan melewati semua ini dengan orang lain selain kamu.",
  },
  {
    id: 16,
    imageSrc: "/photos/16.jpg",
    caption:
      "Dan hari ini, kita sampai di sini masih bersama, masih saling mencintai, masih punya mimpi yang belum habis untuk diwujudkan. Terima kasih sudah memilih bertahan bersamaku, sayang. Selamat anniversary ke-3. Ini baru permulaan. ❤",
  },
];

// Typewriter hook starts after card enters view, types one char at a time
function useTypewriter(text: string, isInView: boolean, startDelay = 0.9) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!isInView || started) return;
    const t = setTimeout(() => setStarted(true), startDelay * 1000);
    return () => clearTimeout(t);
  }, [isInView, started, startDelay]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), 28);
    return () => clearTimeout(t);
  }, [started, count, text.length]);

  return { displayed: text.slice(0, count), isDone: count >= text.length };
}

// Try extensions in order until one loads; shows placeholder if all fail
const EXTS = [".jpg", ".jpeg", ".webp", ".png"];

function PhotoFrame({ id }: { id: number }) {
  const [extIdx, setExtIdx] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  const handleError = () => {
    if (extIdx < EXTS.length - 1) {
      setExtIdx((i) => i + 1);
    } else {
      setAllFailed(true);
    }
  };

  if (allFailed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3"
        style={{ background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 100%)" }}
      >
        <span className="text-5xl opacity-40">📷</span>
        <p className="text-xs font-light tracking-wider text-pink-300" style={{ fontFamily: "var(--font-lato)" }}>
          foto {id}
        </p>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/${id}${EXTS[extIdx]}`}
      alt={`Kenangan ${id}`}
      className="w-full h-full object-cover"
      onError={handleError}
    />
  );
}

function MemoryCard({
  memory,
  index,
}: {
  memory: (typeof memories)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;
  const { displayed, isDone } = useTypewriter(memory.caption, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex flex-col ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } items-center gap-10 md:gap-16`}
    >
      {/* Photo frame */}
      <div className="w-full md:w-1/2 flex justify-center">
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          {/* Decorative offset frame */}
          <div
            className="absolute -inset-2 rounded-3xl"
            style={{
              background: "linear-gradient(135deg, #fce4ec, #f8bbd0)",
              opacity: 0.5,
            }}
          />
          <div
            className="relative w-64 h-72 sm:w-72 sm:h-80 rounded-2xl overflow-hidden"
            style={{
              boxShadow:
                "0 20px 50px rgba(196, 104, 122, 0.25), 0 4px 12px rgba(196, 104, 122, 0.15)",
            }}
          >
            <PhotoFrame id={memory.id} />
          </div>

        </motion.div>
      </div>

      {/* Caption with typewriter */}
      <div
        className={`w-full md:w-1/2 text-center md:text-left px-2 md:px-0`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Decorative line */}
          <div
            className="w-10 h-0.5 mb-5 mx-auto md:mx-0 rounded-full"
            style={{
              background: "linear-gradient(90deg, #f9c8d4, #f48fb1)",
            }}
          />

          <p
            className="text-lg sm:text-xl leading-loose italic min-h-[6rem]"
            style={{
              fontFamily: "var(--font-playfair)",
              color: "#6b3a46",
            }}
          >
            {displayed}
            {/* Blinking cursor while typing */}
            {!isDone && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                className="inline-block ml-0.5 align-baseline"
                style={{ color: "#f48fb1" }}
              >
                |
              </motion.span>
            )}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="min-h-screen py-16 md:py-24 px-6 md:px-12 lg:px-24"
      style={{ background: "linear-gradient(180deg, #fff5f7 0%, #fce4ec 50%, #fff5f7 100%)" }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="text-center mb-16 md:mb-24"
      >
        <p
          className="text-pink-300 text-xs tracking-[0.3em] uppercase mb-4 font-light"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          3 Tahun Perjalanan Kita
        </p>
        <h2
          className="text-4xl sm:text-5xl mb-5"
          style={{ fontFamily: "var(--font-playfair)", color: "#c4687a" }}
        >
          Our Memories
        </h2>
        <div
          className="w-16 h-0.5 mx-auto rounded-full"
          style={{ background: "linear-gradient(90deg, #f9c8d4, #f48fb1)" }}
        />
      </motion.div>

      {/* Memory cards */}
      <div className="max-w-4xl mx-auto space-y-20 md:space-y-32">
        {memories.map((memory, index) => (
          <MemoryCard key={memory.id} memory={memory} index={index} />
        ))}
      </div>

      {/* Closing message */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center mt-24 md:mt-36 pb-8"
      >
        <div
          className="w-16 h-0.5 mx-auto mb-8 rounded-full"
          style={{ background: "linear-gradient(90deg, #f9c8d4, #f48fb1)" }}
        />
        <p
          className="text-3xl sm:text-4xl italic mb-4"
          style={{ fontFamily: "var(--font-playfair)", color: "#c4687a" }}
        >
          &ldquo;Happy 3rd Anniversary sayangku, Vina Ocha&rdquo;
        </p>
        <p
          className="text-sm font-light tracking-widest text-pink-300 uppercase"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          Selalu dan selamanya ❤
        </p>
      </motion.div>
    </section>
  );
}
