"use client";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import WhatsAppButton from "@/app/components/WhatsAppButton";

interface BlogAttributes {
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  author?: string;
  publishedAt?: string;
  views?: number;
  likes?: number;
  comments?: number;
  coverImage?: {
    data?: {
      attributes?: {
        url: string;
      };
    };
  };
}

export default function BlogDetailPage() {
  const { slug } = useParams(); // dynamic slug from URL
  const [blog, setBlog] = useState<BlogAttributes | null>(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [particles, setParticles] = useState<number[]>([]);
  const [newComment, setNewComment] = useState("");
  const [recentPosts, setRecentPosts] = useState<any[]>([]);

  // ✅ Fetch single blog from Strapi by slug
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(
          `http://localhost:1337/api/blogs?filters[slug][$eq]=${slug}&populate=*`
        );
        const data = await res.json();
        const blogData = data.data?.[0]?.attributes;
        setBlog(blogData);
        setLikes(blogData?.likes || 0);
      } catch (error) {
        console.error("Error fetching blog:", error);
      }
    };

    // ✅ Fetch recent posts for sidebar section
    const fetchRecent = async () => {
      try {
        const res = await fetch(
          `http://localhost:1337/api/blogs?sort=createdAt:desc&pagination[limit]=3&populate=coverImage`
        );
        const data = await res.json();
        const formatted = data.data.map((post: any) => ({
          id: post.id,
          title: post.attributes.title,
          slug: post.attributes.slug,
          image:
            post.attributes.coverImage?.data?.attributes?.url ||
            "https://via.placeholder.com/400x300",
          description: post.attributes.excerpt || "",
          likes: post.attributes.likes || 0,
          liked: false,
        }));
        setRecentPosts(formatted);
      } catch (error) {
        console.error("Error fetching recent posts:", error);
      }
    };

    fetchBlog();
    fetchRecent();
  }, [slug]);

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

  const handleAddComment = () => {
    if (newComment.trim() === "") return;
    setNewComment("");
  };

  if (!blog) {
    return (
      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        <h2>Loading blog...</h2>
      </div>
    );
  }

  const imageUrl =
    blog.coverImage?.data?.attributes?.url ||
    "https://via.placeholder.com/800x400";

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
          {blog.title}
        </motion.h1>
        <p style={{ fontSize: "1.2rem", color: "#333" }}>
          Published by <strong>{blog.author || "Admin"}</strong> •{" "}
          {new Date(blog.publishedAt || "").toLocaleDateString()}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}
      >
        {/* 📝 Blog Image */}
        <img
          src={imageUrl}
          alt={blog.title}
          style={{
            width: "100%",
            borderRadius: "12px",
            marginBottom: "2rem",
          }}
        />

        {/* 📝 Blog Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{
            fontSize: "1.1rem",
            lineHeight: "1.8",
            color: "#444",
            marginBottom: "2rem",
          }}
          dangerouslySetInnerHTML={{ __html: blog.content || "" }}
        />

        {/* ❤️ Like Section */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "2rem" }}>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Eye size={18} /> {blog.views || 0} Views
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <MessageCircle size={18} /> {blog.comments || 0} Comments
            </span>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            <span>{likes}</span>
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
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
                   2 5.42 4.42 3 7.5 3 
                   9.24 3 10.91 3.81 12 5.09 
                   13.09 3.81 14.76 3 16.5 3 
                   19.58 3 22 5.42 22 8.5
                   c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={liked ? "red" : "transparent"}
                stroke="red"
                strokeWidth="2"
              />
            </motion.svg>
          </div>
        </div>

        {/* 📰 Recent Posts */}
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Recent Posts</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          {recentPosts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ scale: 1.03 }}
              style={{
                flex: "1 1 calc(33% - 1rem)",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                background: "#fff",
              }}
            >
              <Link href={`/blog/${post.slug}`}>
                <img
                  src={post.image}
                  style={{ width: "100%", height: "160px", objectFit: "cover" }}
                />
                <div style={{ padding: "1rem" }}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 600 }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: "0.95rem", color: "#555" }}>
                    {post.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 💬 Comments */}
        <div style={{ marginTop: "3rem" }}>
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
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddComment}
            style={{
              marginTop: "0.5rem",
              padding: "0.5rem 1rem",
              background: "#00B0EE",
              color: "#fff",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Add Comment
          </motion.button>
        </div>
      </motion.div>

      <WhatsAppButton />
      <Footer />
    </>
  );
}
