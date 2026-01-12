"use client";

import Link from "next/link";
import { ClipboardCheck } from "lucide-react";
import styles from "@/styles/FloatingAssessmentCTA.module.css";
import { getAssessmentUrl } from "@/app/config";
import { useEffect, useState } from "react";

export default function FloatingAssessmentCTA() {
  const [assessmentUrl, setAssessmentUrl] = useState("");

  useEffect(() => {
    setAssessmentUrl(getAssessmentUrl());
  }, []);

  if (!assessmentUrl) return null; // avoid SSR / hydration issues

  return (
    <Link
      href={assessmentUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.assessmentIcon}
      aria-label="Start SME Business Assessment"
    >
      <ClipboardCheck size={22} />
    </Link>
  );
}
