import { Suspense } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import GallerySubContent from "./GallerySubContent";

export default function GallerySubPage() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<div >Loading gallery...</div>}>
        <GallerySubContent />
      </Suspense>

      <Footer />
    </>
  );
}
