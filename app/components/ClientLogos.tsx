"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import styles from "../../styles/Home.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const logos = [
  "AGTE-01.png",
  "Almaraghi.png",
  "Alzico-01.png",
  "Best Bakery-01.png",
  "Cigma-01.png",
  "Danat Group-01.png",
  "Diaz Invest-01.png",
  "Essar-01.png",
  "Greentech-01.png",
  "Kabani-01.png",
  "Kallat-01.png",
  "Lakshya-01.png",
  "Ma_din Polytechnic College-01.png",
  "Mother_s-01.png",
  "Navio-01.png",
  "Parambadan-01.png",
  "Pradeep-01.png",
  "Silver Line-01.png",
  "Toughie-01.png",
  "Univend-01.png",
];

export default function ClientLogos() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPaused, setPaused] = useState(false);

  // Pause on hover
  const handleMouseEnter = () => setPaused(true);
  const handleMouseLeave = () => setPaused(false);

  // Manual Scroll Buttons
  const scrollLeft = () => {
    containerRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };
  const scrollRight = () => {
    containerRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  // Drag to scroll
  useEffect(() => {
    const slider = containerRef.current;
    if (!slider) return;

    let isDown = false;
    let startX: number;
    let scrollLeftSave: number;

    slider.addEventListener("mousedown", (e: any) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeftSave = slider.scrollLeft;
    });

    slider.addEventListener("mouseleave", () => (isDown = false));
    slider.addEventListener("mouseup", () => (isDown = false));

    slider.addEventListener("mousemove", (e: any) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeftSave - walk;
    });
  }, []);

  return (
    <section className={styles.clientLogos}>
      <h3>We are happy to work with incredible clients</h3>
      <p>Samagra&apos;s Business 360 helped us double our revenue in 1 year.</p>

      <div className={styles.sliderWrapper}>
        <button aria-label="Scroll Left" className={styles.leftBtn} onClick={scrollLeft}>
          <ChevronLeft size={28} />
        </button>

        <div
          className={styles.slider}
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={styles.sliderTrack}
            ref={trackRef}
            style={{
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className={styles.logoCard}>
                <Image
                  src={`/images/clients/${logo}`}
                  alt="Client Logo"
                  width={200}
                  height={120}
                  unoptimized
                  className={styles.logoImg}
                />
              </div>
            ))}
          </div>
        </div>

        <button aria-label="Scroll Right" className={styles.rightBtn} onClick={scrollRight}>
          <ChevronRight size={28} />
        </button>

        <div className={styles.fadeLeft}></div>
        <div className={styles.fadeRight}></div>
      </div>
    </section>
  );
}
