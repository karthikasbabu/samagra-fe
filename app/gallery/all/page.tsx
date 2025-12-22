"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import styles from "./gallery-all.module.css";
import { ArrowRight } from "lucide-react";


type MediaItem = {
  id: string;
  src: string;
  categoryId: number | null;
  subTitle: string | null;
  year: number | null;
};

type StrapiGalleryEntry = {
  id: number;
  sub_title?: string | null;
  year?: number | null;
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
    name?: string;
  };
};


export default function GalleryAllPage() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const params = useSearchParams();

  const categoryId = Number(params.get("categoryId"));

  const rawCategoryName = params.get("categoryName");
  const categoryName = rawCategoryName
    ? decodeURIComponent(rawCategoryName)
    : "";

  const [items, setItems] = useState<MediaItem[]>([]);

  const normalize = useCallback(
    (url?: string) =>
      url?.startsWith("http") ? url : `${API_URL}${url}`,
    [API_URL]
  );

  /* =====================
     FETCH DATA
  ====================== */
  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API_URL}/api/galleries?populate=*`);
      const json = await res.json();

      const out: MediaItem[] = [];

      json.data?.forEach((entry: StrapiGalleryEntry) => {
        if (!entry.media) return;
        if (entry.category?.id !== categoryId) return;

        const formats = entry.media.formats || {};
        const best =
          formats.large?.url ||
          formats.medium?.url ||
          formats.small?.url ||
          formats.thumbnail?.url ||
          entry.media.url;

        out.push({
          id: String(entry.id),
          src: normalize(best),
          categoryId,
          subTitle: entry.sub_title ?? null,
          year: entry.year ?? null,
        });
      });

      setItems(out);
    };

    load();
  }, [API_URL, normalize, categoryId]);

  /* =====================
     GROUPING (WITH FALLBACK)
  ====================== */
  const groupedSections = useMemo(() => {
    const map = new Map<string, MediaItem[]>();

    items.forEach((item) => {
      // ✅ fallback when sub_title / year not added yet
      const key =
        item.subTitle && item.year
          ? `${item.subTitle} (${item.year})`
          : "Gallery";

      if (!map.has(key)) {
        map.set(key, []);
      }

      map.get(key)!.push(item);
    });

    return Array.from(map.entries());
  }, [items]);

  /* =====================
     RENDER
  ====================== */
  return (
    <>
      <Navbar />

      <main className={styles.page}>
        {/* MAIN CATEGORY TITLE */}
        {categoryName && (
          <h1 className={styles.mainTitle}>{categoryName}</h1>
        )}

        {/* SECTIONS */}
        {groupedSections.map(([title, sectionItems]) => {
          let place = "";
          let year = "";

          if (title !== "Gallery") {
            const parts = title.replace(")", "").split(" (");
            place = parts[0];
            year = parts[1];
          }

          return (
            <div key={title} className={styles.section}>
              {/* SECTION BAR */}
              <div className={styles.sectionBar}>
                <div className={styles.sectionLeft}>
                  {categoryName}
                </div>

                {title !== "Gallery" && (
                  <div className={styles.sectionRight}>
                    <span className={styles.location}>{place}</span>
                    <span className={styles.year}>({year})</span>
                  </div>
                )}
              </div>

              {/* IMAGE GRID */}
              <div className={styles.grid}>
               {sectionItems.slice(0, 3).map((item) => (
  <div
    key={item.id}
    className={styles.imageCard}
    onClick={() => setActiveImage(item.src)}
  >
    <img src={item.src} alt="" />
  </div>
))}


               <div
  className={styles.arrow}
  onClick={() => {
    const query = new URLSearchParams({
      categoryId: String(categoryId),
      categoryName: categoryName, 
      subTitle: place,
      year: String(year),
    }).toString();

    window.location.href = `/gallery/sub?${query}`;
  }}
  aria-label="View more images"
>
  <ArrowRight size={20} strokeWidth={2.2} />
</div>


              </div>
            </div>
          );
        })}
      </main>
{activeImage && (
  <div
    className={styles.lightboxBackdrop}
    onClick={() => setActiveImage(null)}
  >
    <div
      className={styles.lightboxInner}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className={styles.lightboxClose}
        onClick={() => setActiveImage(null)}
      >
        ✕
      </button>

      <img
        src={activeImage}
        className={styles.lightboxImage}
        alt=""
      />
    </div>
  </div>
)}

      <Footer />
    </>
  );
}
