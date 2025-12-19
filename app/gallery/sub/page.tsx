"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import styles from "./gallery-sub.module.css";

type MediaItem = {
  id: string;
  src: string;
};

export default function GallerySubPage() {
    const [activeImage, setActiveImage] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const params = useSearchParams();
const [resolvedCategoryName, setResolvedCategoryName] = useState("");

  const categoryId = Number(params.get("categoryId"));
 const rawCategoryName = params.get("categoryName");
const categoryName = rawCategoryName
  ? decodeURIComponent(rawCategoryName)
  : "";

  const subTitle = params.get("subTitle") || "";
  const year = params.get("year") || "";

  const [items, setItems] = useState<MediaItem[]>([]);

  const normalize = useCallback(
    (url?: string) =>
      url?.startsWith("http") ? url : `${API_URL}${url}`,
    [API_URL]
  );

  useEffect(() => {
  console.log("URL params:", {
    categoryId,
    rawCategoryName,
    subTitle,
    year,
  });
}, []);



  useEffect(() => {
    const load = async () => {
      const res = await fetch(`${API_URL}/api/galleries?populate=*`);
      const json = await res.json();

      const out: MediaItem[] = [];

      json.data?.forEach((entry: any) => {
        if (!entry.media) return;
        if (entry.category?.id !== categoryId) return;
        if (entry.sub_title !== subTitle) return;
        if (String(entry.year) !== String(year)) return;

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
        });
      });

      setItems(out);
    };

    load();
  }, [API_URL, normalize, categoryId, subTitle, year]);
  

  return (
    <>
      <Navbar />


      <main className={styles.page}>
    <h1 className={styles.mainTitle}>
  {categoryName}
</h1>

  <div className={styles.sectionBar}>
    <div className={styles.sectionLeft}>
 {categoryName}  
</div>


    <div className={styles.sectionRight}>
      <span className={styles.location}>{subTitle}</span>
      <span className={styles.year}>({year})</span>
    </div>
  </div>

  {/* GRID */}
  <div className={styles.grid}>
    {items.map((item) => (
      <div
        key={item.id}
        className={styles.imageCard}
        onClick={() => setActiveImage(item.src)}
      >
        <img src={item.src} alt="" />
      </div>
    ))}
  </div>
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
