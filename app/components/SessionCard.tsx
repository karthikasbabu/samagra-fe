'use client'
import React from "react"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

type SessionCardProps = {
  title: string
  description: string
  subdescription: string
  date: string
}

export default function SessionCard({ title, description, subdescription, date }: SessionCardProps) {
  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between text-center max-w-sm text-[#1E242C] font-manrope"
      style={{ minHeight: "440px" }} // ensures consistent card height
    >
      {/* Top content (title + text) */}
      <div>
        <h3
          style={{ fontWeight: 800, fontFamily: "Manrope, sans-serif" }}
          className="text-lg font-semibold mb-4"
        >
          {title}
        </h3>

        <p
          style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500 }}
          className="font-medium text-gray-800 mb-4"
        >
          {description}
        </p>

        <p
          style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 600,
            fontSize: "18px",
            whiteSpace: "pre-line", // supports line breaks if needed
          }}
          className="font-medium text-gray-800 mb-4"
        >
          {subdescription}
        </p>
      </div>

      {/* Bottom content (date + button) */}
      <div className="mt-auto flex flex-col items-center">
        <p
          style={{
            display: "inline-block",
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            backgroundColor: "#f0f4ff", // soft blue background
            color: "#1e40af", // deep blue text
            padding: "6px 14px",
            borderRadius: "9999px",
            letterSpacing: "0.3px",
            boxShadow: "0 2px 6px rgba(30, 64, 175, 0.15)",
            marginBottom: "16px",
          }}
        >
          {date}
        </p>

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
          <span className="flex-1 text-left transition-colors duration-300 group-hover:text-white">
            <Link href="/webinar" aria-label="Open Webinar Page" className="block w-full h-full">
              Enquiry
            </Link>
          </span>

          {/* Circle around arrow */}
          <Link href="/webinar" aria-label="Open Webinar Page">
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
    </div>
  )
}
