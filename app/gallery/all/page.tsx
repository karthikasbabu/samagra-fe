import { Suspense } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import GalleryAllContent from "./GalleryAllContent";

export default function GalleryAllPage() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<div style={{ padding: 100 }}>Loading gallery...</div>}>
        <GalleryAllContent />
      </Suspense>

      <Footer />
    </>
  );
}
