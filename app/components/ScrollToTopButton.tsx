"use client"
import { useEffect, useState } from "react"

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 400)
    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-24 right-8 z-50 flex items-center justify-center transition-all duration-300
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}`}
      >
        <div className="relative flex flex-col items-center justify-center gap-0">
          {/* Arrow 1 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#69c1ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow arrow1"
            style={{ transform: "translateY(3px)" }}
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>

          {/* Arrow 2 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#350282"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow arrow2"
            style={{ transform: "translateY(2px)" }}
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>

          {/* Arrow 3 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#69c1ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow arrow3"
            style={{ transform: "translateY(1px)" }}
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </div>
      </button>

      <style jsx>{`
        .arrow {
          animation: fadeUp 2.2s ease-in-out infinite;
        }

        .arrow2 { animation-delay: 0.3s; }
        .arrow3 { animation-delay: 0.6s; }
        .arrow4 { animation-delay: 0.9s; }

        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          50% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-6px);
          }
        }
      `}</style>
    </>
  )
}
