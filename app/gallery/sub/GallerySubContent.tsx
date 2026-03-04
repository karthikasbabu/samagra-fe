"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./gallery-sub.module.css";

type MediaItem = {
  id: string;
  src: string;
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

export default function GallerySubContent() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const params = useSearchParams();

  const categoryId = Number(params.get("categoryId"));
  const categoryName = decodeURIComponent(params.get("categoryName") || "");
  const subTitle = params.get("subTitle") || "";
  const year = params.get("year") || "";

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
        if (entry.sub_title !== subTitle) return;
        if (String(entry.year) !== String(year)) return;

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
  });
});
      });

      setItems(out);
    };

    load();
  }, [API_URL, normalize, categoryId, subTitle, year]);

 return (
  <div className={styles.page}>

    <h1 className={styles.mainTitle}>{categoryName}</h1>

    <div className={styles.sectionBar}>
      <div className={styles.sectionLeft}>{categoryName}</div>

      <div className={styles.sectionRight}>
        <span className={styles.location}>{subTitle}</span>
        <span className={styles.year}>({year})</span>
      </div>
    </div>

    <div className={styles.grid}>
      {items.map((item) => (
        <div
          key={item.id}
          className={styles.imageCard}
          onClick={() => setActiveImage(item.src)}
        >
          {item.src && <img src={item.src} alt="" />}
        </div>
      ))}
    </div>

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
