"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import styles from "../../styles/Home.module.css";

type Session = {
  schedule: number;
  date: string;
  comment: string;
};

type Webinar = {
  webinar_id: number;
  title: string;
  description: string;
  sessions: Session[];
};

export default function LiveSessions() {
  const [webinars, setWebinars] = useState<Webinar[]>([]);
  const [loading, setLoading] = useState(true);

  // Load webinars
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/everwebinar/list");
        const data = await res.json();

        const webinarsWithSessions = await Promise.all(
          (data.webinars || []).map(async (webinar: any) => {
            try {
              const sRes = await fetch(
                `/api/everwebinar/sessions?webinar_id=${webinar.webinar_id}`
              );
              const sData = await sRes.json();

              const sessions = (sData.webinar?.schedules || []).map((s: any) => ({
                schedule: Number(s.schedule),
                date: s.date,
                comment: s.comment,
              }));

              return { ...webinar, sessions };
            } catch {
              return { ...webinar, sessions: [] };
            }
          })
        );

        setWebinars(webinarsWithSessions);
      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    }

    loadData();
  }, []);

  if (loading) return <p className="text-center py-10 animate-pulse">Loading...</p>;

  return (
    <section className={styles.liveSessionsSection}>
      <h2 className={styles.sectionHeading}>
        Join Our Next Upcoming <br /> Programs
      </h2>
      <p className={styles.sectionSubtext}>
        Join the session for your company and boost your <br /> business 10x!
      </p>

      <div className={styles.liveSessionsGrid}>
        {webinars.map((w, idx) => (
          <motion.div
  key={w.webinar_id}
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: idx * 0.2 }}
  whileHover={{ scale: 1.03 }}
  className="p-6 rounded-xl shadow-lg bg-[#06085a] text-white 
             flex flex-col items-center justify-start text-center"
>
  <h3 className="text-2xl font-semibold mb-3">{w.title}</h3>

  <p className="text-gray-300 mb-6">{w.description}</p>

  {/* Next Sessions */}
  {w.sessions.length > 0 && (
    <div className="mb-5">
      <p className="text-gray-200 font-semibold mb-4 flex items-center justify-center gap-2">
        <CalendarDays size={18} /> Upcoming Sessions:
      </p>

      {w.sessions.slice(0, 3).map((s, i) => {
        const formatted = new Date(s.date).toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });

        return (
          <p key={i} className="text-gray-300 text-sm">
            • {formatted}
          </p>
        );
      })}
    </div>
  )}

  {/* Button */}
  <div className="flex justify-center w-full">
    <a
      href="/webinar"
      className="flex items-center mt-4 px-3 py-1 rounded-full 
                 bg-white text-[#04016C] font-semibold border border-[#04016C] 
                 transition w-[160px] pr-2"
    >
      Enquiry

      <span className="w-7 h-7 rounded-full bg-[#04016C] flex items-center justify-center ml-auto">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 text-blue-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17l9-9m0 0H8m8 0v8"
          />
        </svg>
      </span>
    </a>
  </div>
</motion.div>

        ))}
      </div>
    </section>
  );
}
