"use client"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function ClientTestimonial() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Title */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-10">
          What our clients say
        </h2>

        {/* Testimonial Layout */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left: Testimonial Card */}
          <div className="bg-gray-900 text-white rounded-2xl p-10 flex flex-col justify-between shadow-md">
            <div>
              <p className="text-sm font-medium text-gray-300">
                Manuel Rikob • CEO of Envito
              </p>
              <blockquote className="mt-4 text-2xl font-medium leading-relaxed">
                “Samagra’s Business 360 helped us double our revenue in 1 year.”
              </blockquote>
            </div>

            {/* Arrows */}
            <div className="flex gap-3 mt-10">
              <button className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-800 hover:bg-gray-700">
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <button className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-500">
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Right: Client Image */}
          <div className="relative w-full h-[320px] md:h-[360px]">
            <Image
              src="/images/client-woman.jpg" // replace with your image path
              alt="Client testimonial"
              fill
              className="rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
