// app/components/LiveSessions.tsx
import SessionCard from "./SessionCard"
import styles from '../../styles/Home.module.css'
export default function LiveSessions() {
  const sessions = [
    { id: 1, title: "Scaling Your Startup", speaker: "Ashly Thomas", time: "11:30 AM" },
    { id: 2, title: "Scaling Your Startup", speaker: "Ashly Thomas", time: "11:30 AM" },
    { id: 3, title: "Scaling Your Startup", speaker: "Ashly Thomas", time: "11:30 AM" },
  ]

  return (
   <section className={styles.liveSessionsSection}>
  <h2 className={styles.sectionHeading}>
    Join Our Next Upcoming <br />Programs
  </h2>
  <p className={styles.sectionSubtext}>
    Join the session for your company and boosts your <br /> business 10x!
  </p>

  <div className={styles.liveSessionsGrid}>
    {sessions.map((s) => (
      <SessionCard key={s.id} {...s} />
    ))}
  </div>
</section>

  )
}
