"use client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { Eye, Heart, Share2, MessageCircle, Link2  } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import styles from "./slug.blog.module.css";
import { marked } from "marked";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";


interface Blog {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: {
    url?: string;
    formats?: {
      medium?: { url: string };
    };
  };
  views?: number;
  likes?: number;
  publishedAt?: string;
  author?: { username: string }[]; // ✅ author array, not .data
  readingTime: number;
}

export default function BlogDetailPage() {
  type BlogWithUI = Blog & { liked?: boolean, comments?: string[] };
  const { slug } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked,] = useState(false);
  const [particles, setParticles] = useState<number[]>([]);
  const [recentPosts, setRecentPosts] = useState<BlogWithUI[]>([]);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [copied, setCopied] = useState(false);

// ✅ 1️⃣ Fetch blog data
useEffect(() => {
  const fetchBlog = async () => {
    try {
      const res = await fetch(
        `http://localhost:1337/api/blogs?filters[slug][$eq]=${slug}&populate=*`
      );
      const data = await res.json();

      if (data?.data?.length > 0) {
        const b = data.data[0];
        const attributes = b.attributes || b;

        setBlog({
          id: b.id,
          title: attributes.title,
          slug: attributes.slug,
          content: attributes.content,
          excerpt: attributes.excerpt,
          featuredImage: attributes.featuredImage?.data?.attributes || null,
          views: attributes.views,
          likes: attributes.likes,
          publishedAt: attributes.publishedAt,
          author: attributes.author || [],
          readingTime: attributes.readingTime,
        });

        setLikes(attributes.likes || 0);
      }
    } catch (err) {
      console.error("Error fetching blog:", err);
    }
  };

  const fetchRecent = async () => {
    try {
      const res = await fetch(
        `http://localhost:1337/api/blogs?sort=publishedAt:desc&pagination[limit]=3&populate=featuredImage`
      );
      const data = await res.json();
      if (data?.data) {
        const formatted = data.data.map((b: any) => {
          const a = b.attributes || b;
          return {
            id: b.id,
            title: a.title,
            slug: a.slug,
            excerpt: a.excerpt,
            featuredImage: {
              url:
                a.featuredImage?.data?.attributes?.url ||
                a.featuredImage?.url ||
                null,
            },
            views: a.views || 0,
            likes: a.likes || 0,
            comments: [],
          };
        });
        setRecentPosts(formatted);
      }
    } catch (err) {
      console.error("Error fetching recent posts:", err);
    }
  };

  fetchBlog();
  fetchRecent();
}, [slug]);

// ✅ 2️⃣ Check liked status AFTER blog is set
useEffect(() => {
  if (!blog) return;

  try {
    const stored = localStorage.getItem("likedBlogs");
    const likedBlogs = stored ? JSON.parse(stored) : [];

    if (Array.isArray(likedBlogs) && likedBlogs.includes(String(blog.id))) {
      setLiked(true);
    } else {
      setLiked(false);
    }
  } catch (err) {
    console.warn("Error reading likedBlogs:", err);
  }
}, [blog]);



   const shareRef = useRef<HTMLDivElement>(null);
   useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
        setIsPopupOpen(false);
      }
    }

    if (isPopupOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPopupOpen]);

const handleLike = () => {
  if (!blog) return;

  const blogId = String(blog.id);

  try {
    const stored = localStorage.getItem("likedBlogs");
    let likedBlogs: string[] = stored ? JSON.parse(stored) : [];

    if (!Array.isArray(likedBlogs)) {
      likedBlogs = [];
    }

    if (liked) {
      // ✅ Unlike
      likedBlogs = likedBlogs.filter((id) => id !== blogId);
      setLiked(false);
      setLikes((prev) => Math.max(prev - 1, 0));
      console.log("Removed like for", blogId);
    } else {
      // ✅ Like
      if (!likedBlogs.includes(blogId)) likedBlogs.push(blogId);
      setLiked(true);
      setLikes((prev) => prev + 1);
      console.log("Added like for", blogId);
    }

    localStorage.setItem("likedBlogs", JSON.stringify(likedBlogs));
    console.log("Updated localStorage:", likedBlogs);
  } catch (error) {
    console.error("Error updating likedBlogs:", error);
  }
};

  const calculateReadingTime = (content: string) => {
    const words = content.split(/\s+/).length;
    return Math.ceil(words / 200);
  };

const shareUrl = typeof window !== "undefined" ? window.location.href : "";
const [toast, setToast] = useState("");

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setToast("🔗 Link copied to clipboard!");
    setIsPopupOpen(false);
    setTimeout(() => setToast(""), 2000);
  };

  if (!blog) return <p>Loading...</p>;

  const readingTime = blog.readingTime ?? 0;

  return (
    <>
      <Navbar />

      {/* 🌟 Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
  textAlign: "center",
  marginBottom: "2rem",
  padding: "4rem 2rem",
  background: "linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)",
  borderRadius: "16px",
  wordBreak: "break-word",
  overflowWrap: "anywhere",
}}

      >
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: 700,
            color: "#002b6b",
            marginBottom: "0.5rem",
          }}
        >
          {blog.title}
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#333" }}>
          Published on{" "}
          {blog.publishedAt
            ? new Date(blog.publishedAt).toLocaleDateString()
            : "—"}{" "}
          | By{" "}
          <strong>
            {blog.author?.length
              ? blog.author.map((a) => a.username).join(", ")
              : "Unknown"}
          </strong>{" "}
          • {readingTime} min read
        </p>
      </motion.div>

      {/* 📝 Blog Content */}
      <motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className={styles.blogContent}
  style={{
    maxWidth: "900px",
    margin: "2rem auto",
    padding: "0 2rem",
    fontSize: "1.1rem",
    lineHeight: "1.8",
    color: "#444",
  }}
  dangerouslySetInnerHTML={{ __html: marked.parse(blog.content || "") }}
/>

      {/* 🔗 Social Share Section */}
      <div
      ref={shareRef}
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "1rem",
        marginBottom: "1rem",
        position: "relative",
      }}
    >
      {/* 🔗 Share Button */}
      <button
        onClick={() => setIsPopupOpen(!isPopupOpen)}
        style={{
          background: "linear-gradient(135deg, #002b6b, #4059ad)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "1rem",
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "50px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <Share2 size={18} />
        Share
      </button>

      {/* 📤 Animated Popup */}
      <AnimatePresence>
        {isPopupOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "2.8rem",
              left: "50%",
              transform: "translateX(-50%)",
              background: "#fff",
              borderRadius: "12px",
              padding: "0.6rem 0.8rem",
              boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
              display: "flex",
              gap: "0.8rem",
              alignItems: "center",
              zIndex: 1000,
            }}
          >
            {/* Social Media Icons */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#1877F2",
                fontSize: "1.3rem",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaFacebookF />
            </a>

            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#1DA1F2",
                fontSize: "1.3rem",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaTwitter />
            </a>

            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                shareUrl
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#0077B5",
                fontSize: "1.3rem",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaLinkedinIn />
            </a>

            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#25D366",
                fontSize: "1.3rem",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <FaWhatsapp />
            </a>

            <button
              onClick={handleCopy}
              style={{
                background: "none",
                border: "none",
                color: "#555",
                fontSize: "1.2rem",
                cursor: "pointer",
                transition: "transform 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <Link2 size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
  {toast && (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.3 }}
      className={styles.toast}
    >
      {toast}
    </motion.div>
  )}
</AnimatePresence>

    </div>


      {/* ❤️ Like Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "900px",
          margin: "1.5rem auto 3rem",
          padding: "0 2rem",
        }}
      >
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Eye className="w-4 h-4" /> {blog.views || 0} Views
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <MessageCircle className="w-4 h-4" /> {comments.length} Comments
          </span>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ fontSize: "1rem" }}>{likes}</span>
          <div
  onClick={handleLike}
  style={{
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "transform 0.2s ease",
  }}
  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
>
  {liked ? (
    <Heart fill="red" color="red" size={22} />
  ) : (
    <Heart color="gray" size={22} />
  )}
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


{/* 📰 Recent Posts Section */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  style={{
    maxWidth: "1000px",
    margin: "3rem auto",
    padding: "0 2rem",
  }}
>
  <h2
    style={{
      fontSize: "1.8rem",
      fontWeight: 700,
      marginBottom: "1.5rem",
      textAlign: "left",
      color: "#002b6b",
    }}
  >
    Recent Posts
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "1.5rem",
      alignItems: "stretch", // ensures equal card height
    }}
  >
    {recentPosts.map((post) => (
      <motion.div
        key={post.id}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "14px",
          overflow: "hidden",
          background: "#fff",
          boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <a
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
          style={{
            textDecoration: "none",
            color: "inherit",
            display: "flex",
            flexDirection: "column",
            height: "100%", // make the anchor fill card
          }}
        >
          {/* 🖼 Featured Image */}
          {post.featuredImage?.url ? (
            <img
              src={`http://localhost:1337${post.featuredImage.url}`}
              alt={post.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "200px",
                background: "#f3f4f6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#9ca3af",
                fontSize: "0.9rem",
                flexShrink: 0,
              }}
            >
              No Image
            </div>
          )}

          {/* 📄 Post Info */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flexGrow: 1, // fill the remaining space
              padding: "1rem",
            }}
          >
            {/* Title + Excerpt */}
            <div>
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                  color: "#111827",
                }}
              >
                {post.title}
              </h3>
              <p
                style={{
                  color: "#555",
                  fontSize: "0.95rem",
                  marginBottom: "1rem",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#263684")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#555")
                }
              >
                {post.excerpt?.slice(0, 90)}...
              </p>
            </div>

            {/* 📊 Stats Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.9rem",
                color: "#555",
                borderTop: "1px solid #eee",
                paddingTop: "0.6rem",
                marginTop: "auto", // pushes this to bottom
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <Eye size={16} /> {post.views || 0}
                </span>

                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <MessageCircle size={16} /> {post.comments?.length || 0}
                </span>
              </div>

              {/* ❤️ Like Button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setRecentPosts((prev) =>
                    prev.map((p) =>
                      p.id === post.id
                        ? {
                            ...p,
                            liked: !p.liked,
                            likes: p.liked
                              ? (p.likes || 0) - 1
                              : (p.likes || 0) + 1,
                          }
                        : p
                    )
                  );
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: post.liked ? "#e63946" : "#555",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.3rem",
                }}
              >
                <Heart
                  size={16}
                  fill={post.liked ? "#e63946" : "none"}
                  stroke="#e63946"
                />
                {post.likes || 0}
              </button>
            </div>
          </div>
        </a>
      </motion.div>
    ))}
  </div>
</motion.div>



{/* 💬 Comment Section */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  style={{
    maxWidth: "1000px", // ✅ matches "Recent Posts"
    margin: "3rem auto",
    padding: "0 2rem 3rem",
  }}
>
  <h2
    style={{
      fontSize: "1.8rem",
      fontWeight: 700,
      marginBottom: "1rem",
      textAlign: "left", // ✅ consistent heading alignment
      color: "#002b6b",
    }}
  >
    Leave a Comment
  </h2>

  <form
    onSubmit={(e) => {
      e.preventDefault();
      if (comment.trim()) {
        setComments([...comments, comment]);
        setComment("");
      }
    }}
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      maxWidth: "100%", // ensures form scales within container
    }}
  >
    <textarea
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      placeholder="Write your comment here..."
      rows={4}
      style={{
        width: "100%",
        padding: "1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "1rem",
        resize: "none",
        backgroundColor: "#fff",
      }}
    />
    <button
  type="submit"
  style={{
    alignSelf: "flex-end",
    background: "#00B2FF",
    color: "white",
    padding: "0.6rem 1.4rem",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "background 0.3s ease",
  }}
  onMouseEnter={(e) =>
    ((e.target as HTMLButtonElement).style.background = "#1e3a8a")
  }
  onMouseLeave={(e) =>
    ((e.target as HTMLButtonElement).style.background = "#00B2FF")
  }
>
  Submit
</button>

  </form>

  {comments.length > 0 && (
    <div style={{ marginTop: "2rem" }}>
      <h3
        style={{
          fontSize: "1.4rem",
          marginBottom: "1rem",
          textAlign: "center", // ✅ consistent visual alignment
          color: "#111827",
        }}
      >
        Comments
      </h3>
      {comments.map((c, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: "#f9fafb",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1rem",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <p style={{ margin: 0, color: "#333" }}>{c}</p>
        </motion.div>
      ))}
    </div>
  )}
</motion.div>


<WhatsAppButton />
<Footer />

    </>
  );
}

<style jsx>{`
  /* 🌐 Global responsive adjustments */
  @media (max-width: 768px) {
    h1 {
      font-size: 1.8rem !important;
      line-height: 2.2rem !important;
      word-break: break-word;
      padding: 0 0.5rem;
    }

    h2 {
      font-size: 1.4rem !important;
      line-height: 1.9rem !important;
      text-align: center;
      padding: 0 0.5rem;
    }

    p {
      font-size: 0.95rem !important;
      line-height: 1.6rem !important;
    }

    /* 🧩 Header section padding fix */
    div[style*="linear-gradient"] {
      padding: 2.5rem 1rem !important;
      border-radius: 12px !important;
      margin-bottom: 1.5rem !important;
    }

    /* 📰 Blog content width fix */
    div[style*="maxWidth: 900px"] {
      padding: 0 1rem !important;
    }

    /* ❤️ Like & stats section */
    .like-section,
    .social-share {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 0.75rem !important;
    }

    .social-share a,
    .social-share button {
      transform: scale(1.1);
    }

    /* 📰 Recent posts grid becomes 1 column */
    .recent-posts-grid {
      grid-template-columns: 1fr !important;
      gap: 1rem !important;
    }

    /* 🖼 Blog image */
    img {
      height: auto !important;
      max-height: 200px !important;
      object-fit: cover !important;
    }
  }

  /* 🧭 Very small phones (≤470px) */
  @media (max-width: 470px) {
    h1 {
      font-size: 1.6rem !important;
      line-height: 2rem !important;
    }
    h2 {
      font-size: 1.25rem !important;
    }
    p {
      font-size: 0.9rem !important;
    }
    div[style*="linear-gradient"] {
      padding: 2rem 0.75rem !important;
    }
  }
`}</style>
