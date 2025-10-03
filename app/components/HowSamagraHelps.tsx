"use client"
import Image from "next/image"
import { Users } from "lucide-react"
import styles from '../../styles/Home.module.css'

export default function HowSamagraHelps() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side Content */}
        <div className="space-y-8">
          <h2
  className="tracking-tight whitespace-nowrap"
  style={{
    color: "var(--neutral-neutral-900, #1E242C)",
    fontFamily: '"Microsoft Sans Serif", sans-serif',
    fontSize: "56px",
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: "120%",
  }}
>
  How Samagra Helps You Grow
</h2>


          {/* Step 1 */}
          <div className="flex items-center gap-4">
            <span className={styles.sectionNumber}>01</span>
            <div className={styles.featureBox}>
              <h3 className={`${styles.customHeading} flex items-center gap-2`}>
     <img src="/images/explorewebinar-icon.svg" alt="Webinar Icon" className="w-6 h-6" />
  Explore Webinars & Resources
</h3>
  <p className="text-gray-600 text-sm">
    Attend free/live webinars, read blogs, and access insights to kick-start your learning journey.
  </p>
</div>

          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-4">
  {/* Box */}
  <div className={styles.featureBox}>
    <h3 className={`${styles.customHeading} flex items-center gap-2`}>
       <img src="/images/enrollflagship-icon.svg" alt="Enroll Flagship Icon" className="w-6 h-6" />
      Enroll in Flagship Programs
    </h3>
    <p className="text-gray-600 text-sm">
      Dive deeper with structured programs like Business 360 and ELH, designed for entrepreneurs and leaders.
    </p>
  </div>

  {/* Number outside, on the right */}
  <span className={styles.sectionNumber}>
    02
  </span>
</div>

          {/* Step 3 */}
          <div className="flex items-center gap-4">
            <span className={styles.sectionNumber}>03</span>
            <div className={styles.featureBox}>
              <h3 className={`${styles.customHeading} flex items-center gap-2`}>
                <img src="/images/mentorship-icon.svg" alt="Mentorship Icon" className="w-6 h-6" />
                1:1 Mentorship & Consulting
              </h3>
              <p className="text-gray-600 text-sm">
                Work directly with our experts in HR, finance, and leadership to solve specific business challenges.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-center gap-4">
  {/* Box */}
  <div className={styles.featureBox}>
    <h3 className={`${styles.customHeading} flex items-center gap-2`}>
      <img src="/images/explorewebinar-icon.svg" alt="Community Icon" className="w-6 h-6" />
      Be Part of SPACE Community
    </h3>
    <p className="text-gray-600 text-sm">
      Connect, collaborate, and grow alongside like-minded entrepreneurs in our supportive ecosystem.
    </p>
  </div>

  {/* Number outside, on the right */}
  <span className={styles.sectionNumber}>
    04
  </span>
</div>

        </div>

        {/* Right Side Images */}
        <div className="flex flex-col gap-6">
          <div className="flex gap-6">
            <div className="w-1/2 relative">
              <Image
                src="/images/manworking.png"
                alt="Man working"
                width={400}
                height={500}
                className="rounded-xl object-cover h-full"
              />
            </div>
            <div className="w-1/2 relative">
              <Image
                src="/images/womensmiling.png"
                alt="Woman smiling"
                width={400}
                height={500}
                className="rounded-xl object-cover h-full"
              />
            </div>
          </div>

          {/* Member Counter */}
          <div className="flex items-center gap-3 bg-white shadow-md rounded-xl px-4 py-3 w-fit">
            <div className="flex -space-x-3">
              <Image src="/images/happymember-1.png" alt="User 1" width={32} height={32} className="rounded-full border" />
              <Image src="/images/happymember-2.png" alt="User 2" width={32} height={32} className="rounded-full border" />
              <Image src="/images/happymember-3.png" alt="User 3" width={32} height={32} className="rounded-full border" />
            </div>
            <p className="text-gray-800 font-medium text-sm">
              500+ <span className="text-gray-500">Happy Members</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
