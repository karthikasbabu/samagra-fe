// app/components/LiveSessions.tsx
import SessionCard from "./SessionCard"
import styles from '../../styles/Home.module.css'
export default function LiveSessions() {
  const sessions = [
    { id: 1, title: "PEOPLE MANAGEMENT PROGRAM @KOCHI", description: "“You are equally accountable if your employees are not performing up to expectations”", subdescription:"Our comprehensive one day offline program covers the main 3 important Pillars of People management!", date: "November 15, 2025" },
    { id: 2, title: "PERFORMANCE REVIEW MASTERY @DUBAI", description: "The majority of SMEs do not have an effective mechanism in place for reviewing employee performance. Do you have one?", subdescription:"Learn to create a successful performance evaluation process in your company !", date: "Date" },
    { id: 3, title: "SALES RE-ENGINEERING @COIMBATORE", description: "Build and Prepare your team to sell with complete assurance and Confidence.", subdescription:"Increase your sales journey with the Top business strategist and coach with proven techniques.", date: "Date" },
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
