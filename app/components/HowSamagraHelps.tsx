"use client"
import Image from "next/image"
import styles from '../../styles/Home.module.css'

export default function HowSamagraHelps() {
  return (
   <section className={`howSamagraSection ${styles.howSamagraSection}`}>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side Content */}
        <div className="space-y-8">
          <h2 className={`${styles.howSamagraHeading} tracking-tight`}>
  How Samagra Helps You To Grow?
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
       Expert-Guided Learning
      </h3>
      <p className="text-gray-600 text-sm leading-snug">
        Practical & proven strategies
from experienced <strong>Business Strategist and Successful
Entrepreneurs</strong>.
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
           Practical Implementation
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
          <strong>Tools, methods and ready-to-use templates</strong> that drive measurable business outcomes.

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
           Global Community of Achievers
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
         <strong>Powerful network of growth-minded entrepreneurs</strong> from 8+ countries, who learn, share, and scale together.
        </p>
      </div>
    </div>
  </div>
</div>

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
          360° Transformation
        </h3>
        <p className="text-gray-600 text-sm leading-snug">
          From <strong>mindset to management</strong> we
help entrepreneurs to build a profitable, scalable and
future-ready business.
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
      src="/images/samagra-helps-img1.jpg"
      alt="Samagra helps image1"
      width={214}
      height={403}
      loading="lazy"
      className="rounded-2xl object-cover"
    />
  </div>

  {/* Right Image */}
  <div className="relative">
    <Image
      src="/images/samagra-helps-img2.jpg"
      alt="Samagra helps image2"
      width={341}
      height={403}
      loading="lazy"
      className="rounded-2xl object-cover"
    />

    {/* Member Counter Badge (overlapping both images) */}
  <div className={`${styles.memberBadge}`}>
<div className="flex items-center">
  <div className="flex -space-x-2">

    <Image
      src="/images/clients/Lakshya-01.png"
      alt="Client Lakshya"
      width={80}     // increased for sharper rendering
      height={80}
      loading="lazy"
      className="w-[42px] h-[42px] rounded-full border-2 border-white object-contain shadow-sm bg-white p-[2px]"
    />

    <Image
      src="/images/clients/Cigma-01.png"
      alt="Client Cigma"
      width={80}
      height={80}
      loading="lazy"
      className="w-[42px] h-[42px] rounded-full border-2 border-white object-contain shadow-sm bg-white p-[2px]"
    />

    <Image
      src="/images/clients/NAvio-01.png"
      alt="Client Navio"
      width={80}
      height={80}
      loading="lazy"
      className="w-[42px] h-[42px] rounded-full border-2 border-white object-contain shadow-sm bg-white p-[2px]"
    />

  </div>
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
