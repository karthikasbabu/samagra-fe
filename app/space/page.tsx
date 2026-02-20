"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Link from "next/link";
import WhatsAppButton from "../components/WhatsAppButton";
import FloatingAssessmentCTA from "../components/FloatingAssessmentCTA";
import styles from "./space.module.css";
import { useRef } from "react";
import * as THREE from "three";


function ThreeLogo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    scene.add(new THREE.AmbientLight(0xffffff, 0.99));

    const light = new THREE.DirectionalLight(0xffffff, 0.8);
    light.position.set(1, 1, 3);
    scene.add(light);

    const loader = new THREE.TextureLoader();
    const texture = loader.load("/images/Space-logo1.png");


loader.load("/images/Space-logo1.png", (texture) => {
  const aspect = texture.image.width / texture.image.height;

  const baseHeight = 4.4; // ← slightly bigger than before
  const width = baseHeight * aspect;

  const geometry = new THREE.PlaneGeometry(width, baseHeight);

  const material = new THREE.MeshPhysicalMaterial({
    map: texture,
    transparent: true,
    roughness: 0.45,
    metalness: 0.2,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  });

  const logo = new THREE.Mesh(geometry, material);

  // 👇 responsive scaling
  const scale =
    window.innerWidth < 640
      ? 0.55     // mobile
      : window.innerWidth < 1024
      ? 0.75     // tablet
      : 1;       // desktop keeps full size

  logo.scale.set(scale, scale, scale);

  scene.add(logo);

  animateLogo(logo);
});



    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.7;
    };

    document.addEventListener("mousemove", handleMouseMove);

   function animateLogo(logo: THREE.Mesh) {
  let targetX = 0;
  let targetY = 0;

  const handleMouseMove = (e: MouseEvent) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
    targetY = (e.clientY / window.innerHeight - 0.5) * 0.7;
  };

  document.addEventListener("mousemove", handleMouseMove);

  const animate = () => {
    requestAnimationFrame(animate);

    logo.rotation.y += (targetX - logo.rotation.y) * 0.14;
    logo.rotation.x += (targetY - logo.rotation.x) * 0.14;
    logo.position.y = Math.sin(Date.now() * 0.001) * 0.06;

    renderer.render(scene, camera);
  };

  animate();
}


    const handleResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);

  scene.children.forEach((child) => {
    if (child instanceof THREE.Mesh) {
      const scale =
        window.innerWidth < 640
          ? 0.45
          : window.innerWidth < 1024
          ? 0.75
          : 1;

      child.scale.set(scale, scale, scale);
    }
  });
};

    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
     className="absolute inset-0 w-full h-full z-[5] opacity-95"
    />
  );
}

// ✅ COUNTER HOOK (must be above component)
const useRafCounter = (target: number, duration: number = 1200) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    const from = 0;
    const to = target;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;

      const progress = Math.min((timestamp - start) / duration, 1);
      setCurrent(Math.floor(from + (to - from) * progress));

      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return current;
};



// Types for counters
type CounterValue = number | { start: number; end: number } | null;



export default function SpacePage() {

  
  // =======================
  //        STATS
  // =======================
  const stats = [
    { id: 1, value: 6, suffix: "+", text: "Years of fostering entrepreneurial growth" },
    { id: 2, value: 100, suffix: "+", text: "Global Entrepreneurs across diverse industries" },
    { id: 3, value: 8, suffix: "+", text: "Countries connected through one network" },
    { id: 4, value: 100, suffix: "+", text: "Learning Interventions every year" },

    // 🔥 RANGE item — animated!
    {
      id: 5,
      range: { start: 10, end: 2300 },
      text: "Turnover range of our member businesses",
    },
  ];



  // =======================
  //   CREATE COUNTER VALUES
  // =======================
const c1 = useRafCounter(6, 1200 + 6 * 10);
const c2 = useRafCounter(100, 1200 + 100 * 10);
const c3 = useRafCounter(8, 1200 + 8 * 10);
const c4 = useRafCounter(100, 1200 + 100 * 10);
const c5start = useRafCounter(10, 1200);
const c5end = useRafCounter(2300, 1800);

const counters: CounterValue[] = [
  c1,
  c2,
  c3,
  c4,
  { start: c5start, end: c5end }
];




  // =======================
  //   STATE FOR MODAL
  // =======================
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white text-slate-900">

      {/* =====================
    NEW HERO SECTION
===================== */}
<section className={`relative w-full h-screen overflow-hidden ${styles.heroBackground}`}>

  {/* Background Video */}
 

  {/* Wave Background */}
  <div className="absolute bottom-0 left-0 w-full h-[70%] pointer-events-none z-[1]">
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute w-full h-full">
      <path
        d="M0,160 C360,220 1080,100 1440,160 L1440,320 L0,320 Z"
        fill="rgba(0,120,255,0.08)"
      />
    </svg>

    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute w-full h-full">
      <path
        d="M0,180 C360,140 1080,220 1440,180 L1440,320 L0,320 Z"
        fill="rgba(0,120,255,0.04)"
      />
    </svg>

    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute w-full h-full">
      <path
        d="M0,150 C360,200 1080,120 1440,150 L1440,320 L0,320 Z"
        fill="rgba(0,120,255,0.03)"
      />
    </svg>
  </div>
{/* Soft Top & Bottom Shadow Gradient */}
<div className="absolute inset-0 z-0 pointer-events-none">

  {/* Top shadow */}
  <div className="absolute top-0 left-0 w-full h-[35%] 
    bg-gradient-to-b from-gray-400/50 via-gray-200/30 to-transparent" />

  {/* Bottom shadow */}
  <div className="absolute bottom-0 left-0 w-full h-[45%] 
    bg-gradient-to-t from-[#bfc7d6] via-[#d9dde7]/70 to-transparent" />

  {/* Subtle center light */}
  <div className={`absolute inset-0 ${styles.bgRadialGradient}`} />

</div>

  {/* Three.js Canvas */}
  <ThreeLogo />

  {/* Text Content */}
  <div className="absolute bottom-[5%] w-full text-center z-[10] px-6">

    {/* Tagline */}
    <p className="text-[18px] md:text-[20px] font-medium text-[#002B6B] tracking-[4px] uppercase">
      Global | Premium | Collaborative | Growth-Oriented
    </p>

    {/* Heading */}
    <h1 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-wide text-[#002B6B]">
      COMMUNITY OF ENTREPRENEURS
    </h1>

    {/* CTA */}
    <div className="mt-8">
      <Link
        href="/contact"
        className="group inline-flex items-center gap-3 
        bg-[#00A9FF] hover:bg-[#00BFFF] 
        text-white px-6 py-3 rounded-full
        font-semibold shadow-lg transition-all duration-300
        hover:-translate-y-1"
      >
        <span className="transition-all duration-300 group-hover:tracking-wide">
          Join SPACE
        </span>
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-2"
        />
      </Link>
    </div>
  </div>
</section>



{/* =====================================================
      TOP STATS SECTION (MATCHING SCREENSHOT)
====================================================== */}
<section className="w-full bg-white py-16 px-6">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

    {/* CARD 1 */}
    <div className="rounded-[28px] bg-gradient-to-b from-[#0246ab] to-[#0A174E] p-6 text-center text-white shadow-lg">
      <div className="text-5xl font-bold text-[#00BFFF]">{c1}+ </div>
      <p className="mt-2 text-sm leading-normal">
        Years of fostering <br /> entrepreneurial growth
      </p>
    </div>

    {/* CARD 2 */}
    <div className="rounded-[28px] bg-gradient-to-b from-[#0246ab] to-[#0A174E] p-6 text-center text-white shadow-lg">
      <div className="text-5xl font-bold text-[#00BFFF]">{c2}+ </div>
      <p className="mt-2 text-sm leading-normal">
        Global Entrepreneurs <br /> across diverse industries
      </p>
    </div>

    {/* CARD 3 */}
    <div className="rounded-[28px] bg-gradient-to-b from-[#0246ab] to-[#0A174E] p-6 text-center text-white shadow-lg">
      <div className="text-5xl font-bold text-[#00BFFF]">{c3}+ </div>
      <p className="mt-2 text-sm leading-normal">
        Countries connected <br /> through one network
      </p>
    </div>

    {/* CARD 4 */}
    <div className="rounded-[28px] bg-gradient-to-b from-[#0246ab] to-[#0A174E] p-6 text-center text-white shadow-lg">
      <div className="text-5xl font-bold text-[#00BFFF]">{c4}+ </div>
      <p className="mt-2 text-sm leading-normal">
        Learning Interventions <br /> every year
      </p>
    </div>

    {/* CARD 5 */}
    <div className="rounded-[28px] bg-gradient-to-b from-[#0246ab] to-[#0A174E] p-6 text-center text-white shadow-lg">
      <div className="text-3xl font-bold text-[#00BFFF]">
        ₹{c5start} Cr – ₹{c5end.toLocaleString()} Cr
      </div>
      <p className="mt-2 text-sm leading-normal">
        Turnover range of our <br /> member businesses
      </p>
    </div>

  </div>
</section>


{/* =====================================================
      SPACE LOGO + ECOSYSTEM TITLE SECTION
====================================================== */}
<section className="w-full bg-white pt-0 pb-8 px-6 mt-[-70px]">
  <div className="max-w-6xl mx-auto">

    {/* ROW: logo + title */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

      {/* LEFT — LOGO */}
      <div className="text-left">
        <Image
          src="/images/Space-logo.png"
          width={500}
          height={200}
          alt="SPACE logo"
          className="w-[320px] md:w-[420px]"
        />
      </div>

      {/* RIGHT — TITLE */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#0A1A56]">
          An Ecosystem <br /> for Entrepreneurs
        </h1>
      </div>

    </div>

    {/* PARAGRAPH — aligned perfectly with logo */}
    <div className="mt-6 lg:mt-[-80px] max-w-[80%]">
      <p className="text-[17px] md:text-lg text-[#333] leading-relaxed text-left">
        SPACE stands as Kerala&apos;s finest and most exclusive community of visionary entrepreneurs.
        Bringing together entrepreneurs leading businesses from ₹10 Cr to ₹2,300 Cr across
        8+ countries, SPACE builds a powerful ecosystem for collaborative learning and growth.
      </p>
    </div>

  </div>
</section>



        {/* =====================
            WHY SECTION
        ====================== */}
 <section className="relative w-full bg-white py-26 px-6 overflow-hidden">

  {/* RIGHT LOGO EXACTLY LIKE SCREENSHOT */}
<div
  className="
    block 
    absolute 
    right-[-1050px]
    top-[-290px]
    w-[1500px] 
    h-[1500px]
    pointer-events-none 
    z-[1]

    max-[934px]:top-[2px]

    /* mobile wrapper correction */
    max-[421px]:w-[350px]
    max-[421px]:h-[350px]
    max-[421px]:right-[-315px]
    max-[421px]:top-[220px]
    /* IMPORTANT: enable transforms */
    max-[421px]:transform
    max-[421px]:scale-[1.8]
    max-[421px]:origin-top-right
  "
>


  {/* SHADOW */}
  <img
    src="/images/space-logo-shadow.png"
    alt="Logo Shadow"
    className="
      absolute 
      top-[-105px] 
      left-[-130px]
      w-[1100px] 
      h-[1100px] 
      object-contain 
      z-[1]

      /* MOBILE SHADOW FIX */
      max-[421px]:w-[350px]
      max-[421px]:h-[350px]
      max-[421px]:top-[-29px]
      max-[421px]:left-[-1px]
    "
  />

  {/* MAIN LOGO */}
  <Image
    src="/images/Space-logo.png"
    alt="SPACE background logo"
    width={850}
    height={850}
    className="
      relative 
      object-contain 
      z-[2]

      /* MOBILE LOGO FIX (MUST MATCH SHADOW SIZE) */
      max-[421px]:w-[260px]
      max-[421px]:h-[260px]
      max-[421px]:left-[40px]
      max-[421px]:top-[10px]
    "
  />
</div>


  <div className="max-w-6xl mx-auto relative z-[5]">
    
    {/* Heading */}
    <h2 className="text-6xl font-bold text-[#0A1A56] leading-tight mb-8">
      Why Leaders <br /> Choose SPACE?
    </h2>

{/* CROPPED SPACE LOGO — stays under heading on <=934px */}
<div
  className="
    absolute
    right-[-1050px]
    top-[-250px]
    w-[1500px]
    h-[1500px]
    pointer-events-none
    z-[10]

    /* on <=934px: move logo DOWN below heading */
    max-[934px]:top-[190px]
    max-[934px]:mb-[200px]
  
  "
>
  {/* Shadow */}
  <img
    src="/images/space-logo-shadow.png"
    className="
      absolute top-[-100px] left-[-125px]
      w-[1100px] h-[1100px]
      object-contain
      z-[1]

    "
  />

  {/* Logo */}
  <Image
  alt="mobile-image"
    src="/images/Space-logo.png"
    width={850}
    height={850}
    className="relative object-contain z-[2] "
  />
</div>

    {/* Cards */}
    <div className="relative z-[20] max-[934px]:mt-[380px]  max-[517px]:mt-[260px] max-[421px]:mt-[160px]">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      <div className="bg-gradient-to-r from-[#0A1A56] to-[#0051A8] text-white p-6 rounded-4xl z-[10]">
        <h3 className="text-xl font-semibold text-[#00BFFF]">Growth Thinking</h3>
        <p className="text-sm mt-2">
          Build a mindset that enables clarity, scale, and long-term success.
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#0A1A56] to-[#0051A8] text-white p-6 rounded-4xl z-[10]">
        <h3 className="text-xl font-semibold text-[#00BFFF]">Collaborative Learning</h3>
        <p className="text-sm mt-2">
          Learn from real entrepreneurs through shared wisdom and collective experience.
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#0A1A56] to-[#0051A8] text-white p-6 rounded-4xl z-[10]">
        <h3 className="text-xl font-semibold text-[#00BFFF]">Global Business Perspective</h3>
        <p className="text-sm mt-2">
          Gain exposure to international markets and world-class leadership practices across 8+ countries.
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#0A1A56] to-[#0051A8] text-white p-6 rounded-4xl z-[10]">
        <h3 className="text-xl font-semibold text-[#00BFFF]">Continuous Learning Culture</h3>
        <p className="text-sm mt-2">
          Stay future-ready with structured, ongoing learning interventions throughout the year.
        </p>
      </div>

      <div className="bg-gradient-to-r from-[#0A1A56] to-[#0051A8] text-white p-6 rounded-4xl z-[10]">
        <h3 className="text-xl font-semibold text-[#00BFFF]">Ethical & People-First Leadership</h3>
        <p className="text-sm mt-2">
          Grow a business rooted in values, trust, and a strong focus on people.
        </p>
      </div>

    </div>
    </div>
  </div>


</section>


{/* GROUP PHOTO OVERLAP SECTION */}
{/* =========================
   SPACE LOGO + GROUP PHOTO
========================= */}
<section className="relative w-full bg-white overflow-hidden">

  {/* BACKGROUND SPACE LOGO WITH SHADOW */}
  <div
    className="
      absolute
      left-[-560px]
      top-[-420px]
      w-[1100px] h-[1100px]
      pointer-events-none
      select-none
      z-0

      max-[520px]:w-[720px]
      max-[520px]:h-[720px]
      max-[520px]:left-[-340px]
      max-[520px]:top-[-260px]
    "
  >
    {/* SHADOW */}
    <img
      src="/images/space-logo-shadow.png"
      alt=""
      className="
        absolute
        inset-0
        w-[1200px] h-[1100px]
        object-contain
        scale-[1.15]
        translate-x-[14px]
        translate-y-[15px]
        opacity-100
        blur-[3px]

        max-[520px]:w-[800px]
        max-[520px]:h-[760px]
        max-[520px]:scale-[1.05]
        max-[520px]:translate-x-[10px]
        max-[520px]:translate-y-[10px]
        max-[520px]:blur-[2px]
      "
    />

    {/* MAIN LOGO */}
    <img
      src="/images/Space-logo.png"
      alt="SPACE Background Logo"
      className="
        absolute
        inset-0
        w-full
        h-full
        object-contain
      "
    />
  </div>

  {/* GROUP PHOTO */}
  <div className="relative z-10">
    <img
      src="/images/space-group-photo.png"
      alt="SPACE Group"
      className="
        w-full
        max-h-[650px]
        object-cover
      "
    />
  </div>

</section>






{/* =========================
   THE SPACE PROMISE SECTION
   ========================= */}
<section className="w-full bg-white pt-0 pb-20 px-6 text-center items-center">

  {/* Heading */}
  <div className="text-center max-w-3xl mx-auto mb-14">
    <h2 className="text-4xl font-semibold text-[#1E3161] mb-3">
      The SPACE Promise
    </h2>
    <p className="text-gray-600 text-[16px] leading-relaxed">
      Transforming entrepreneurs into future-ready leaders who build scalable,
      ethical, globally-competitive organizations.
    </p>
  </div>

  {/* MUCH smaller spacing between cards */}
<div className="max-w-7xl mx-auto space-y-6 items-center justify-center
  max-[580px]:space-y-8">




    {/* ROW 1 — Right aligned */}
<div className="
  flex items-center justify-end gap-4 -translate-x-25%
  max-[580px]:justify-center
  max-[580px]:translate-x-0
  max-[580px]:flex-col
">

  <div className="text-[#00A4E4] text-7xl font-bold leading-none">1</div>

<div className="
  border border-[#09046d] rounded-[28px] px-6 pt-2 pb-6 w-[32%]
  max-[580px]:w-full
">

    
    {/* Big image, no extra space */}
   <div className="flex justify-center mb-1">
  <div className="h-[55px] flex items-center">
    <Image
      src="/images/mission-2030.png"
      alt="Mission 2030"
      width={180}
      height={55}
      className="object-contain"
    />
  </div>
</div>


    <p className="text-gray-700 text-[15px] leading-relaxed">
      Guiding entrepreneurs to think big, set bold milestones, and grow with purpose.
    </p>
  </div>
</div>


    {/* ROW 2 — Center aligned */}
<div className="
  flex items-center justify-center gap-4 -translate-x-50%
  max-[580px]:translate-x-0
  max-[580px]:flex-col
">

      <div className="text-[#00A4E4] text-7xl font-bold leading-none">2</div>

<div className="
  border border-[#09046d] rounded-[28px] p-6 w-[32%]
  max-[580px]:w-full
">

        <h3 className="text-[#009DDB] text-lg font-semibold mb-1">
          Preparing Entrepreneurs for IPO-Ready Growth
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed">
          SPACE equips you with the mindset, systems, and strategies to build a business
          that&apos;s truly IPO-ready.
        </p>
      </div>
    </div>

    {/* ROW 3 — Left aligned */}
    <div className="
  flex items-center justify-start gap-4
  max-[580px]:justify-center
  max-[580px]:flex-col
">

      <div className="text-[#00A4E4] text-7xl font-bold leading-none">3</div>

      <div className="
  border border-[#09046d] rounded-[28px] p-6 w-[32%]
  max-[580px]:w-full
">

        <h3 className="text-[#009DDB] text-lg font-semibold mb-1">
          Kerala Business to International Markets
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed">
          SPACE has empowered entrepreneurs to enter, expand, and excel in international markets.
        </p>
      </div>
    </div>

  </div>
</section>



{/* =========================
   SPACE QUOTE – FOOTER (CORRECT & FINAL)
========================= */}
<section className="relative w-full bg-gradient-to-b from-[#1a2b6f] to-[#1e3a8a] pt-[60px] pb-[60px] overflow-visible  max-[813px]:pt-[-0px]
    max-[813px]:pb-[24px]">

  {/* CONTENT */}
  <div className="max-w-7xl mx-auto px-4 relative z-10">
    <div
      className="
        flex items-center
        max-[813px]:flex-col
        max-[813px]:items-center
        max-[813px]:gap-3
      "
    >

      {/* MADHU IMAGE — MOBILE ONLY (TOP) */}
      <img
        src="/images/madhu-placeholder.png"
        alt="Madhu Bhaskaran"
        className="
          hidden
          max-[813px]:block
          h-[420px]
          w-auto
          object-contain
        "
      />

      {/* LEFT — CHATBOX */}
      <div
        className="
          relative
          w-[62%]
          px-[20px]
          pt-[38px] pb-[38px]
          h-[220px]
          flex
          items-center

          before:content-['']
          before:absolute
          before:inset-0
          before:bg-[url('/images/Chatbox-01.png')]
          before:bg-no-repeat
          before:bg-[length:100%_auto]
          before:bg-center
max-[813px]:before:hidden 
          /* 🔽 MOBILE FIX */
    max-[813px]:mt-[-100px]
  
    max-[813px]:mb-[0px]
    max-[813px]:h-auto
    max-[813px]:w-full
        "
      >
        <div
          className="
            px-[22%] pt-[28px] pb-[28px]
            max-lg:px-[16%]
            max-md:px-[12%]
            max-sm:px-[12%]
            max-sm:text-[14px]
            max-sm:py-[8px]
             max-[813px]:px-[10%]
    max-[813px]:pt-[8px]
    max-[813px]:pb-[8px]
            text-white
          "
        >
          <p className="text-[17px] leading-relaxed font-light">
            “SPACE is a Bridge between Conventional Business and New Age Business
            and has a balanced approach to integrate the Best of both works”
          </p>

          <p className="mt-1 text-[#00A4E4] text-[22px] font-semibold mr-4 text-right">
            – Madhu Bhaskaran
          </p>
        </div>
      </div>

    </div>
  </div>

  {/* MADHU IMAGE — DESKTOP ONLY */}
  <img
    src="/images/madhu-placeholder.png"
    alt="Madhu Bhaskaran"
    className="
      absolute
      bottom-0

      right-[calc((100%-1280px)/2)]
      max-xl:right-4
      max-lg:right-0

      h-[520px]
      w-auto
      object-contain
      pointer-events-none

      max-lg:h-[460px]
      max-[813px]:hidden
    "
  />

</section>


      </div>
      <FloatingAssessmentCTA />
<WhatsAppButton />
      <Footer />
    </>
  );
}
