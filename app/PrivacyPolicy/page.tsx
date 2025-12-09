"use client";
import Navbar from "../../app/components/Navbar";
import Footer from "../../app/components/Footer";
import React from "react";
import styles from "./privacy.module.css";
import ChatbotPage from "../chatbot/page";
import WhatsAppButton from "../components/WhatsAppButton";

export default function PrivacyPolicy() {
  return (
    <>
    <Navbar />
        <div className={styles.privacyPage}>
      <header className={styles.header}>
        <h1>Privacy Policy</h1>
        <p className={styles.subHeading}>
        <strong>Effective Date: 01-12-2025</strong> <br />
Samagra Progressive Learning Solutions Pvt Ltd is committed to protecting your privacy and 
safeguarding the personal information you share with us. This Privacy Policy explains how 
we collect, use, disclose, and secure your information when you access our website, 
applications, or services, including the SPACE Community App. 
By using our services, you agree to the terms described in this Privacy Policy. 
        </p>
      </header>

      <div className={styles.content}>
        <section>
          <h2>1. Information We Collect </h2>
          <h3>1.1 Registration Information </h3>
          <p>
           To provide personalized services, we may collect personal details such as your name, email 
address, phone number, and profile information during registration. 
          </p>
          <h3>1.2 Learning Activities </h3>
          <p>
          When you engage with our training programs or communities, we collect information related 
to assignments, progress, activities, and responses to enhance your learning experience. 
          </p>
          <h3>1.3 Communication Data </h3>
          <p>
           We may collect data from your interactions within our platforms, including messages, 
comments, and discussion activity. 
          </p>

<h3>1.4 Usage & Technical Information </h3>
          <p>
          We may automatically collect certain information from your device, such as IP address, 
browser/device details, access logs, and app/website usage patterns to improve system 
performance and user experience. 
          </p>

        </section>

        <section>
          <h2>2. How We Use Your Information </h2>
          <h3>2.1 Delivering Services </h3>
          
          
           <ul>  Your information enables us to: 
           <li>Provide training content </li>
           <li>Track your progress </li>
           <li>Personalize recommendations and learning paths </li>
           </ul>
      
           <h3>2.2 Community Engagement  </h3>
          <p>
           We use your information to facilitate discussions, peer interactions, and collaborative 
activities within the SPACE community. 
          </p>

  <h3>2.3 Communication </h3>
          
          
           <ul>  We may use your contact details to send: 
           <li>Program updates </li>
           <li>Training notifications </li>
           <li>Important announcements you may manage or opt out of communications at any time. </li>
           </ul>
         
        </section>

        <section>
          <h2>3. Information Sharing </h2>
          <p>We prioritize the confidentiality of your personal and training-related information. We do not 
sell, rent, or disclose your information to third parties, except in the following cases: </p>
<h3>3.1 Community Visibility </h3>
          <p>Basic profile details and certain learning activities may be visible to other members to 
support collaboration and networking. </p>

<h3>3.2 Service Providers </h3>
<p>We may share necessary information with trusted third-party service providers who assist in 
operating, securing, or improving our website/app. They are strictly bound to use the 
information only for service-related purposes. </p>
<h3>3.3 Legal Requirements </h3>
<p>We may disclose information if required by law, legal process, court order, or government 
request.</p>
        </section>

        <section>
          <h2>4. Data Security </h2>
          <p>
            We implement industry-standard administrative, technical, and physical security measures to 
protect your personal data from unauthorized access, alteration, or disclosure.
Confidential and intellectual property-related content is protected with additional safeguards. 
          </p>
        </section>

        <section>
          <h2>5. Children&apos;s Privacy </h2>
          <p>
            Our services are intended for individuals 21 years and above. We do not knowingly collect 
information from children. If you believe a minor has provided us with personal data, please 
contact us so we can take immediate action. 
          </p>
        </section>

        <section>
          <h2>6. Changes to This Privacy Policy </h2>
          <p>
           We may update this Privacy Policy periodically to reflect changes in our processes or legal 
requirements. The revised policy will be posted on this page with an updated &quot;Effective 
Date.&quot; Continued use of our services indicates acceptance of the updated policy. 
          </p>
        </section>

        <section>
          <h2>7. Contact Us </h2>
          <p>
           If you have questions, concerns, or requests regarding this Privacy Policy, please reach us at: 
          </p>
          <p><strong> Samagra Progressive Learning Solutions Pvt Ltd</strong> <br />
          C.C. 56/367E1, Second Floor, <br/>
Illy`&apos;s Arcade, Parampithara Cross Road, <br/>
Panampilly Nagar, Cochin - 682036, <br />
Kerala, India </p>
<p><strong>Phone:</strong> +91 9288021552 <br />
<strong>Email:</strong> info@samagralearning.com </p>
        </section>

        
      </div>
    </div>
    <WhatsAppButton />
    <ChatbotPage />
    <Footer />
    </>
  );
}
