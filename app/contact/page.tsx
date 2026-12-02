import type { Metadata } from "next";
import { LegalSection, LegalShell } from "../../components/legal-shell";

export const metadata: Metadata = {
  title: "Contact — BYCE",
  description: "Contact BYCE about a pass, a booking, a refund or listing your gym on the network.",
};

export default function ContactPage() {
  return (
    <LegalShell
      index="SUPPORT / 01"
      title="CONTACT"
      summary="Questions about the pass, a booking or listing your gym? One inbox reaches the team."
    >
      <a
        href="mailto:info@byce.in"
        className="t-display inline-block text-[8.5vw] text-[#b8ee3e] transition-opacity hover:opacity-70 md:text-[3.6vw]"
      >
        INFO@BYCE.IN
      </a>

      <div className="mt-10 grid gap-px bg-white/15 md:grid-cols-2">
        <div className="bg-[#101112] p-6">
          <p className="t-caps tracking-[.16em] text-[#b8ee3e]">MEMBERS</p>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65">
            Pass, booking, check-in or refund. Tell us the email on your account and the gym or date involved.
          </p>
          <a
            href="mailto:info@byce.in?subject=BYCE%20member%20support"
            className="t-caps mt-8 inline-flex items-center gap-2 border-b border-[#b8ee3e] pb-1 text-[#b8ee3e]"
          >
            EMAIL SUPPORT ↗
          </a>
        </div>
        <div className="bg-[#101112] p-6">
          <p className="t-caps tracking-[.16em] text-[#b8ee3e]">GYM PARTNERS</p>
          <p className="mt-4 text-[15px] leading-relaxed text-white/65">
            List your gym or studio on BYCE. Send the location, equipment and the best time to visit.
          </p>
          <a
            href="mailto:info@byce.in?subject=List%20your%20gym%20on%20BYCE"
            className="t-caps mt-8 inline-flex items-center gap-2 border-b border-[#b8ee3e] pb-1 text-[#b8ee3e]"
          >
            PARTNER WITH US ↗
          </a>
        </div>
      </div>

      <LegalSection number="01" title="REGISTERED OFFICE">
        <address className="not-italic">
          BYCE Technologies LLP
          <br />
          2/1149/I 100, Hilite Business Park
          <br />
          Olavanna, Kozhikode, Kerala, India
        </address>
      </LegalSection>

      <LegalSection number="02" title="PRIVACY REQUESTS">
        <p>
          To access, correct or delete your data, email{" "}
          <a
            href="mailto:info@byce.in?subject=Privacy%20request"
            className="text-[#b8ee3e] underline underline-offset-4"
          >
            info@byce.in
          </a>{" "}
          with the subject “Privacy request”. See the{" "}
          <a href="/privacy" className="text-[#b8ee3e] underline underline-offset-4">
            Privacy Policy
          </a>{" "}
          for details.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
