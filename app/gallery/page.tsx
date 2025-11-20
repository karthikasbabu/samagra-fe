"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./gallery.module.css";
import { ImageIcon, VideoIcon } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import ChatbotPage from "../chatbot/page";

export default function GalleryPage() {
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"pictures" | "videos">("pictures");

  const mediaItems = [
    { type: "image", src: "/images/gallery1.jpg", alt: "Campus view" },
    { type: "image", src: "/images/gallery2.jpg", alt: "Workshop" },
    { type: "video", src: "/videos/gallery1.mp4", alt: "Event clip" },
    { type: "image", src: "/images/gallery1.jpg", alt: "Students" },
    { type: "image", src: "/images/gallery2.jpg", alt: "Outdoor activities" },
    { type: "video", src: "/videos/gallery2.mp4", alt: "Highlights" },
    { type: "video", src: "/videos/gallery1.mp4", alt: "Highlights" },
    { type: "video", src: "/videos/gallery2.mp4", alt: "Highlights" },
  ];

  const filteredMedia = mediaItems.filter(
    (item) => (activeTab === "pictures" ? item.type === "image" : item.type === "video")
  );

  return (
    <>
      <Navbar />
      <div className={styles.galleryPage}>
        {/* Hero / Pillar Section */}
        <section className={styles.heroSection}>
          <video
            className={styles.heroVideo}
            src="/videos/gallery-hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className={styles.overlay}>
            <h1 className={styles.heroTitle}>Gallery</h1>
            <p className={styles.heroSubtitle}>
              Explore our moments in pictures and videos
            </p>

            {/* Pillar Toggle */}
           <div className={styles.togglePillar}>
      <div
        className={`${styles.toggleOption} ${
          activeTab === "pictures" ? styles.active : ""
        }`}
        onClick={() => setActiveTab("pictures")}
      >
        <ImageIcon size={20} style={{ marginRight: "8px" }} />
        Pictures
      </div>

      <div
        className={`${styles.toggleOption} ${
          activeTab === "videos" ? styles.active : ""
        }`}
        onClick={() => setActiveTab("videos")}
      >
        <VideoIcon size={20} style={{ marginRight: "8px" }} />
        Videos
      </div>

      <motion.div
        className={styles.toggleIndicator}
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        style={{
          left: activeTab === "pictures" ? "2px" : "calc(50% + 2px)",
        }}
      />
    </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className={styles.galleryGrid}>
          {filteredMedia.map((item, index) => (
            <motion.div
              key={index}
              className={styles.galleryItem}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedMedia(item.src)}
            >
              {item.type === "image" ? (
                <img src={item.src} alt={item.alt} className={styles.media} />
              ) : (
                <video src={item.src} className={styles.media} muted loop />
              )}
            </motion.div>
          ))}
        </section>

        {/* Lightbox Preview */}
        {selectedMedia && (
          <div className={styles.lightbox} onClick={() => setSelectedMedia(null)}>
            {selectedMedia.endsWith(".mp4") ? (
              <video
                src={selectedMedia}
                controls
                autoPlay
                className={styles.lightboxMedia}
              />
            ) : (
              <img src={selectedMedia} alt="Preview" className={styles.lightboxMedia} />
            )}
          </div>
        )}
      </div>
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
