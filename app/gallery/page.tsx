"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./gallery.module.css";
import { useRouter } from "next/navigation";
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";

type MediaItem = {
  id: string;
  src: string;
  poster?: string;
  categoryId: number | null;
  categoryName: string;
};

type StrapiGalleryEntry = {
  id: number;
  media?: {
    url: string;
    formats?: {
      large?: { url: string };
      medium?: { url: string };
      small?: { url: string };
      thumbnail?: { url: string };
    };
  } | any[];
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
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const router = useRouter();

  const normalize = useCallback(
    (url: string | null | undefined) => {
      if (!url) return "";
      if (url.startsWith("http")) return url;
      return `${API_URL}${url}`;
    },
    [API_URL]
  );

  const handleViewMore = () => {
    if (!selectedCategory) return;

    const category = categories.find((c) => c.id === selectedCategory);
    if (!category) return;

    const query = new URLSearchParams({
      categoryId: String(category.id),
      categoryName: category.name,
    }).toString();

    router.push(`/gallery/all?${query}`);
  };

  // FETCH GALLERY
  useEffect(() => {
    const load = async () => {
      setLoading(true);

      try {
        const res = await fetch(
          `${API_URL}/api/galleries?populate=*&pagination[pageSize]=500`
        );
        const json = await res.json();

        const out: MediaItem[] = [];

        json.data?.forEach((entry: StrapiGalleryEntry) => {
          const mediaList = Array.isArray(entry.media)
            ? entry.media
            : [entry.media];

          mediaList.forEach((media) => {
            if (!media) return;

            const formats = media.formats || {};
            const best =
              formats.large?.url ||
              formats.medium?.url ||
              formats.small?.url ||
              formats.thumbnail?.url ||
              media.url;

            if (!best) return;

            const src = normalize(best);
            const poster = normalize(formats.thumbnail?.url || media.url);

            const categoryId = entry.category?.id ?? null;
            const categoryName = entry.category?.name ?? "Uncategorized";

            out.push({
              id: `${entry.id}-${media.url}`,
              src,
              poster,
              categoryId,
              categoryName,
            });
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

  // UNIQUE CATEGORIES
  const categories = useMemo(() => {
    const map = new Map();
    items.forEach((i) => i.categoryId && map.set(i.categoryId, i.categoryName));
    return [...map.entries()].map(([id, name]) => ({ id, name }));
  }, [items]);

  useEffect(() => {
    if (categories.length > 0 && selectedCategory === null) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  const filtered = items.filter((i) => {
    if (selectedCategory !== null && i.categoryId !== selectedCategory)
      return false;
    return true;
  });

  const PREVIEW_COUNT = 15;
  const previewItems = filtered.slice(0, PREVIEW_COUNT);

  return (
    <>
      <Navbar />

      <main className={styles.pageWrap}>
        {/* HERO */}
        <section className={styles.heroSection}>
          <div className={styles.heroGradient} aria-hidden="true" />
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Gallery</h1>
            <p className={styles.heroSubtitle}>Explore our photo gallery</p>
          </div>
        </section>

        {/* GRID */}
        <section className={styles.gridSection}>
          <div className={styles.sharedContainer}>
            {/* categories */}
            <div className={styles.categoryNav}>
              {categories.map((c) => (
                <span
                  key={c.id}
                  className={`${styles.categoryItem} ${
                    selectedCategory === c.id ? styles.active : ""
                  }`}
                  onClick={() => setSelectedCategory(c.id)}
                >
                  <span>{c.name}</span>
                </span>
              ))}
            </div>

            {/* images */}
            <div className={styles.grid}>
              {previewItems.map((it) => (
                <div
                  key={it.id}
                  className={styles.card}
                  onClick={() => setSelectedMedia(it)}
                >
                  {it.src && (
                    <img
                      src={it.src}
                      className={styles.media}
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className={styles.viewMoreWrapper}>
              <button className={styles.viewMoreBtn} onClick={handleViewMore}>
                View More
              </button>
            </div>
          </div>
        </section>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {selectedMedia && (
            <motion.div
              className={styles.lightboxBackdrop}
              onClick={() => setSelectedMedia(null)}
            >
              <div
                className={styles.lightboxInner}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedMedia.src}
                  className={styles.lightboxMedia}
                />

                <button
                  className={styles.closeBtn}
                  onClick={() => setSelectedMedia(null)}
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}