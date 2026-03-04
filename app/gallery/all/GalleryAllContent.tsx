"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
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
  };
};

export default function GalleryAllContent() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const params = useSearchParams();

  const categoryId = Number(params.get("categoryId"));
  const categoryName = decodeURIComponent(params.get("categoryName") || "");

  const normalize = useCallback(
    (url?: string) =>
      url?.startsWith("http") ? url : `${API_URL}${url}`,
    [API_URL]
  );

  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API_URL}/api/galleries?populate=*&pagination[pageSize]=500`);
      const json = await res.json();

      const out: MediaItem[] = [];

      json.data?.forEach((entry: StrapiGalleryEntry) => {
        if (!entry.media) return;
        if (entry.category?.id !== categoryId) return;

        const mediaList = Array.isArray(entry.media) ? entry.media : [entry.media];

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

  out.push({
    id: `${entry.id}-${media.url}`,
    src: normalize(best),
    categoryId,
    subTitle: entry.sub_title ?? null,
    year: entry.year ?? null,
  });
});
      });

      setItems(out);
    };

    load();
  }, [API_URL, normalize, categoryId]);

  const groupedSections = useMemo(() => {
    const map = new Map<string, MediaItem[]>();

    items.forEach((item) => {
      const key =
        item.subTitle && item.year
          ? `${item.subTitle} (${item.year})`
          : "Gallery";

      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    });

    return Array.from(map.entries());
  }, [items]);

  return (
    <div className={styles.page}>
      {categoryName && (
        <h1 className={styles.mainTitle}>{categoryName}</h1>
      )}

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
            <div className={styles.sectionBar}>
              <div className={styles.sectionLeft}>{categoryName}</div>

              {title !== "Gallery" && (
                <div className={styles.sectionRight}>
                  <span className={styles.location}>{place}</span>
                  <span className={styles.year}>({year})</span>
                </div>
              )}
            </div>

            <div className={styles.grid}>
              {sectionItems.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className={styles.imageCard}
                  onClick={() => setActiveImage(item.src)}
                >
                 {item.src && <img src={item.src} alt="" />}
                </div>
              ))}

              <div
                className={styles.arrow}
                onClick={() => {
                  const query = new URLSearchParams({
                    categoryId: String(categoryId),
                    categoryName,
                    subTitle: place,
                    year,
                  }).toString();

                  window.location.href = `/gallery/sub?${query}`;
                }}
              >
                <ArrowRight size={20} strokeWidth={2.2} />
              </div>
            </div>
          </div>
        );
      })}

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
    </div>
  );
}
