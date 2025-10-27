// app/components/SessionCard.tsx
'use client'
import React from "react"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link";
import styles from "../styles/Home.module.css"

type SessionCardProps = {
  title: string
  speaker: string
  time: string
}

export default function SessionCard({ title, speaker, time }: SessionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col items-center text-center max-w-sm text-[#1E242C] font-manrope">
      <h3 style={{ fontFamily: "Manrope, sans-serif" }}className="text-lg font-semibold mb-4">
  {title}
</h3>


      {/* Speaker Image */}
     <div className="w-46 h-46 rounded-full overflow-hidden mb-4">
  <img
    src="/images/session-card.svg"
    alt={speaker}
    className="w-full h-full object-cover"
  />
</div>

      {/* Speaker Name */}
      <p style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600 }} className="font-medium text-gray-800">{speaker}</p>

      {/* Date / Time / Location */}
      <div style={{ fontFamily: "Manrope, sans-serif" }} className="flex gap-2 mt-4 mb-6">
        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">07/09/2025</span>
        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{time}</span>
        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">Kochi</span>
      </div>

      {/* CTA Button */}
      <button
  className="flex items-center justify-between w-48 h-12 max-w-xs px-4 py-2 rounded-full font-medium transition-all duration-300 group
             bg-white text-[#04016C] border border-[#04016C] hover:bg-[#04016C] hover:text-white"
  style={{
    borderRadius: "100px",
    fontFamily: "Manrope, sans-serif",
    fontWeight: 700,
    fontSize: "16px",
  }}
>
  <span
    className="flex-1 text-left transition-colors duration-300 group-hover:text-white"
  >
    <Link href="/webinar" className="block w-full h-full">
      Enquiry
    </Link>
  </span>

  {/* Circle around arrow */}
   <Link href="/webinar">
    <div
      className="ml-3 w-8 h-8 rounded-full flex items-center justify-center 
                 bg-[#04016C] transition-colors duration-300 group-hover:bg-white -mr-3"
    >
      <ArrowUpRight
        className="w-4 h-4 transition-colors duration-300 group-hover:text-[#04016C]"
        style={{ color: "#1697EF" }}
      />
    </div>
  </Link>
</button>
    </div>
  )
}
