"use client"
import Image from "next/image"
import { Users } from "lucide-react"
import styles from '../../styles/Home.module.css'

export default function HowSamagraHelps() {
  return (
   <section className={`howSamagraSection ${styles.howSamagraSection}`}>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side Content */}
        <div className="space-y-8">
          <h2 className={`${styles.howSamagraHeading} tracking-tight`}>
  How Samagra Helps You Grow
</h2>


          {/* Step 1 */}
          <div className="flex items-start gap-6">
  <span className={styles.sectionNumber}>01</span>
  <div className={`${styles.featureBox} flex items-center`}>
    {/* Left Icon */}
    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-[#EEF3FF]">
      <img
        src="/images/explorewebinar-icon.svg"
        alt="Webinar Icon"
        className="w-5 h-5"
      />
    </div>

    {/* Right Text Section */}
    <div className="ml-4">
      <h3 className={`${styles.customHeading} mb-1`}>
        Explore Webinars & Resources
      </h3>
      <p className="text-gray-600 text-sm leading-snug">
        Attend free/live webinars, read blogs, and access insights to kick-start your learning journey.
      </p>
    </div>
  </div>
</div>


          {/* Step 2 */}
<div className="flex items-center gap-6">
  {/* Box */}
  <div className={`${styles.featureBox} flex items-start`}>
    {/* Left Icon + Text */}
    <div className="flex items-center">
      {/* Icon */}
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-[#EEF3FF]">
        <img
          src="/images/enrollflagship-icon.svg"
          alt="Enroll Flagship Icon"
          className="w-5 h-5"
        />
      </div>

      {/* Text Section */}
      <div className="ml-4">
        <h3 className={`${styles.customHeading} mb-1`}>
          Enroll in Flagship Programs
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
          Dive deeper with structured programs like Business 360 and ELH, designed for entrepreneurs and leaders.
        </p>
      </div>
    </div>
  </div>

  {/* Number on the right */}
  <span className={styles.sectionNumber}>02</span>
</div>


         {/* Step 3 */}
<div className="flex items-center gap-6">
  {/* Number on the left */}
  <span className={styles.sectionNumber}>03</span>

  {/* Box */}
  <div className={`${styles.featureBox} flex items-start`}>
    <div className="flex items-center">
      {/* Icon */}
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-[#EEF3FF]">
        <img
          src="/images/mentorship-icon.svg"
          alt="Mentorship Icon"
          className="w-5 h-5"
        />
      </div>

      {/* Text */}
      <div className="ml-4">
        <h3 className={`${styles.customHeading} mb-1`}>
          1:1 Mentorship & Consulting
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
          Work directly with our experts in HR, finance, and leadership to solve specific business challenges.
        </p>
      </div>
    </div>
  </div>
</div>


          {/* Step 4 */}
          {/* Step 4 */}
<div className="flex items-center gap-6">
  {/* Box on the left */}
  <div className={`${styles.featureBox} flex items-start`}>
    <div className="flex items-center">
      {/* Icon inside circular background */}
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-[#EEF3FF]">
        <img
          src="/images/explorewebinar-icon.svg"
          alt="Community Icon"
          className="w-5 h-5"
        />
      </div>

      {/* Texts */}
      <div className="ml-4">
        <h3 className={`${styles.customHeading} mb-1`}>
          Be Part of SPACE Community
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
          Connect, collaborate, and grow alongside like-minded entrepreneurs in our supportive ecosystem.
        </p>
      </div>
    </div>
  </div>

  {/* Number outside, on the right */}
  <span className={styles.sectionNumber}>04</span>
</div>


        </div>

        {/* Right Side Images */}
        <div className="relative flex items-start gap-6">
  {/* Left Image */}
  <div className="relative">
    <Image
      src="/images/manworking.png"
      alt="Man working"
      width={214}
      height={403}
      className="rounded-2xl object-cover"
    />
  </div>

  {/* Right Image */}
  <div className="relative">
    <Image
      src="/images/womensmiling.png"
      alt="Woman smiling"
      width={341}
      height={403}
      className="rounded-2xl object-cover"
    />

    {/* Member Counter Badge (overlapping both images) */}
  <div className={`${styles.memberBadge}`}>
  <div className="flex -space-x-3">
    <Image
      src="/images/happymember-1.png"
      alt="User 1"
      width={46}
      height={46}
      className="rounded-full border border-white"
    />
    <Image
      src="/images/happymember-2.png"
      alt="User 2"
      width={46}
      height={46}
      className="rounded-full border border-white"
    />
    <Image
      src="/images/happymember-3.png"
      alt="User 3"
      width={46}
      height={46}
      className="rounded-full border border-white"
    />
  </div>

  <p>
    <span>500+</span>
    <br />
    <span>Happy Members</span>
  </p>
</div>


  </div>
</div>



      </div>
    </section>
  )
}
