"use client"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function ClientTestimonial() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Title */}
       <h2
  style={{
    color: "var(--neutral-neutral-900, #1E242C)",
    fontFamily: '"Microsoft Sans Serif"',
    fontSize: "clamp(32px, 5vw, 56px)", // min 32px, max 56px
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "1.2", // 120%
    marginBottom: "2.5rem", // spacing similar to mb-10
    marginLeft: "-48px",
  }}
>
  What our clients say
</h2>


        {/* Testimonial Layout */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left: Testimonial Card */}
          <div
  style={{
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "40px",
    flex: "1 0 0",
    alignSelf: "stretch",
    width: "684px",
    height: "404px",
    padding: "48px 16px",
    backgroundColor: "#1F2937", // Tailwind bg-gray-900
    color: "#fff",
    borderRadius: "1rem", // rounded-2xl
    boxShadow: "0 4px 16px rgba(0,0,0,0.2)", // shadow-md
    marginLeft: "-48px",
  }}
>
  <div style={{ textAlign: "center" }}>
  <p style={{ margin: 0 }}>
    <span
      style={{
        fontSize: "20px",
        fontWeight: 600,      // bolder for the name
        color: "#FFF",     // example color for name
        fontFamily: "Manrope, sans-serif"
      }}
    >
      Manuel Rikob •
    </span>
    <span
      style={{
        fontSize: "20px",
        fontWeight: 600,      // lighter for title
        color: "#AAB1BA",     // gray for title
        fontFamily: "Manrope, sans-serif",
        marginLeft: "6px"
      }}
    >
       CEO of Envito
    </span>
  </p>

  <blockquote
    style={{

      fontSize: "40px",
      fontWeight: 400,
      lineHeight: "1.5",
      fontFamily: "Microsoft Sans Serif",
      color:"#FFF",
      textAlign: "center",
      padding: "40px",
      marginBottom: "-40px",
      marginTop: "-20px",
    }}
  >
    “Samagra’s Business 360 helped us double our <br /> revenue in 1 year.”
  </blockquote>
</div>


  {/* Arrows */}
  <div style={{ display: "flex", gap: "12px" }}>
    <button
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#EDEEF0", // bg-gray-800
        cursor: "pointer"
      }}
    >
      <ArrowLeft style={{ width: "20px", height: "20px", color: "#002B6B" }} />
    </button>
    <button
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#06F", // bg-blue-600
        cursor: "pointer"
      }}
    >
      <ArrowRight style={{ width: "20px", height: "20px", color: "#fff" }} />
    </button>
  </div>
</div>


          {/* Right: Client Image */}
          <div
    style={{
      width: "414px",
      height: "404px",
      position: "relative",
      borderRadius: "16px",
      overflow: "hidden",
     marginLeft: "138px",
    maxWidth: "100%",
    }}
  >
    <Image
      src="/images/womensmiling.png"
      alt="Client testimonial"
      fill
      className="object-cover"
    />
  </div>
        </div>
      </div>
    </section>
  )
}
