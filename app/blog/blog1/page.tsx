"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Eye, MessageCircle } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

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

  const [recentPosts, setRecentPosts] = useState([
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

  // Variants for smooth staggered entrance animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
      <Navbar />

      {/* Page Wrapper */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={containerVariants}
        style={{ maxWidth: "900px", margin: "4rem auto", padding: "0 2rem" }}
      >
        {/* Blog Header */}
        <motion.h1
          variants={fadeUp}
          style={{
            fontSize: "2.5rem",
            marginBottom: "0.5rem",
            color: "#002b6b",
            fontWeight: 700,
          }}
        >
          Exploring the Latest Trends and Innovations in Creative Design
        </motion.h1>

        <motion.div
          variants={fadeUp}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
            flexWrap: "wrap",
          }}
        >
          <span>
            <strong>John Doe</strong>
          </span>
          <span>• Published: Oct 22, 2025</span>
        </motion.div>

        {/* Blog Content */}
        <motion.div
          variants={fadeUp}
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.8",
            color: "#444",
            marginBottom: "2rem",
          }}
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

        {/* Stats Section */}
        <motion.div
          variants={fadeUp}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
          }}
        >
          {/* Views & Comments */}
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Eye size={18} /> 140 Views
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <MessageCircle size={18} /> 12 Comments
            </span>
          </div>

          {/* Like Button */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "1rem" }}>{likes}</span>
            <div style={{ position: "relative", width: "24px", height: "24px" }}>
              <motion.svg
                onClick={handleLike}
                viewBox="0 0 24 24"
                width="20"
                height="20"
                style={{ cursor: "pointer", display: "block" }}
                animate={{ scale: liked ? [1, 1.4, 1] : 1, rotate: liked ? [0, 10, -10, 0] : 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <motion.path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3 9.24 3 10.91 3.81 12 5.09 13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={liked ? "red" : "transparent"}
                  stroke="red"
                  strokeWidth="2"
                />
              </motion.svg>

              {/* Heart Burst Particles */}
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

        {/* Recent Posts */}
        <motion.div variants={fadeUp} style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Recent Posts</h2>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {recentPosts.map((post) => (
              <motion.div
                key={post.id}
                variants={fadeUp}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                }}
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
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <Link href={`/blog/blog${post.id}`}>
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                    }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                </Link>

                <div
                  style={{
                    padding: "1rem",
                    flex: "1 1 auto",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                  }}
                >
                  <div>
                    <Link href={`/blog/blog${post.id}`}>
                      <h3
                        style={{
                          fontSize: "1.1rem",
                          fontWeight: 600,
                          marginBottom: "0.5rem",
                          color: "#111827",
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.95rem",
                          color: "#555",
                          lineHeight: "1.5",
                          minHeight: "70px",
                        }}
                      >
                        {post.description}
                      </p>
                    </Link>
                  </div>

                  {/* Card Stats */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "1rem",
                      paddingTop: "0.5rem",
                      borderTop: "1px solid #eee",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "1.2rem",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.25rem",
                          fontSize: "0.9rem",
                          color: "#333",
                        }}
                      >
                        <Eye size={16} /> 45
                      </span>
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.25rem",
                          fontSize: "0.9rem",
                          color: "#333",
                        }}
                      >
                        <MessageCircle size={16} /> 5
                      </span>
                    </div>

                    {/* Like Button */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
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
                        style={{ cursor: "pointer", display: "block" }}
                        animate={{ scale: post.liked ? [1, 1.4, 1] : 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.path
                          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3 9.24 3 10.91 3.81 12 5.09 13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                          fill={post.liked ? "red" : "transparent"}
                          stroke="red"
                          strokeWidth="2"
                        />
                      </motion.svg>
                      <span style={{ fontSize: "0.85rem", color: "#333" }}>{post.likes}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div variants={fadeUp} style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Comments</h2>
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
              marginBottom: "0.75rem",
            }}
          />
          <motion.button
            onClick={handleAddComment}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: "0.6rem 1.2rem",
              background: "#00B0EE",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
              border: "none",
            }}
          >
            Add Comment
          </motion.button>
        </motion.div>
      </motion.div>

      <Footer />
    </>
  );
}
