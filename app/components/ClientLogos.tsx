"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import styles from "../../styles/Home.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

const logos = [
  "AGTE-01.png","Almaraghi.png","IMG_8947 - Vishnu S 1.png","OPUS LOGO_00001.png","Oxy Valley Logo.png", "womonex gold.png", "bluedot_final_logo - Nijil Tharakandathil.png", "BOSQ LOGO COLOUR VALUE-01 - OPERATIONS MANAGER.png", "DAC logo - Dr George Koluthara.png", "ELSOL LOGO-01 - Libin Boban (1).png", "Euro Tech New Logo - MUHAMMED KALLAT.png", "Fi-Tec Logo- Latest 2018 - Jayachandran KP.png", "German_Parts_Logo_Final-01_result - Irshad Shihabudeen (1).png", "IMG_3249 - Charles Thayil.png","IMG_6462 - Sajan Ashok Tradelines.png", "IMG_6806 - irfan rahman.png",
  "Diaz Invest-01.png","Essar-01.png", "PRAYANA LOGO - rathish vr.png","SERAH OPTICALS_LOGO.png","TAJ_Furniture.png",
  "Greentech-01.png","Kabani-01.png","Kallat-01.png","Lakshya-01.png",
  "Ma_din Polytechnic College-01.png","Mother_s-01.png","Navio-01.png",
  "Parambadan-01.png","Pradeep-01.png","Silver Line-01.png",
  "Toughie-01.png","Univend-01.png",
];

function ClientLogos() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setPaused] = useState(false);
  

  // Intersection observer to trigger animations / preload behavior
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Auto-scroll (pauses on hover)
  useEffect(() => {
    let rafId = 0;
    const step = () => {
      const slider = containerRef.current;
      if (!slider || isPaused || !isVisible) {
        rafId = requestAnimationFrame(step);
        return;
      }

      // gentle auto-scroll
      slider.scrollLeft += 0.6;

      // wrap-around when reaching end
      if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 1) {
        slider.scrollLeft = 0;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isVisible]);

  // Drag to scroll
  useEffect(() => {
    const slider = containerRef.current;
    if (!slider) return;

    let down = false;
    let startX = 0;
    let scrollStart = 0;

    const onDown = (e: MouseEvent) => {
      down = true;
      startX = e.pageX - slider.getBoundingClientRect().left;
      scrollStart = slider.scrollLeft;
    };

    const onUp = () => (down = false);
    const onMove = (e: MouseEvent) => {
      if (!down) return;
      e.preventDefault();
      const x = e.pageX - slider.getBoundingClientRect().left;
      slider.scrollLeft = scrollStart - (x - startX) * 1.6;
    };

    slider.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    slider.addEventListener("mousemove", onMove);

    // make touch drag work on mobile
    let touchStartX = 0;
    let touchScrollStart = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchScrollStart = slider.scrollLeft;
    };
    const onTouchMove = (e: TouchEvent) => {
      const delta = e.touches[0].clientX - touchStartX;
      slider.scrollLeft = touchScrollStart - delta;
    };

    slider.addEventListener("touchstart", onTouchStart);
    slider.addEventListener("touchmove", onTouchMove);

    return () => {
      slider.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      slider.removeEventListener("mousemove", onMove);
      slider.removeEventListener("touchstart", onTouchStart);
      slider.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  // Safe scroll helper
  const safeScrollBy = (delta: number) => {
    const el = containerRef.current;
    if (!el) return;
    // If not scrollable, don't attempt
    if (el.scrollWidth <= el.clientWidth) return;
    // clamp and animate
    const target = Math.max(0, Math.min(el.scrollLeft + delta, el.scrollWidth - el.clientWidth));
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section className={styles.clientLogos} ref={sectionRef}>
      <h3>We are happy to work with incredible clients</h3>
    

      <div className={styles.sliderOuter}>
        {/* Buttons are OUTSIDE the scroll container so overlays can't block them */}
        <button
          aria-label="Scroll Left"
          className={styles.leftBtn}
          onClick={() => {
            setPaused(true);
            safeScrollBy(-350);
            // small resume delay so auto-scroll doesn't fight with click
            setTimeout(() => setPaused(false), 650);
          }}
          data-test="left-arrow"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          className={styles.slider}
          ref={containerRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className={styles.sliderTrack}>
            {logos.map((logo, index) => {
              //const eager = index < 16;
              return (
                <div className={styles.logoCard} key={logo + index}>
                  <Image
                    src={`/images/clients/${logo}`}
                    alt={`logo-${index}`}
                    width={200}
                    height={120}
                   // loading={eager ? "eager" : "lazy"}
                    //priority={eager}
                    className={styles.logoImg}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <button
          aria-label="Scroll Right"
          className={styles.rightBtn}
          onClick={() => {
            setPaused(true);
            safeScrollBy(350);
            setTimeout(() => setPaused(false), 650);
          }}
          data-test="right-arrow"
        >
          <ChevronRight size={24} />
        </button>

        <div className={styles.fadeLeft} aria-hidden />
        <div className={styles.fadeRight} aria-hidden />
      </div>
    </section>
  );
}

export default dynamic(() => Promise.resolve(ClientLogos), { ssr: false });
