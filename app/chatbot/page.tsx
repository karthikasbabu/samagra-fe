"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, MessageCircle, X } from "lucide-react";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { usePathname } from "next/navigation";

type ChatMessage = {
  sender: "user" | "bot";
  text: string;
  message?: string;      // optional message heading
  buttons?: string[];    // optional button list
};


export default function ChatbotPage() {
  const [formSubmitting, setFormSubmitting] = useState(false);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [chatStage, setChatStage] = useState<"welcome" | "form" | "chat">("welcome");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({ name: "", email: "", phone: "", company: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string;}>({});
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [sessionId, setSessionId] = useState("");
  const [hydrated, setHydrated] = useState(false);


  useEffect(() => {
  setHydrated(true);
}, []);

  // Auto-open chatbot after 5 seconds (only on first page load)
useEffect(() => {
  if (pathname === "/") {
    const timer = setTimeout(() => {
      const savedOpen = localStorage.getItem("samagra_chat_open");

      if (savedOpen === null || savedOpen === "false") {
        setIsOpen(true);
        localStorage.setItem("samagra_chat_open", "true");
      }
    }, 4000);

    return () => clearTimeout(timer);
  }
}, [pathname]);



  
  // === Load data from localStorage on mount ===
  useEffect(() => {
    const savedMessages = localStorage.getItem("samagra_chat_messages");
    const savedUser = localStorage.getItem("samagra_chat_user");
    const savedStage = localStorage.getItem("samagra_chat_stage");
    const savedSession = localStorage.getItem("samagra_chat_session");
    if (savedSession) setSessionId(savedSession);

    if (savedMessages) setMessages(JSON.parse(savedMessages));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedStage) setChatStage(savedStage as "welcome" | "form" | "chat");

    const parsedMessages = savedMessages ? JSON.parse(savedMessages) : [];

  if (!parsedMessages || parsedMessages.length === 0) {
    // No previous chat → show welcome screen
    setChatStage("welcome");
  }
  }, []);

  // === Save messages, user, and stage persistently ===
  useEffect(() => {
    localStorage.setItem("samagra_chat_messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("samagra_chat_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("samagra_chat_stage", chatStage);
  }, [chatStage]);
  // Load open state
useEffect(() => {
  const savedOpen = localStorage.getItem("samagra_chat_open");
  if (savedOpen) setIsOpen(savedOpen === "true");
}, []);

// Save open state
useEffect(() => {
  localStorage.setItem("samagra_chat_open", String(isOpen));
}, [isOpen]);


  // Scroll to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const payload = {
      action: "sendMessage",
      sessionId,
      chatInput: input,
      metadata: {
        userId: user.email,
        userName: user.name,
        userPhone: user.phone,
        userCompany: user.company
      }
    };

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_CHAT_WEBHOOK as string,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const text = await res.text();

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = { output: text };
      }

      const botMessage: ChatMessage = {
  sender: "bot",
  text:
    (data.output ||
    data.reply ||
    data.message ||
    "Sorry, I didn't understand that.") as string,
};


      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Connection error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };


  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

// form validation
const validateForm = () => {
  const newErrors: { name?: string; email?: string; phone?: string } = {};

  // Name
  if (!user.name.trim()) {
    newErrors.name = "Please enter your name";
  }

  // Email
  if (!user.email.trim()) {
    newErrors.email = "Please enter your email";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
    newErrors.email = "Please enter a valid email";
  }

  // Phone
  if (!user.phone.trim()) {
    newErrors.phone = "Please enter your phone number";
  } else if (!/^\d{10}$/.test(user.phone)) {
    newErrors.phone = "Phone number must be 10 digits";
  }

  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
const handleSendButton = async (btn: string) => {
  // 1️⃣ Add user bubble
  const userMessage: ChatMessage = {
    sender: "user",
    text: btn,
  };
  setMessages((prev) => [...prev, userMessage]);

  // 2️⃣ Clear input field (so text doesn't show there)
  setInput("");

  // 3️⃣ Send message to bot instantly
  setLoading(true);

  const payload = {
    action: "sendMessage",
    sessionId,
    chatInput: btn,
    metadata: {
      userId: user.email,
      userName: user.name,
      userPhone: user.phone,
      userCompany: user.company,
    },
  };

  try {
    const res = await fetch(
      process.env.NEXT_PUBLIC_CHAT_WEBHOOK as string,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { output: text };
    }

    const botMessage: ChatMessage = {
      sender: "bot",
      text:
        data.output ||
        data.reply ||
        data.message ||
        "Sorry, I didn't understand that.",
    };

    setMessages((prev) => [...prev, botMessage]);
  } catch (err) {
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: "⚠️ Connection error. Please try again." },
    ]);
  } finally {
    setLoading(false);
  }
};



  // -----------------------------------------------------
  // ✅ SEND USER INFO TO N8N (Correct Working Format)
  // -----------------------------------------------------
  const handleFormSubmit = async () => {
  // 🚫 Prevent multiple clicks
  if (formSubmitting) return;

  if (!validateForm()) return;

  setFormSubmitting(true); // 🔒 lock immediately

  const newSession = crypto.randomUUID();
  setSessionId(newSession);
  localStorage.setItem("samagra_chat_session", newSession);

  const userInfoMessage = `Name: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}\nCompany: ${user.company}`;

  const payload = {
    action: "sendMessage",
    sessionId: newSession,
    chatInput: userInfoMessage,
    metadata: {
      userId: user.email,
      userName: user.name,
      userPhone: user.phone,
      userCompany: user.company,
      isUserInfo: true,
    },
  };

  await fetch(process.env.NEXT_PUBLIC_CHAT_WEBHOOK as string, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "service_buttons",
      buttons: [
        "SPACE Premium",
        "Entrepreneurial Learning Hub (Malayalam)",
        "Business Coaching Community (Tamil)",
        "1 Day Offline Training Programs",
        "Business Consultations",
        "Employee Training Programs",
        "1 Hour Consultations",
      ],
      message:
        "Hi " +
        user.name +
        "! Welcome to Samagra Progressive Learning Solutions. Are you an entrepreneur interested in joining a premium community or exploring structured business coaching.\nPlease choose a service below:",
    },
  ]);

  setChatStage("chat");
};


  const handleClose = () => {
    setIsOpen(false);
  };

  const renderMessageText = (text: string) => {
  // Social media link patterns
  const socialPatterns = {
    facebook: /(?:https?:\/\/)?(?:www\.)?facebook\.com\/[^\s]+/i,
    instagram: /(?:https?:\/\/)?(?:www\.)?instagram\.com\/[^\s]+/i,
    linkedin: /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s]+/i,
    twitter: /(?:https?:\/\/)?(?:www\.)?twitter\.com\/[^\s]+/i,
    youtube: /(?:https?:\/\/)?(?:www\.)?youtube\.com\/[^\s]+/i,
  };

  const paragraphs = text.split(/\n+/).filter(Boolean);

  return paragraphs.map((para, i) => {
    // --- Social Media Icons ---
    if (socialPatterns.facebook.test(para))
      return (
        <a
          key={i}
          href={para.match(socialPatterns.facebook)?.[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 mr-2"
        >
          <Facebook className="w-4 h-4" /> Facebook
        </a>
      );

    if (socialPatterns.instagram.test(para))
      return (
        <a
          key={i}
          href={para.match(socialPatterns.instagram)?.[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-pink-600 hover:text-pink-700 mr-2"
        >
          <Instagram className="w-4 h-4" /> Instagram
        </a>
      );

    if (socialPatterns.linkedin.test(para))
      return (
        <a
          key={i}
          href={para.match(socialPatterns.linkedin)?.[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 mr-2"
        >
          <Linkedin className="w-4 h-4" /> LinkedIn
        </a>
      );

    if (socialPatterns.twitter.test(para))
      return (
        <a
          key={i}
          href={para.match(socialPatterns.twitter)?.[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sky-500 hover:text-sky-600 mr-2"
        >
          <Twitter className="w-4 h-4" /> Twitter
        </a>
      );

    if (socialPatterns.youtube.test(para))
      return (
        <a
          key={i}
          href={para.match(socialPatterns.youtube)?.[0]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-red-500 hover:text-red-600 mr-2"
        >
          <Youtube className="w-4 h-4" /> YouTube
        </a>
      );

    // --- Bullet list detection (supports multiple lines) ---
    if (/^(\d+\.|-|•)\s+/.test(para.trim())) {
      const items = para
        .split(/\n+/) // split by new lines
        .map(line => line.trim())
        .filter(line => /^(\d+\.|-|•)\s+/.test(line))
        .map((item, idx) => (
          <li key={idx} className="mb-1 text-gray-700 text-[13.5px] leading-snug">
            {item.replace(/^(\d+\.|-|•)\s*/, "").trim()}
          </li>
        ));

      return (
        <ul key={i} className="list-disc ml-5 mb-2">
          {items}
        </ul>
      );
    }

    // --- "Click here" button for internal/external links ---
    if (/(https?:\/\/[^\s]+|\/[^\s]+)/.test(para)) {
      const match = para.match(/(https?:\/\/[^\s]+|\/[^\s]+)/);
      if (match) {
        const url = match[0];
        const isInternal =
          url.startsWith("/") || url.includes("https://www.samagralearning.com/");

        const cleanedText = para.replace(url, "").trim();

        return (
          <div key={i} className="my-2 space-y-1 leading-relaxed">
            {cleanedText && <p>{cleanedText}</p>}
            <a
              href={url}
              target={isInternal ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white text-[13px] px-4 py-1.5 rounded-md shadow-sm hover:bg-indigo-700 transition"
            >
              Click here
            </a>
          </div>
        );
      }
    }

    // --- Fallback: normal paragraph ---
    return (
      <p key={i} className="mb-1 text-[13.5px] text-white-800 leading-relaxed">
        {para}
      </p>
    );
  });
};


  return (
   <div className="fixed bottom-6 left-6 z-50">
    {/* Placeholder to prevent CLS */}
    {!hydrated && (
      <div style={{ width: 0, height: 0, visibility: "hidden" }}></div>
    )}

    {/* Actual chatbot (only shown after hydration) */}
    <div className={`flex flex-col items-start gap-3 ${!hydrated ? "invisible" : "visible"}`}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chatbox"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="
  w-[90vw] max-w-[360px]
  h-[70vh] max-h-[560px]
  bg-white/95 backdrop-blur-md
  shadow-2xl rounded-2xl
  flex flex-col border border-gray-200
  overflow-hidden
"

          >
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-cyan-700  text-white px-4 py-3 rounded-t-2xl"
            >
              <div className="flex items-center gap-2">
                <img src="/favicon.svg" alt="Bot" className="w-5 h-5" />
                <span className="font-semibold tracking-wide">SAMAGRA LEARNING</span>
              </div>
              <button
                onClick={handleClose}
                className="hover:bg-white/20 p-1.5 rounded-full transition"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Stage 1 – Welcome */}
            {chatStage === "welcome" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center flex-1 text-center px-6"
              >
                <p className="text-gray-800 text-lg font-semibold mb-3">
                  Get instant answers to your questions!
                </p>
                <p className="text-gray-500 text-sm mt-3">Click below to start chat</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setChatStage("form")}
                  className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 
                  text-white px-6 py-3 mt-6 rounded-xl font-semibold transition-all shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start Chat
                </motion.button>
                
              </motion.div>
            )}

            {/* Stage 2 – Form */}
           {chatStage === "form" && (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center flex-1 px-5 py-4 text-center overflow-y-auto"
  >
    <div className="w-full max-w-xs">

      <h1 className="text-md font-semibold mb-2 leading-tight">
        Welcome to Samagra Progressive Learning Solutions
      </h1>

      <p className="text-xs text-gray-500 mb-3 leading-snug">
        We empower entrepreneurs and their teams through structured learning,
        mentoring & result-driven programs.
      </p>

      <h2 className="text-sm font-semibold text-blue-900 mb-3">
        Please enter your details
      </h2>

      {/* Name Field */}
      <div className="mb-2 text-left">
        <div
          className={`p-[1px] rounded-md transition-all ${
            errors.name ? "bg-red-500" : "bg-gray-300"
          } focus-within:bg-gradient-to-r focus-within:from-cyan-400 focus-within:to-indigo-500`}
        >
          <input
            type="text"
            placeholder="Your Name"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="w-full rounded-md px-2 py-1 text-sm outline-none bg-white border-none"
          />
        </div>
        {errors.name && (
          <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="mb-2 text-left">
        <div
          className={`p-[1px] rounded-md transition-all ${
            errors.email ? "bg-red-500" : "bg-gray-300"
          } focus-within:bg-gradient-to-r focus-within:from-cyan-400 focus-within:to-indigo-500`}
        >
          <input
            type="email"
            placeholder="Your Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="w-full rounded-md px-2 py-1 text-sm outline-none bg-white border-none"
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>
        )}
      </div>

      {/* Phone Number Field */}
      <div className="mb-2 text-left">
        <div
          className={`p-[1px] rounded-md transition-all ${
            errors.phone ? "bg-red-500" : "bg-gray-300"
          } focus-within:bg-gradient-to-r focus-within:from-cyan-400 focus-within:to-indigo-500`}
        >
          <input
  type="text"
  placeholder="Phone Number"
  value={user.phone}
  onChange={(e) => {
    const value = e.target.value;
    // Allow only digits
    if (/^\d*$/.test(value)) {
      setUser({ ...user, phone: value });
    }
  }}
  className="w-full rounded-md px-2 py-1 text-sm outline-none bg-white border-none"
/>

        </div>
        {errors.phone && (
          <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>
        )}
      </div>

      {/* Company Name Field (Optional) */}
      <div className="mb-3 text-left">
        <div
          className="
            p-[1px] rounded-md transition-all
            bg-gray-300
            focus-within:bg-gradient-to-r 
            focus-within:from-cyan-400 
            focus-within:to-indigo-500
          "
        >
          <input
            type="text"
            placeholder="Company Name (Optional)"
            value={user.company}
            onChange={(e) => setUser({ ...user, company: e.target.value })}
            className="w-full rounded-md px-2 py-1 text-sm outline-none bg-white border-none"
          />
        </div>
      </div>

      {/* Continue Button */}
      <motion.button
  whileHover={!formSubmitting ? { scale: 1.05 } : {}}
  whileTap={!formSubmitting ? { scale: 0.95 } : {}}
  onClick={handleFormSubmit}
  disabled={formSubmitting}
  className={`w-full px-4 py-2 rounded-md text-sm shadow-md transition
    ${
      formSubmitting
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-gradient-to-r from-cyan-400 to-indigo-500 hover:opacity-90 text-white"
    }
  `}
>
  {formSubmitting ? "Starting chat..." : "Continue to chat →"}
</motion.button>


    </div>
  </motion.div>
)}

            {/* Stage 3 – Chat */}
            {chatStage === "chat" && (
              <>
                <div className="flex-1 overflow-y-auto p-3 scrollbar-thin scrollbar-thumb-indigo-300">
                  <AnimatePresence>
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className={`flex items-end mb-3 ${
                          msg.sender === "user" ? "justify-end" : "justify-start"
                        }`}
                      >
                        {msg.sender === "bot" && (
                          <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center mr-2">
                            <img src="/favicon.svg" alt="Bot" className="w-4 h-4" />
                          </div>
                        )}
                        <div
  className={`px-4 py-3 rounded-2xl shadow-sm text-[15px] leading-relaxed whitespace-pre-line max-w-[75%] text-sm break-words overflow-hidden ${
    msg.sender === "user"
      ? "bg-indigo-600 text-white rounded-br-none"
      : "bg-gray-200 text-gray-800 rounded-bl-none"
  }`}
>
  {msg.text === "service_buttons" ? (
  <div className="flex flex-col gap-2">
    <p className="text-[14px] text-gray-800 mb-2">{msg.message}</p>

    {msg.buttons?.map((btn, idx) => (
      <button
        key={idx}
        onClick={() => handleSendButton(btn)}
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm text-left hover:bg-indigo-700 transition"
      >
        {btn}
      </button>
    ))}
  </div>
) : (
  renderMessageText(msg.text)
)}

</div>
                        {msg.sender === "user" && (
                          <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center ml-2">
                            <User className="text-white w-4 h-4" />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {loading && (
                    <div className="flex items-center text-gray-500 text-sm ml-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center mr-2">
                        <img src="/favicon.svg" alt="Bot" className="w-4 h-4" />
                      </div>
                      <div className="animate-pulse">Samagra AI is typing...</div>
                    </div>
                  )}
                  <div ref={chatEndRef}></div>
                </div>

                {/* Input */}
                <div className="flex items-center bg-white rounded-full shadow-md border border-gray-200 mx-3 mb-3 px-3 py-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Type your message..."
                    className="flex-1 outline-none px-2 text-gray-700 bg-transparent"
                  />
                  <button
                    onClick={handleSend}
                    disabled={loading}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-medium">Need help?</span>
      </motion.button>
    </div>
    </div>
  );
}
