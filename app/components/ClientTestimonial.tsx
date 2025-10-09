"use client"
import Image from "next/image"
import { ArrowLeft, ArrowRight } from "lucide-react"
import styles from "../../styles/Home.module.css"

export default function ClientTestimonial() {
  return (
    <section className={styles.testimonialSection}>
      <div className={styles.container}>
        {/* Title */}
        <h2 className={styles.title}>What our clients say</h2>

        {/* Testimonial Layout */}
        <div className={styles.gridLayout}>
          
          {/* Left: Testimonial Card */}
          <div className={styles.card}>
            <div className={styles.cardContent}>
              <p className={styles.clientInfo}>
                <span className={styles.clientName}>Manuel Rikob •</span>
                <span className={styles.clientTitle}> CEO of Envito</span>
              </p>

              <blockquote className={styles.quote}>
                “Samagra’s Business 360 helped us double our <br /> revenue in 1 year.”
              </blockquote>
            </div>

            {/* Arrows */}
            <div className={styles.arrows}>
              <button className={styles.arrowButtonLight}>
                <ArrowLeft className={styles.arrowIconBlue} />
              </button>
              <button className={styles.arrowButtonBlue}>
                <ArrowRight className={styles.arrowIconWhite} />
              </button>
            </div>
          </div>

          {/* Right: Client Image */}
          <div className={styles.imageContainer}>
            <Image
              src="/images/womensmiling.png"
              alt="Client testimonial"
              fill
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
