"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import { motion } from "framer-motion";
import { Eye, Heart, MessageCircle } from "lucide-react";
import styles from "./blog.module.css";
import Link from "next/link";
import WhatsAppButton from "../components/WhatsAppButton";
import { useEffect, useState } from "react";

export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  readingTime?: number;
  views?: number;
  likes?: number;
  isFeatured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  publishedAt?: string;
  publishAt?: string;
  authors?: string;
  featuredImage?: {
    url?: string;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
  comments?: any[];
}


export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [liked, setLiked] = useState<{ [key: number]: boolean }>({});


  useEffect(() => {
     const storedLikes = localStorage.getItem("likedBlogs");
  if (storedLikes) {
    setLiked(JSON.parse(storedLikes));
  }
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/blogs?populate=*");
        const data = await res.json();
        if (data && data.data) {
          // Map data correctly (Strapi structure)
          const formatted: Blog[] = data.data.map((item: Blog) => ({
            id: item.id,
            title: item.title,
            slug: item.slug,
            excerpt: item.excerpt,
            content: item.content,
            readingTime: item.readingTime,
            views: item.views,
            likes: item.likes,
            isFeatured: item.isFeatured,
            seoTitle: item.seoTitle,
            seoDescription: item.seoDescription,
            seoKeywords: item.seoKeywords,
            publishedAt: item.publishedAt,
            publishAt: item.publishAt,
            authors: item.authors || [],
            featuredImage: item.featuredImage || null,
          }));
          setBlogs(formatted);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <>
      <Navbar />

      <div className={styles.blogPage}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <h1 className={styles.heroTitle}>Our Creative Blog</h1>
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
            className={styles.pulseCircle}
          />
        </section>

        {/* Blog Cards */}
        <section className={styles.blogGrid}>
          {blogs.length > 0 ? (
            blogs.map((post, index) => {
              const imageUrl =
                post.featuredImage?.formats?.medium?.url ||
                post.featuredImage?.url ||
                "";

              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className={styles.blogCard}
                >
                  {/* Blog Image */}
                  <div className={styles.blogImageWrapper}>
                    {imageUrl ? (
                      <img
                        src={`http://localhost:1337${imageUrl}`}
                        alt={post.title}
                      />
                    ) : (
                      <div className={styles.noImage}>No Image</div>
                    )}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={styles.blogImageOverlay}
                    />
                  </div>

                  {/* Blog Content */}
                  <div className={styles.blogContent}>
                    <h3 className={styles.blogTitle}>{post.title}</h3>
                     <Link
  href={`/blog/${post.slug}`}
  onClick={async () => {
    try {
      await fetch(`http://localhost:1337/api/blogs/${post.id}/view`, {
        method: "POST",
      });
    } catch (error) {
      console.error("Error incrementing view:", error);
    }
  }}
>
                      <p className={styles.blogDescription}>
                        {post.excerpt || "No description available."}
                      </p>
                    </Link>

                    <div className={styles.blogStats}>
                      <div className={styles.blogStatsLeft}>
                        <Eye className="w-4 h-4" /> {post.views || 0}
                        {/* ❤️ Like button with localStorage + animation */}
    <motion.div
      whileTap={{ scale: 1.3 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="flex items-center gap-1"
    >
      <motion.button
       onClick={async () => {
  const alreadyLiked = liked[post.id];

  // 🚫 Prevent multiple likes per user
  if (alreadyLiked) return;

  const newLikedState = { ...liked, [post.id]: true };
  setLiked(newLikedState);
  localStorage.setItem("likedBlogs", JSON.stringify(newLikedState));

  // Optimistic UI update
  setBlogs((prev) =>
    prev.map((b) =>
      b.id === post.id ? { ...b, likes: (b.likes || 0) + 1 } : b
    )
  );

  try {
    await fetch(`http://localhost:1337/api/blogs/${post.id}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ liked: true }),
    });
  } catch (error) {
    console.error("Error liking blog:", error);
  }
}}

      >
        <motion.div
          animate={{
            scale: liked[post.id] ? [1, 1.4, 1] : [1],
          }}
          transition={{ duration: 0.3 }}
        >
          <Heart
            className={`w-5 h-5 cursor-pointer transition ${
              liked[post.id] ? "fill-red-500 text-red-500" : "text-gray-500"
            }`}
          />
        </motion.div>
      </motion.button>
      <span className="text-sm">{post.likes || 0}</span>
    </motion.div>

                       <MessageCircle className="w-4 h-4" /> {post.comments?.length ?? 0}
                      </div>

                      <Link
  href={`/blog/${post.slug}`}
  onClick={async () => {
    try {
      await fetch(`http://localhost:1337/api/blogs/${post.id}/view`, {
        method: "POST",
      });
    } catch (error) {
      console.error("Error incrementing view:", error);
    }
  }}
>
  <button className={styles.readMoreBtn}>Read More</button>
</Link>

                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <p className={styles.noBlogs}>No blogs found.</p>
          )}
        </section>
      </div>

      <WhatsAppButton />
      <Footer />
    </>
  );
}
