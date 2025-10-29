
"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";

export default function Blog1Page() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [particles, setParticles] = useState<number[]>([]);
  const [newComment, setNewComment] = useState("");
  

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setNewComment("");
  };

  const handleLike = () => {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
      setParticles(Array.from({ length: 8 }, (_, i) => i));
      setTimeout(() => setParticles([]), 600);
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  };

  const [recentPosts, setRecentPosts] = useState<
    { id: number; title: string; image: string; description: string; likes: number; liked: boolean }[]
  >([
    {
      id: 2,
      title: "Step-by-step guide to animations",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
      description: "Learn how to use animations effectively in modern web apps.",
      likes: 0,
      liked: false,
    },
    {
      id: 3,
      title: "Boost your Next.js applications",
      image: "https://images.unsplash.com/photo-1503264116251-35a269479413",
      description: "Advanced techniques to enhance your Next.js projects.",
      likes: 0,
      liked: false,
    },
    {
      id: 4,
      title: "Design patterns in modern UI",
      image: "https://images.unsplash.com/photo-1517430816045-df4b7de01e06",
      description: "Explore key design patterns used in UI development.",
      likes: 0,
      liked: false,
    },
  ]);

  return (
    <>
      <Navbar />

      {/* 🌟 Animated Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          textAlign: "center",
          marginBottom: "4rem",
          padding: "5rem 2rem",
          background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
          position: "relative",
          overflow: "hidden",
          borderRadius: "16px",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          style={{
            fontSize: "2.8rem",
            fontWeight: "700",
            color: "#002b6b",
            marginBottom: "0.5rem",
          }}
        >
          Exploring the Latest Trends and Innovations in Creative Design
        </motion.h1>
        <p style={{ fontSize: "1.2rem", color: "#333" }}>
          Published by <strong>John Doe</strong> • Oct 22, 2025
        </p>

        {/* Floating Particles Background */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}
      >
        {/* 📝 Blog Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#444", marginBottom: "2rem" }}
        >
          <p>
            Full content of blog 1 goes here. You can include paragraphs, lists, code snippets, or any other content.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum in neque et nisl hendrerit dictum. Sed
            a lacus nec mi tincidunt aliquet.
          </p>
          <ul style={{ paddingLeft: "1.5rem", marginTop: "1rem" }}>
            <li>Point 1 about creative design</li>
            <li>Point 2 about innovative strategies</li>
            <li>Point 3 about latest trends</li>
          </ul>
        </motion.div>

        {/* ❤️ Like Section with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Eye className="w-4 h-4" /> Views
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <MessageCircle className="w-4 h-4" /> Comments
            </span>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "1rem" }}>{likes}</span>
            <div style={{ position: "relative", width: "24px", height: "24px" }}>
              <motion.svg
                onClick={handleLike}
                viewBox="0 0 24 24"
                width="20"
                height="20"
                style={{ cursor: "pointer" }}
                animate={{ scale: liked ? [1, 1.4, 1] : 1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3 
                     9.24 3 10.91 3.81 12 5.09 13.09 3.81 14.76 3 16.5 3 
                     19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 
                     11.54L12 21.35z"
                  fill={liked ? "red" : "transparent"}
                  stroke="red"
                  strokeWidth="2"
                />
              </motion.svg>

              {/* 💫 Heart Particles */}
              <AnimatePresence>
                {particles.map((p, idx) => (
                  <motion.span
                    key={p}
                    initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    animate={{
                      opacity: 0,
                      scale: 0.5,
                      x: Math.cos((idx / particles.length) * Math.PI * 2) * 20,
                      y: Math.sin((idx / particles.length) * Math.PI * 2) * 20,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "red",
                      top: "50%",
                      left: "50%",
                    }}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* 📰 Recent Posts with Stagger Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
          viewport={{ once: true }}
          style={{ marginBottom: "3rem" }}
        >
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Recent Posts</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between" }}>
            {recentPosts.map((post) => (
              <motion.div
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.03 }}
                style={{
                  flex: "1 1 calc(33.333% - 1rem)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                  background: "#fff",
                  cursor: "pointer",
                  minWidth: "260px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Link href={`/blog/blog${post.id}`}>
                  <img src={post.image} style={{ width: "100%", height: "160px", objectFit: "cover" }} />
                </Link>

                <div style={{ padding: "1rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <Link href={`/blog/blog${post.id}`}>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem", color: "#111827" }}>
                      {post.title}
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "#555", lineHeight: "1.5", minHeight: "70px" }}>
                      {post.description}
                    </p>
                  </Link>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "auto",
                      paddingTop: "0.5rem",
                      borderTop: "1px solid #eee",
                    }}
                  >
                    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#333" }}>
                        <Eye size={16} /> 45
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#333" }}>
                        <MessageCircle size={16} /> 5
                      </span>
                    </div>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}
                    >
                      <motion.svg
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          post.liked = !post.liked;
                          post.likes = post.liked ? post.likes + 1 : post.likes - 1;
                          setRecentPosts([...recentPosts]);
                        }}
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        animate={{ scale: post.liked ? [1, 1.4, 1] : 1 }}
                        transition={{ duration: 0.3 }}
                        style={{ cursor: "pointer" }}
                      >
                        <motion.path
                          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                          2 5.42 4.42 3 7.5 3 9.24 3 
                          10.91 3.81 12 5.09 13.09 
                          3.81 14.76 3 16.5 3 
                          19.58 3 22 5.42 22 8.5
                          c0 3.78-3.4 6.86-8.55 
                          11.54L12 21.35z"
                          fill={post.liked ? "red" : "transparent"}
                          stroke="red"
                          strokeWidth="2"
                        />
                      </motion.svg>
                      <span style={{ fontSize: "0.85rem", color: "#333" }}>{post.likes}</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 💬 Comments Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: "3rem" }}
        >
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Comments</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <textarea
              rows={3}
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              style={{
                padding: "0.5rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                width: "100%",
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddComment}
              style={{
                padding: "0.5rem 1rem",
                background: "#00B0EE",
                color: "#fff",
                borderRadius: "8px",
                maxWidth: "150px",
                cursor: "pointer",
              }}
            >
              Add Comment
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
