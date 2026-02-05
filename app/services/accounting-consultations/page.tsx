"use client";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import ChatbotPage from "@/app/chatbot/page";
//import { motion } from "framer-motion";
import FloatingAssessmentCTA from "@/app/components/FloatingAssessmentCTA";

export default function AccountingPage() {
  return (
    <>
      <Navbar />

<FloatingAssessmentCTA />
      <WhatsAppButton />
      <ChatbotPage />
      <Footer />
    </>
  );
}
