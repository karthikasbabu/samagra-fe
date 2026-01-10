"use client";

import Link from "next/link";
import { ClipboardCheck } from "lucide-react";
import styles from "@/styles/FloatingAssessmentCTA.module.css";

const assessmentUrl = process.env.NEXT_PUBLIC_ASSESSMENT_URL!;

export default function FloatingAssessmentCTA() {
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
