import type { Metadata } from "next";
import { LegalSection, LegalShell } from "../../components/legal-shell";

export const metadata: Metadata = {
  title: "Terms & Conditions — BYCE",
  description: "The terms that apply to a BYCE membership and access to partner gyms and studios across Kerala.",
};

export default function TermsPage() {
  return (
    <LegalShell
      index="LEGAL / 01"
      title={<>TERMS <span className="t-flat">&amp; CONDITIONS</span></>}
      summary="These terms apply to your BYCE membership, the app and every partner gym or studio you access with your pass."
      updated="30 November 2026"
    >
      <LegalSection number="01" title="THE SERVICE">
        <p>
          BYCE is a membership programme that gives members access to a network of independently owned partner gyms
          and studios in Kerala. Your BYCE pass is personal to you. It cannot be shared, transferred or resold.
        </p>
        <p>
          Access depends on the partner gyms in the network at the time. We may add or remove partners, and a
          particular gym may be unavailable during maintenance, peak hours or private sessions. We do not own or
          operate partner gyms.
        </p>
      </LegalSection>

      <LegalSection number="02" title="MEMBERSHIP AND PAYMENTS">
        <p>
          Your plan, term and price are shown before you pay. The membership starts when your payment is confirmed
          and your pass is activated. Payments are processed by third-party payment providers; BYCE does not store
          your full card details.
        </p>
        <p>
          Prices for future terms may change. We will show any change before it applies to you.
        </p>
      </LegalSection>

      <LegalSection number="03" title="BOOKING AND CHECK-IN">
        <p>
          Book a slot in the app before you visit. At the gym, scan the QR code at reception to check in. Carry a
          valid ID if the partner asks for one. Follow the partner’s opening hours, capacity limits, dress code and
          house rules.
        </p>
        <p>
          A booking is not a guarantee of a particular machine, class or trainer. Partner staff may refuse entry if
          you do not follow their rules or if the gym is unsafe to use.
        </p>
      </LegalSection>

      <LegalSection id="fair-use" number="04" title="FAIR USE">
        <p>
          Your pass is for one person. Do not share your login, QR code or pass with anyone else. Check-ins are
          subject to the fair-use limits shown in the app.
        </p>
        <p>
          We may pause or end a membership that is used to resell access, pass a code to another person, or abuse the
          partner network.
        </p>
      </LegalSection>

      <LegalSection number="05" title="GYM RULES AND SAFETY">
        <p>
          Training can involve risk. Exercise within your ability, warm up, use spotters where needed and follow the
          partner’s safety instructions. Consult a doctor before starting a new programme, especially if you have a
          health condition.
        </p>
        <p>
          Partner gyms are independent businesses. BYCE does not operate them and is not responsible for their
          facilities, equipment, staff or services. This does not limit any rights you have under applicable law.
        </p>
      </LegalSection>

      <LegalSection id="refunds" number="06" title="CANCELLATIONS, PAUSES AND REFUNDS">
        <p>
          To cancel, pause or ask for a refund, email info@byce.in from the address on your account. Requests are
          reviewed under the plan terms shown at purchase, any partner-specific conditions and applicable law.
        </p>
        <p>
          Approved refunds are returned to the original payment method. Check-in and service fees already used may be
          deducted where the plan allows.
        </p>
      </LegalSection>

      <LegalSection number="07" title="CHANGES TO THE NETWORK">
        <p>
          We may change the partner network, add cities or retire a gym. We aim to keep a reasonable choice of gyms
          available in each city where we operate. If a change materially affects a live membership, contact us and
          we will review the available options.
        </p>
      </LegalSection>

      <LegalSection number="08" title="SUSPENSION AND ENDING ACCESS">
        <p>
          We may suspend or end a membership for unpaid fees, misuse, fraud, abuse of gym staff or a breach of these
          terms. We may also suspend the service for maintenance or legal reasons.
        </p>
        <p>
          If we end a membership for a reason not caused by you, we will refund the unused portion where required by
          law.
        </p>
      </LegalSection>

      <LegalSection number="09" title="LIABILITY">
        <p>
          To the extent permitted by law, BYCE is not liable for indirect or consequential loss, or for loss caused
          by a partner gym’s acts or omissions. Our total liability for a claim relating to the service is limited to
          the membership fees you paid for the term in which the claim arose.
        </p>
        <p>Nothing in these terms excludes liability that cannot be excluded by law.</p>
      </LegalSection>

      <LegalSection number="10" title="GOVERNING LAW">
        <p>
          These terms are governed by the laws of India. The courts of Kozhikode, Kerala have exclusive jurisdiction,
          subject to any consumer rights you have in your place of residence.
        </p>
      </LegalSection>

      <LegalSection number="11" title="CONTACT">
        <p>
          Questions about these terms: <a href="mailto:info@byce.in" className="text-[#b8ee3e] underline underline-offset-4">info@byce.in</a>.
        </p>
        <address className="not-italic">
          BYCE Technologies LLP
          <br />
          2/1149/I 100, Hilite Business Park
          <br />
          Olavanna, Kozhikode, Kerala, India
        </address>
      </LegalSection>

      <LegalSection number="12" title="CHANGES TO THESE TERMS">
        <p>
          We may update these terms from time to time. The version in force is the one published here with the latest
          date. Material changes will be communicated by email or in the app before they take effect.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
