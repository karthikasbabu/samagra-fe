"use client"
import Image from "next/image"
import { Play, ArrowLeft, ArrowRight } from "lucide-react"
import styles from '../../styles/Home.module.css'
import { useRef } from "react"

const videos = [
  {
    id: 1,
    title: "Business Live",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/youtubevideo1.png", 
  },
  {
    id: 2,
    title: "New Trendings",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/youtubevideo2.png",
  },
  {
    id: 3,
    title: "Low to High",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/youtubevideo3.png",
  },
]

export default function YoutubeVideos() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -414 - 24, behavior: "smooth" }); // card width + gap
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 414 + 24, behavior: "smooth" });
    }
  }
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header with title + arrows */}
        <div className="flex items-center justify-between mb-10">
          <h2
            style={{
              color: "var(--neutral-neutral-900, #1E242C)",
              textAlign: "center",
              fontFamily: "Microsoft Sans Serif",
              fontSize: "56px",
              fontStyle: "normal",
              fontWeight: 400,
              lineHeight: "120%", // 67.2px
              margin: 0
            }}
          >
            Our Latest Youtube Videos
          </h2>

          <div className="flex gap-3">
            <button className={styles.arrowButton} onClick={scrollLeft}>
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className={styles.arrowButton} onClick={scrollRight}>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Cards */}
        <div className={styles.videoScrollWrapper}
         ref={scrollRef}>

  <div className={styles.videoScrollContainer}>
    {[...videos, ...videos].map((video, idx) => (
      <div
        key={idx}
        className={`${styles.videoCardDuplicate} relative rounded-2xl overflow-hidden shadow-md group`}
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
                color: "var(--Pure-White-FFFFFF, #FFF)",
                fontFamily: "Microsoft Sans Serif",
                fontSize: "24px",
                fontStyle: "normal",
                fontWeight: 400,
                lineHeight: "120%",
                margin: 0,
              }}
            >
              {video.title}
            </h3>
            <p
              style={{
                color: "var(--neutral-neutral-50, #EDEEF0)",
                fontFamily: "Manrope, sans-serif",
                fontSize: "16px",
                fontStyle: "normal",
                fontWeight: 600,
                lineHeight: "150%",
                margin: 0,
              }}
            >
              {video.subtitle}
            </p>
          </div>
          <button className={styles.playButton}>
            <Play className="w-5 h-5" />
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  )
}
