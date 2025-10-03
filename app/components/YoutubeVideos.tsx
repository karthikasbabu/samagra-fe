"use client"
import Image from "next/image"
import { Play, ArrowLeft, ArrowRight } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "Business Live",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/video1.jpg", // replace with actual thumbnail
  },
  {
    id: 2,
    title: "New Trendings",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/video2.jpg",
  },
  {
    id: 3,
    title: "Low to High",
    subtitle: "Watch it in Youtube",
    thumbnail: "/images/video3.jpg",
  },
]

export default function YoutubeVideos() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header with title + arrows */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-semibold text-gray-900">
            Our Latest Youtube Videos
          </h2>

          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-500">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Video Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="relative rounded-2xl overflow-hidden shadow-md group"
            >
              {/* Thumbnail */}
              <div className="relative w-full h-[320px]">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

              {/* Text + Play button */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-200">{video.subtitle}</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
                  <Play className="w-5 h-5 text-blue-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
