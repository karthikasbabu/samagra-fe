// app/page.tsx
import React from "react"
import Hero from "./components/Hero"
import LiveSessions from "./components/LiveSessions"
import BusinessGrowthSection from "./components/BusinessGrowth"
import FlagshipPrograms from "./components/FlagshipPrograms"
import ClientLogos from "./components/ClientLogos"


export default function Home() {
  return (
    <>
      <Hero />
      <LiveSessions />
      <BusinessGrowthSection />
      <FlagshipPrograms />
      <ClientLogos />
    </>
  )
}
