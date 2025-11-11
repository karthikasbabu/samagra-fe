"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, MessageCircle } from "lucide-react";

export default function ChatbotPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hi there! I’m your assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async () => {
  if (!input.trim()) return;
  const userMessage = { sender: "user", text: input };
  setMessages((prev) => [...prev, userMessage]);
  setInput("");
  setLoading(true);
  

  try {
    const res = await fetch("https://n8n-smgr.nerdience.com/webhook/97fe90cf-881a-491a-bd12-4b755bca99ec/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: "crypto.randomUUID()", 
        action: "sendMessage",
        chatInput: input,
      }),
    });

    const data = await res.json();
    console.log("Webhook raw response:", data);

    const botMessage = {
      sender: "bot",
      text: data.output || data.reply || data.message || "Sorry, I didn’t understand that.",
    };

    setMessages((prev) => [...prev, botMessage]);
  } catch (error) {
    console.error("Error:", error);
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

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chatbox"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="w-[350px] h-[500px] bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl flex flex-col border border-gray-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-indigo-600 text-white px-4 py-3 rounded-t-2xl">
              <div className="flex items-center gap-2">
                <img src="/favicon.svg" alt="Bot" className="w-5 h-5" />
                <span className="font-medium">samagaralearning.com</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-sm hover:text-gray-200 transition"
              >
                ✕
              </button>
            </div>

            {/* Messages */}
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
                      className={`px-4 py-2 rounded-2xl shadow-sm text-sm max-w-[75%] ${
                        msg.sender === "user"
                          ? "bg-indigo-600 text-white rounded-br-none"
                          : "bg-gray-200 text-gray-800 rounded-bl-none"
                      }`}
                    >
                      {msg.text}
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
                  <div className="animate-pulse">Bot is typing...</div>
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Toggle Button (always pinned) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-medium">Let’s Chat!</span>
      </motion.button>
    </div>
  );
}
