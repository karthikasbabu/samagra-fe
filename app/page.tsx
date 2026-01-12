// app/page.tsx
import React from "react"
import Hero from "./components/Hero"
import LiveSessions from "./components/LiveSessions"
import BusinessGrowthSection from "./components/BusinessGrowth"
import FlagshipPrograms from "./components/FlagshipPrograms"
import ClientLogos from "./components/ClientLogos"
import HowSamagraHelps from "./components/HowSamagraHelps"
import ClientTestimonial from "./components/ClientTestimonial"
import YoutubeVideos from "./components/YoutubeVideos"
import FaqAndCommunity from "./components/FaqAndCommunity"
import SpaceCommunitySection from "./components/SpaceCommunitySection"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/WhatsAppButton"
import ScrollToTopButton from "./components/ScrollToTopButton"
import ChatbotPage from "./chatbot/page"
import FloatingAssessmentCTA from "./components/FloatingAssessmentCTA"

export default function Home() {
  return (
    <>
      <Hero />
       <FlagshipPrograms />
      <BusinessGrowthSection />
      <LiveSessions />
      <ClientLogos />
      <HowSamagraHelps />
      <ClientTestimonial />
      <YoutubeVideos />
      <FaqAndCommunity />
      <SpaceCommunitySection />
      <FloatingAssessmentCTA />
      <WhatsAppButton />
      <ScrollToTopButton />
    <ChatbotPage/>
      <Footer />
    </>
  )
}
