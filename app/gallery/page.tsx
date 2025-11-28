"use client";

import React, { useEffect, useMemo, useState, useRef, useCallback  } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./gallery.module.css";
import Image from "next/image";


type MediaItem = {
  id: string;
  type: "picture" | "video";
  src: string;
  poster?: string;
  categoryId: number | null;
  categoryName: string;
};

type StrapiGalleryEntry = {
  id: number;
  type?: string;
  media?: {
    url: string;
    formats?: {
      large?: { url: string };
      medium?: { url: string };
      small?: { url: string };
      thumbnail?: { url: string };
    };
  };
  category?: {
    id: number;
    name: string;
  };
};


export default function GalleryPage() {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const [activeTab, setActiveTab] = useState<"pictures" | "videos">("pictures");
  const [selectedCategory, setSelectedCategory] = useState<number | "all">("all");

  const videoRefs = useRef<HTMLVideoElement[]>([]);


  const HERO_IMAGE_PATH = "/images/about.jpg";

  const normalize = useCallback((url: string | null | undefined) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${API_URL}${url}`;
}, [API_URL]);



  // ✔ FETCH STRAPI v5 GALLERY
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/galleries?populate=*`);
        const json = await res.json();

        const out: MediaItem[] = [];

        json.data?.forEach((entry: StrapiGalleryEntry) => {
          const type = entry.type === "video" ? "video" : "picture";

          const media = entry.media;
          if (!media) return;

          // pick best format
          const formats = media.formats || {};
          const best =
            formats.large?.url ||
            formats.medium?.url ||
            formats.small?.url ||
            formats.thumbnail?.url ||
            media.url;

          const src = normalize(best);
          const poster = normalize(formats.thumbnail?.url || media.url);

          const categoryId = entry.category?.id ?? null;
          const categoryName = entry.category?.name ?? "Uncategorized";

          out.push({
            id: String(entry.id),
            type,
            src,
            poster,
            categoryId,
            categoryName,
          });
        });

        setItems(out);
      } catch (e) {
        console.error("Gallery load error:", e);
      }

      setLoading(false);
    };

    load();
  }, [API_URL, normalize]);

  // ✔ unique categories
  const categories = useMemo(() => {
    const map = new Map();
    items.forEach((i) => i.categoryId && map.set(i.categoryId, i.categoryName));
    return [...map.entries()].map(([id, name]) => ({ id, name }));
  }, [items]);

  // ✔ filter
  const filtered = items.filter((i) => {
    if (activeTab === "pictures" && i.type !== "picture") return false;
    if (activeTab === "videos" && i.type !== "video") return false;
    if (selectedCategory !== "all" && i.categoryId !== selectedCategory) return false;
    return true;
  });

   useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;  // ✔ typed
        if (entry.isIntersecting) {
          if (video.dataset.src) {
            video.src = video.dataset.src;
            video.removeAttribute("data-src");
          }
          observer.unobserve(video);
        }
      });
    },
    { threshold: 0.3 }
  );

  videoRefs.current.forEach((video) => {
    if (video) observer.observe(video);
  });

  return () => observer.disconnect();
}, [filtered]);

  return (
    <>
      <Navbar />

      <main className={styles.pageWrap}>
        {/* HERO */}
        <section className={styles.heroSection}>
          <Image
  src={HERO_IMAGE_PATH}
  alt="Gallery Hero"
  className={styles.heroImage}
  width={1920}
  height={1080}
  priority
/>


          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Gallery</h1>
            <p className={styles.heroSubtitle}>Explore pictures and videos</p>

            {/* toggle */}
            <div className={styles.toggleWrapper}>
              <div className={styles.togglePillar}>
                <div
                  className={`${styles.toggleOption} ${activeTab === "pictures" ? styles.active : ""}`}
                  onClick={() => setActiveTab("pictures")}
                >
                  Pictures
                </div>

                <div
                  className={`${styles.toggleOption} ${activeTab === "videos" ? styles.active : ""}`}
                  onClick={() => setActiveTab("videos")}
                >
                  Videos
                </div>

                <motion.div
                  className={styles.toggleIndicator}
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  style={{ left: activeTab === "pictures" ? "2px" : "calc(50% + 2px)" }}
                />
              </div>
            </div>

            {/* categories */}
            <div className={styles.categoryRow}>
              <label>Category :</label>
              <select
                value={selectedCategory === "all" ? "" : selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value === "" ? "all" : Number(e.target.value))
                }
                className={styles.categorySelect}
              >
                <option value="">All</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* GRID */}
        <section className={styles.gridSection}>
          {loading ? (
            <p>Loading...</p>
          ) : filtered.length === 0 ? (
            <p>No items found</p>
          ) : (
            <div className={styles.grid}>
              {filtered.map((it, index) => (
  <div key={it.id} className={styles.card} onClick={() => setSelectedMedia(it)}>
    {it.type === "picture" ? (
      <img src={it.src} className={styles.media} loading="lazy" />
    ) : (
      <div className={styles.videoWrapper}>
       <video
  ref={(el) => {
    if (el) videoRefs.current[index] = el;
  }}
  src={it.src}          // <-- IMPORTANT: load actual video immediately
  preload="auto"        // <-- IMPORTANT: loads first frame normally
  muted
  playsInline
  className={styles.media}
  onClick={(e) => {
    const video = e.currentTarget;
    video.play();
    video.parentElement?.classList.add(styles.playing);
  }}
/>
<div className={styles.playButton}></div>

        <div className={styles.playButton}></div>
      </div>
    )}
  </div>
))}

            </div>
          )}
        </section>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {selectedMedia && (
            <motion.div className={styles.lightboxBackdrop} onClick={() => {
  // reset play icon
  const wrappers = document.querySelectorAll(`.${styles.videoWrapper}`);
  wrappers.forEach(w => w.classList.remove(styles.playing));

  // pause all videos
  const videos = document.querySelectorAll("video");
  videos.forEach(v => {
    v.pause();
    v.currentTime = 0;
  });

  setSelectedMedia(null);
}}>
              <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
                {selectedMedia.type === "video" ? (
                  <video src={selectedMedia.src} controls autoPlay className={styles.lightboxMedia} />
                ) : (
                  <img src={selectedMedia.src} className={styles.lightboxMedia} />
                )}
               <button
    className={styles.closeBtn}
    onClick={(e) => {
      e.stopPropagation();

      const wrappers = document.querySelectorAll(`.${styles.videoWrapper}`);
      wrappers.forEach(w => w.classList.remove(styles.playing));

      const videos = document.querySelectorAll("video");
      videos.forEach(v => {
        v.pause();
        v.currentTime = 0;
      });

      setSelectedMedia(null);
    }}
  >
    ✕
  </button>



              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
