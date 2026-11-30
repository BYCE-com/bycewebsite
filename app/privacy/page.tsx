import type { Metadata } from "next";
import { LegalSection, LegalShell } from "../../components/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — BYCE",
  description: "How BYCE collects, uses and protects personal data for members, partner gyms and website visitors.",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      index="LEGAL / 02"
      title={<>PRIVACY <span className="t-flat">POLICY</span></>}
      summary="How BYCE collects, uses and protects personal data when you use the app, the website or a partner gym."
      updated="30 November 2026"
    >
      <LegalSection number="01" title="WHO WE ARE">
        <p>
          BYCE Technologies LLP, 2/1149/I 100, Hilite Business Park, Olavanna, Kozhikode, Kerala, India, is the data
          fiduciary for personal data processed through the BYCE app and website under India’s Digital Personal Data
          Protection Act, 2023.
        </p>
      </LegalSection>

      <LegalSection number="02" title="WHAT WE COLLECT">
        <ul className="list-disc space-y-2 pl-5 marker:text-[#b8ee3e]">
          <li>Account details: name, email address, phone number and profile photo if you add one.</li>
          <li>
            Membership and transaction details: plan, term and payment status. Payments are processed by third
            parties; we do not store full card numbers.
          </li>
          <li>Booking and check-in data: partner gym, date, time and QR validation.</li>
          <li>
            Location: approximate location if you allow it, so we can show nearby gyms. The service works with
            location turned off.
          </li>
          <li>Device and usage data: app version, operating system, IP address, log data and crash reports.</li>
          <li>Support data: messages and attachments you send to us.</li>
        </ul>
        <p>
          Please do not send us sensitive health information. If you choose to share fitness goals or limitations with
          a partner gym, that exchange is between you and the gym.
        </p>
      </LegalSection>

      <LegalSection number="03" title="HOW WE USE IT">
        <ul className="list-disc space-y-2 pl-5 marker:text-[#b8ee3e]">
          <li>Create and secure your account, and activate your pass.</li>
          <li>Process payments, cancellations and refunds.</li>
          <li>Manage bookings and check-ins, and validate entry with the partner.</li>
          <li>Provide support, prevent fraud and keep the network safe.</li>
          <li>Improve the app, the website and the partner network.</li>
          <li>Meet legal, tax and accounting obligations.</li>
          <li>Send service messages. We send marketing only where you have opted in.</li>
        </ul>
        <p>
          Where consent is required, we ask for it separately. You can withdraw consent by emailing us. Withdrawal
          does not affect processing that already happened.
        </p>
      </LegalSection>

      <LegalSection number="04" title="WHO WE SHARE IT WITH">
        <ul className="list-disc space-y-2 pl-5 marker:text-[#b8ee3e]">
          <li>
            Partner gyms: the name, photo and check-in details needed to verify your entry and settle the visit.
          </li>
          <li>
            Service providers: payment processors, cloud hosting, messaging, analytics and support tools working
            under contract with us.
          </li>
          <li>Professional advisers, authorities and courts where the law requires it.</li>
          <li>A buyer or successor if the business is sold or reorganised.</li>
        </ul>
        <p>We do not sell your personal data.</p>
      </LegalSection>

      <LegalSection number="05" title="COOKIES AND WEBSITE DATA">
        <p>
          The website uses essential storage needed to function. We do not use advertising cookies. If we add
          analytics, we will update this policy and, where required, ask for consent.
        </p>
      </LegalSection>

      <LegalSection number="06" title="HOW LONG WE KEEP IT">
        <p>
          We keep account data while your account is active and for as long as needed to provide the service. After
          closure, we retain what is required for tax, accounting, fraud prevention and legal claims, then delete or
          anonymise it.
        </p>
        <p>
          Check-in records may be kept for dispute resolution and partner settlement. Backup copies are deleted on
          the normal backup cycle.
        </p>
      </LegalSection>

      <LegalSection number="07" title="SECURITY">
        <p>
          We use reasonable technical and organisational safeguards, including encryption in transit, access controls
          and monitoring. No system is completely secure. If you suspect misuse of your account, tell us promptly.
        </p>
      </LegalSection>

      <LegalSection number="08" title="YOUR RIGHTS">
        <p>
          Subject to applicable law, you can ask for a summary of your data, correct inaccurate data, request erasure,
          withdraw consent and nominate a person to exercise your rights.
        </p>
        <p>
          Email <a href="mailto:info@byce.in?subject=Privacy%20request" className="text-[#b8ee3e] underline underline-offset-4">info@byce.in</a> with
          the subject “Privacy request”. We may verify your identity before acting. You can also complain to the Data
          Protection Board of India.
        </p>
      </LegalSection>

      <LegalSection number="09" title="CHILDREN">
        <p>
          The service is intended for adults. If you are under 18, use it only with a parent or guardian’s consent
          and under the partner gym’s age rules. If we learn that we collected a child’s data without consent, we
          will delete it.
        </p>
      </LegalSection>

      <LegalSection number="10" title="CHANGES AND CONTACT">
        <p>
          We may update this policy. The latest date is shown above. For questions or grievances, contact the
          Grievance Officer at <a href="mailto:info@byce.in?subject=Privacy%20grievance" className="text-[#b8ee3e] underline underline-offset-4">info@byce.in</a>.
        </p>
        <address className="not-italic">
          BYCE Technologies LLP
          <br />
          2/1149/I 100, Hilite Business Park
          <br />
          Olavanna, Kozhikode, Kerala, India
        </address>
      </LegalSection>
    </LegalShell>
  );
}
