"use client";
import { useState, useEffect, useRef } from "react";

import { ArrowLeft, ArrowRight, X  } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "../../styles/Home.module.css";

const testimonials = [
  {
    name: "Mr. Joby Mathew",
    title: "Managing Director, D'LIFE Home Interiors, Ernakulam, Kerala",
    quote:
      "Madhu Bhaskaran has been with us for several years, inspiring and motivating our team. His contribution has helped D'LIFE become the largest home interior furnishing company in Kerala. He truly knows the secret of exploring the hidden treasure within.",
    image: "/images/womensmiling.png",
  },
  {
    name: "Mr.Harshad",
    title: "Director, Brillianz and leaders group, UAE.",
    quote:
      "Outstanding master of his craft; incredibly bright with a treasure trove of knowledge; expert in changing human lives with his words, spontaneous personality that keep people positive. Mr. Madhu Bhaskaran is such a brilliant personality. I wish him all the best for his new venture Samagra. Let his magic turn the lives and bring up new talents.",
    image: "/images/testimonial2.png",
  },
  {
    name: "Tharun Saji",
    title: "Founder-Eco Power Solutions Angamaly, Ernakulam",
    quote:
      "Like the name suggests Business 360, It covers everything about business in a small capsule.",
    image: "/images/testimonial3.png",
  },
  {
    name: "Baiju P F",
    title: "Managing Director, Classic Surgicals, Kottayam, Kerala India",
    quote:
      "SPACE is the refuge for solo entrepreneurs. SPACE is a boon for the less business education. SPACE is the answer to our inventory, sales, employees and financial and dealings with partners doubts.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Muhammed Kallat",
    title: "Managing Director, Eurotech Groups,Doha, Qatar",
    quote:
      "Dear Madhu Baskaran Sir, I want to thank you for all you have taught me in Business. The Knowledge and Wisdom you have imparted upon me has been a great help and support me in these Last 3 Months . I believe my Success due to your sincere support and mentorship. I want to express my deepest gratitude for believing in me.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Sunil Augustine",
    title: "Founder, Teresa Designers, Thodupuzha, Kerala India",
    quote:
      "I am so excited to be a part of Space community. For me, this is a great opportunity to learn more from our mentor Madhu sir, and from the experiences of great entrepreneurs. Space is my second family where we can trust each other and discuss our business challenges and get solutions. Weekly Space meetings always gives us great experience and help us to grow more.",
    image: "/images/testimonial4.png",
  },
  {
    name: "M Jayachandran",
    title: "Music Director",
    quote:
      "Madhu Bhaskaran is one of the most wonderful persons I have met in my life. His theories on how to succeed in life and live with joy have always inspired me. I request the younger generation to listen to him, experience his wisdom and make life more worthwhile.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Mohammed Ashraf",
    title: "Entrepreneur - Neo Hospitals, Abu Dhabi",
    quote:
      "Business 360 is a shortcut to bring our business closer together and in order to bring it to a professional line.",
    image: "/images/testimonial4.png",
  },
  {
    name: "Vishnu",
    title: "Founder & CEO at LIVRO Shipping L.L.C – Dubai, UAE",
    quote:
      "I am very glad to inform that attending Business 360 has been a total game changer in terms of the business concept I was having. It has given me deep insight about how company values have to be planned, steps to follow for recruitment process and Importance of company scaling at the right time and much more.",
    image: "/images/testimonial4.png",
  },
];

const videos = [
  { id: 1, url: "/videos/BTTNL feedback video.1.mp4" },
  { id: 2, url: "/videos/E-Self Mastery- feedback video.mp4" },
  { id: 3, url: "/videos/EEP tamil - feedback video Social media.mp4" },
  { id: 4, url: "/videos/Feedback video.2.mp4" },
  { id: 5, url: "/videos/PDTSD-feadback.mp4" },
  { id: 6, url: "/videos/Sales Feedback Reels 1.mp4" },
  { id: 7, url: "/videos/Sales Feedback Reels 2.mp4" },
  { id: 8, url: "/videos/SALES Feedback VIDEO.mp4" },
  { id: 9, url: "/videos/Sales Re-engineering Coimbatore 2025 - feedback video. 2.mp4" },
  { id: 10, url: "/videos/BTTNL feedback video.2.mp4" },
];

export default function ClientTestimonial() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [modalVideo, setModalVideo] = useState<string | null>(null);

  // refs for scrolling
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const autoPausedRef = useRef(false); // temporary pause (e.g., after arrow click)
  const lastTimestamp = useRef<number | null>(null);

  // testimonial nav
  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // auto rotate testimonials
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [paused]);

  // continuous auto scroll implementation (seamless loop)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // duplicate children are already rendered (we render videos twice below)
    const speedPixelsPerSecond = 45; // adjust scroll speed here
    let singleLoopWidth = container.scrollWidth / 2; // because we duplicate

    // in case layout/width changes (responsive), recalc on resize
    const recompute = () => {
      singleLoopWidth = container.scrollWidth / 2;
    };
    window.addEventListener("resize", recompute);

    const step = (timestamp: number) => {
      if (paused || autoPausedRef.current) {
        lastTimestamp.current = timestamp;
        rafRef.current = requestAnimationFrame(step);
        return;
      }

      if (lastTimestamp.current == null) lastTimestamp.current = timestamp;
      const dt = (timestamp - lastTimestamp.current) / 1000; // seconds
      lastTimestamp.current = timestamp;

      // move scroll
      container.scrollLeft += speedPixelsPerSecond * dt;

      // wrap-around seamless loop
      if (container.scrollLeft >= singleLoopWidth) {
        container.scrollLeft -= singleLoopWidth;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", recompute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  // helper to perform manual scroll by pixels and temporarily pause auto-scroll
  const manualScrollBy = (delta: number) => {
    const container = scrollRef.current;
    if (!container) return;
    // temporarily pause auto-scroll for 1.2s
    autoPausedRef.current = true;
    if (rafRef.current) {
      // keep RAF running but it checks autoPausedRef to skip movement
      lastTimestamp.current = null;
    }
    container.scrollBy({ left: delta, behavior: "smooth" });

    // unpause after short delay
    window.setTimeout(() => {
      autoPausedRef.current = false;
    }, 1200);
  };

  const onArrowLeft = () => {
    // scroll left by one card width (use computed width of one child)
    const container = scrollRef.current;
    if (!container) return;
    const firstChild = container.querySelector<HTMLElement>("div[data-card]");
    const cardWidth = firstChild ? firstChild.offsetWidth + parseInt(getComputedStyle(firstChild).marginRight || "16") : 420;
    manualScrollBy(-cardWidth);
  };

  const onArrowRight = () => {
    const container = scrollRef.current;
    if (!container) return;
    const firstChild = container.querySelector<HTMLElement>("div[data-card]");
    const cardWidth = firstChild ? firstChild.offsetWidth + parseInt(getComputedStyle(firstChild).marginRight || "16") : 420;
    manualScrollBy(cardWidth);
  };

  // render testimonials
  const { name, title, quote } = testimonials[index];

  return (
    <section
      className="py-20 bg-gradient-to-b from-blue-50 to-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Testimonials (full width) */}
      <div className="container mx-auto px-6 text-center max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-800">
          What Our Clients Say
        </h2>
        <h3 className="text-lg text-gray-600 mb-10">
          These Growth Stories Inspire Us Every Day
        </h3>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="px-4"
          >
            <blockquote className="text-xl md:text-2xl italic text-gray-700 leading-relaxed mb-6">
              “{quote}”
            </blockquote>
            <p className="text-gray-800 font-semibold">
              {name} • <span className="text-gray-500">{title}</span>
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-6 mt-10">
          <button
            className="p-3 rounded-full bg-blue-600 hover:bg-blue-700 transition"
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="text-white" />
          </button>

          <button
            className="p-3 rounded-full bg-blue-600 hover:bg-blue-700 transition"
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            aria-label="Next testimonial"
          >
            <ArrowRight className="text-white" />
          </button>
        </div>
      </div>

      {/* Video carousel */}
      <div className="mt-24 px-6 max-w-7xl mx-auto relative">
        <h2 className="text-2xl md:text-3xl font-semibold text-center mb-10 text-gray-800">
          Watch Our Video Testimonials
        </h2>

        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={onArrowLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-blue-600 p-3 rounded-full text-white hover:bg-blue-700"
            aria-label="Scroll left"
          >
            <ArrowLeft />
          </button>

          {/* Right Arrow */}
          <button
            onClick={onArrowRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-blue-600 p-3 rounded-full text-white hover:bg-blue-700"
            aria-label="Scroll right"
          >
            <ArrowRight />
          </button>

          {/* Scroll area (we render the videos array twice for seamless loop) */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar py-4"
            // prevent accidental text selection while dragging
            onMouseDown={(e) => e.preventDefault()}
          >
            {[...videos, ...videos].map((video, idx) => (
              <motion.div
                data-card
                key={idx}
                className="min-w-[360px] md:min-w-[460px] h-[420px] md:h-[620px] rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                whileHover={{ scale: 1.03 }}
                onClick={() => setModalVideo(video.url)}
              >
                <video
                  src={video.url}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  autoPlay
                  playsInline
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* modal */}
      <AnimatePresence>
        {modalVideo && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalVideo(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalVideo(null)}
                className="absolute top-4 right-4 z-30 bg-white rounded-full p-2"
                aria-label="Close video"
              >
                <X />
              </button>

              <video
                src={modalVideo}
                controls
                autoPlay
                className="w-full h-[70vh] md:h-[80vh] object-contain bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* inline styles to hide scrollbar cross-browser */}
      <style jsx>{`
        .no-scrollbar {
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none; /* IE 10+ */
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none; /* Chrome/Safari/Webkit */
        }
      `}</style>
    </section>
  );
}