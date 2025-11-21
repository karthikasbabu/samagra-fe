"use client";
import Image from "next/image";
import { Play, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "../../styles/Home.module.css";
import { useRef } from "react";

const videos = [
  {
    id: 1,
    title: "Business Live",
    subtitle: "Watch it on YouTube",
    thumbnail: "/images/youtubevideo1.png",
    url: "https://www.youtube.com/watch?v=KD9LQd8qkho", // Replace with real link
  },
  {
    id: 2,
    title: "New Trendings",
    subtitle: "Watch it on YouTube",
    thumbnail: "/images/youtubevideo2.png",
    url: "https://www.youtube.com/watch?v=ls1xx6kxAY4",
  },
  {
    id: 3,
    title: "Low to High",
    subtitle: "Watch it on YouTube",
    thumbnail: "/images/youtubevideo3.png",
    url: "https://www.youtube.com/watch?v=oyxnXu1aNZs",
  },
  {
    id: 4,
    title: "Low to High",
    subtitle: "Watch it on YouTube",
    thumbnail: "/images/youtubevideo3.png",
    url: "https://www.youtube.com/watch?v=THKaKNhtEoY",
  },
  {
    id: 5,
    title: "Low to High",
    subtitle: "Watch it on YouTube",
    thumbnail: "/images/youtubevideo3.png",
    url: "https://www.youtube.com/watch?v=6Gt1E1Q1VIQ",
  },
];

export default function YoutubeVideos() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -438, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 438, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className={styles.youtubeTitle}>Our Latest YouTube Videos</h2>

          <div className="flex gap-3">
            <button className={styles.arrowButton} aria-label="Previous slide" onClick={scrollLeft}>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className={styles.arrowButton} aria-label="Next slide" onClick={scrollRight}>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Cards */}
        <div className={styles.videoScrollWrapper} ref={scrollRef}>
          <div className={styles.videoScrollContainer}>
            {[...videos, ...videos].map((video, idx) => (
              <a
                key={idx}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.videoCardDuplicate} relative rounded-2xl overflow-hidden shadow-md group block`}
              >
                <div className="relative w-[414px] h-[603px]">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <h3
                      style={{
                        color: "#FFF",
                        fontFamily: "Microsoft Sans Serif",
                        fontSize: "24px",
                        fontWeight: 400,
                        lineHeight: "120%",
                        margin: 0,
                      }}
                    >
                      {video.title}
                    </h3>
                    <p
                      style={{
                        color: "#EDEEF0",
                        fontFamily: "Manrope, sans-serif",
                        fontSize: "16px",
                        fontWeight: 600,
                        lineHeight: "150%",
                        margin: 0,
                      }}
                    >
                      {video.subtitle}
                    </p>
                  </div>

                  <div className={styles.playButton}>
                    <Play className="w-5 h-5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
