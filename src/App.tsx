import { Heart, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- 1. IMPORTANDO AS 18 IMAGENS (A até R) ---
import f1 from "./assets/a.png";
import f2 from "./assets/b.png";
import f3 from "./assets/c.jpg";
import f4 from "./assets/d.jpg";
import f5 from "./assets/e.jpg";
import f6 from "./assets/f.jpg";
import f7 from "./assets/g.jpg";
import f8 from "./assets/h.jpg";
import f9 from "./assets/i.jpg";
import f10 from "./assets/j.jpg";
import f11 from "./assets/k.jpg";
import f12 from "./assets/l.jpg";
import f13 from "./assets/m.jpg";
import f14 from "./assets/n.jpg";
import f15 from "./assets/o.jpg";
import f16 from "./assets/p.jpg";
import f17 from "./assets/q.jpg";
import f18 from "./assets/r.jpg";

// --- 2. TIPAGENS ---
interface Foto {
  id: number;
  url: string;
  legenda: string;
  mensagemDestaque: string;
}

// --- 3. DADOS ATUALIZADOS COM EMOJIS ---
const nossasFotos: Foto[] = [
  {
    id: 1,
    url: f1,
    legenda: "Nosso início 🌱",
    mensagemDestaque: "Onde tudo começou a fazer sentido! ✨",
  },
  {
    id: 2,
    url: f2,
    legenda: "Primeiro janta na sua casa 🍝",
    mensagemDestaque: "Nossa primeira janta juntos! 🍷🏠",
  },
  {
    id: 3,
    url: f3,
    legenda: "Tempo juntos ☁️",
    mensagemDestaque: "Ficar deitadinho ao seu lado é reconfortante. 🛋️💤",
  },
  {
    id: 4,
    url: f4,
    legenda: "Que olhares 👀",
    mensagemDestaque:
      "Van Gogh amou o amarelo, mas teria pintado o mundo de castanho se conhecesse os teus olhos. 🌻🎨",
  },
  {
    id: 5,
    url: f5,
    legenda: "Paz 🕊️",
    mensagemDestaque: "Meu lugar favorito é qualquer lugar contigo. 🌍❤️",
  },
  {
    id: 6,
    url: f6,
    legenda: "Cumplicidade 🤝",
    mensagemDestaque: "Parceiros em tudo, hoje e sempre. 🔐♾️",
  },
  {
    id: 7,
    url: f7,
    legenda: "Seu abraço 🫂",
    mensagemDestaque: "Seu abraço é o melhor lugar do mundo. 🌎💖",
  },
  {
    id: 8,
    url: f8,
    legenda: "Que fotão 📸",
    mensagemDestaque: "Você me deixa todo pirimpimpim. ✨😍",
  },
  {
    id: 9,
    url: f9,
    legenda: "Família 👨‍👩‍👧",
    mensagemDestaque: "Você será uma ótima mãe, amor. 🍼🧸",
  },
  {
    id: 10,
    url: f10,
    legenda: "Festas juntos 🥳",
    mensagemDestaque: "As festas só começam quando te encontro. 🥂💃",
  },
  {
    id: 11,
    url: f11,
    legenda: "Skincare 🧖‍♀️",
    mensagemDestaque: "Seu rostinho é tão perfeito. ✨🫧",
  },
  {
    id: 12,
    url: f12,
    legenda: "Você é minha companhia 👫",
    mensagemDestaque: "Nunca mais me senti sozinho ao seu lado. 🌟🛡️",
  },
  {
    id: 13,
    url: f13,
    legenda: "Nossos momentos felizes 😄",
    mensagemDestaque: "Eu e minha Maria Chiquinha. 👧🎀",
  },
  {
    id: 14,
    url: f14,
    legenda: "Nosso futuro 🏡",
    mensagemDestaque: "Amo pensar no nosso futuro juntos. 🌅💍",
  },
  {
    id: 15,
    url: f15,
    legenda: "Aventuras ✈️",
    mensagemDestaque: "Quero viajar e conhecer o mundo contigo. 🎒🗺️",
  },
  {
    id: 16,
    url: f16,
    legenda: "Casalzão 👩‍❤️‍👨",
    mensagemDestaque: "Cada detalhe seu é uma perfeição. 💎🔥",
  },
  {
    id: 17,
    url: f17,
    legenda: "Sorvetinhoooo 🍦",
    mensagemDestaque: "Que tenhamos muito mais pela frente. 🍧😋",
  },
  {
    id: 18,
    url: f18,
    legenda: "Eternidade ⏳",
    mensagemDestaque: "Eu te amo mais a cada dia. ❤️‍🔥♾️",
  },
];

// --- 4. GERAÇÃO DOS CORAÇÕES ---
const coracoesGerados = [...Array(30)].map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: Math.random() * 20 + 10,
  duration: Math.random() * 15 + 10,
  delay: Math.random() * 10,
  opacity: Math.random() * 0.3 + 0.1,
  xOffset: Math.random() * 50 - 25,
}));

const FloatingHearts = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {coracoesGerados.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-10%]"
          style={{ left: heart.left, opacity: heart.opacity }}
          animate={{
            y: ["0vh", "-120vh"],
            x: [0, heart.xOffset, 0],
            rotate: [0, 45, -45, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Heart size={heart.size} className="fill-white text-white" />
        </motion.div>
      ))}
    </div>
  );
};

// --- 5. COMPONENTE PRINCIPAL ---
function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () =>
    setCurrentIndex((prev) => (prev + 1) % nossasFotos.length);
  const prevImage = () =>
    setCurrentIndex(
      (prev) => (prev - 1 + nossasFotos.length) % nossasFotos.length,
    );

  const rolarParaGaleria = () => {
    document.getElementById("galeria")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen font-poppins text-white selection:bg-white selection:text-amor-deep">
      <div className="fixed inset-0 z-[-1] bg-animated-gradient opacity-95" />
      <FloatingHearts />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <h1 className="font-playfair text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
            Você & Eu
          </h1>
          <p className="text-xl md:text-2xl font-light tracking-wide max-w-2xl mb-12 opacity-90 drop-shadow-md">
            Nossa história em um breve momento em nossas fotinhas! 📸✨
          </p>
          <motion.button
            onClick={rolarParaGaleria}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-white/20 backdrop-blur-md border border-white/50 rounded-full font-medium text-lg flex items-center gap-3 transition-all hover:bg-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          >
            Ver Nossa História 💖
            <ChevronDown className="group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      </section>

      {/* Galeria Carrossel */}
      <main
        id="galeria"
        className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden"
      >
        <div className="relative w-full max-w-[1400px] h-[55vh] md:h-[65vh] flex items-center justify-center perspective-1000">
          <button
            onClick={prevImage}
            className="absolute left-4 md:left-12 z-50 p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 text-white hover:bg-white/30 transition-all shadow-xl"
          >
            <ChevronLeft size={32} />
          </button>

          {nossasFotos.map((foto, index) => {
            let offset = index - currentIndex;
            const half = Math.floor(nossasFotos.length / 2);
            if (offset > half) offset -= nossasFotos.length;
            if (offset < -half) offset += nossasFotos.length;

            const isActive = offset === 0;

            return (
              <motion.div
                key={foto.id}
                onClick={() => !isActive && setCurrentIndex(index)}
                drag={isActive ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) nextImage();
                  if (info.offset.x > 50) prevImage();
                }}
                animate={{
                  x: `${offset * 100}%`,
                  scale: isActive ? 1 : 0.75,
                  opacity: isActive ? 1 : 0.4,
                  zIndex: isActive ? 20 : 10 - Math.abs(offset),
                  filter: isActive ? "blur(0px)" : "blur(4px)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`absolute w-[80vw] md:w-[400px] lg:w-[450px] h-full overflow-hidden cursor-pointer
                  ${isActive ? "shadow-[0_10px_20px_rgba(0,0,0,0.1)]" : ""}`}
              >
                <img
                  src={foto.url}
                  alt={foto.legenda}
                  className={`w-full h-full object-contain pointer-events-none rounded-[2rem] ${
                    isActive
                      ? "border border-white/30"
                      : "border border-transparent"
                  }`}
                />
              </motion.div>
            );
          })}

          <button
            onClick={nextImage}
            className="absolute right-4 md:right-12 z-50 p-3 md:p-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 text-white hover:bg-white/30 transition-all shadow-xl"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Texto Dinâmico */}
        <div className="mt-16 h-40 md:h-48 flex flex-col items-center text-center max-w-4xl px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="flex flex-col items-center gap-4"
            >
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white font-bold drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                {nossasFotos[currentIndex].legenda}
              </h2>
              <p className="font-poppins text-xl md:text-2xl lg:text-3xl text-white/90 font-light italic leading-relaxed drop-shadow-md">
                {nossasFotos[currentIndex].mensagemDestaque}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="relative z-10 text-center pb-12">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 font-light shadow-lg">
          Feito com <Heart size={16} className="fill-white animate-pulse" /> por
          Ricardo 🌹
        </div>
      </footer>
    </div>
  );
}

export default App;
