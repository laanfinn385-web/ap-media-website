import type { Metadata } from "next";
import { LAST_UPDATED, LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy — A&P Media",
  description: "How A&P Media collects, uses and protects your personal data.",
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      lead={`How A&P Media collects, uses and protects your personal data. Last updated: ${LAST_UPDATED}.`}
    >
      <div data-reveal>
        <h2>1. Who we are</h2>
        <p>
          A&amp;P Media (Articulate &amp; Purposeful Media) is a marketing agency for online fitness coaches, run by Finn
          Laan in the Netherlands. We are the data controller for the personal data described here.
        </p>
        <ul>
          <li>Chamber of Commerce (KvK) number: 97337781</li>
          <li>Address: Leiden, Zuid-Holland</li>
          <li>Email: laanfinn385@gmail.com</li>
        </ul>
      </div>

      <div data-reveal>
        <h2>2. What data we collect</h2>
        <ul>
          <li><strong>Contact details:</strong> your name, email address, phone or WhatsApp number and Instagram handle.</li>
          <li><strong>Business details:</strong> your niche, offer, follower count and the answers you give on calls.</li>
          <li><strong>Booking data:</strong> the times you book calls with us.</li>
          <li><strong>Payment data:</strong> billing name and payment status. Card details are handled by our payment provider, not by us.</li>
          <li><strong>Website data:</strong> basic usage data such as pages visited and device type, if analytics are on.</li>
          <li><strong>Account data:</strong> when you hire us to run your Instagram, the access you give us and the messages we send for you.</li>
        </ul>
      </div>

      <div data-reveal>
        <h2>3. Why we use it, and on what legal basis</h2>
        <ul>
          <li><strong>To deliver our services</strong> — content, DMs, booked intakes and reporting. Basis: our contract with you.</li>
          <li><strong>To answer questions and plan calls.</strong> Basis: steps you asked for before a contract.</li>
          <li><strong>To send invoices and keep records.</strong> Basis: legal obligation.</li>
          <li><strong>To improve our website and service.</strong> Basis: legitimate interest.</li>
          <li><strong>To send occasional updates or offers.</strong> Basis: your consent, which you can withdraw at any time.</li>
        </ul>
      </div>

      <div data-reveal>
        <h2>4. Your followers and leads</h2>
        <p>
          When we run DMs or content on your Instagram account, we process data of your followers and leads for you. For
          that data you are the controller and we act as your processor. We only use it to run your account, and we
          delete our copies when our work for you ends.
        </p>
      </div>

      <div data-reveal>
        <h2>5. Who we share it with</h2>
        <p>
          We never sell your data. We only share it with tools we need to run the service, such as Google Workspace,
          cal.com, WhatsApp, Meta (Instagram) and Stripe. Some of these are based outside the EU. Where that happens, we
          rely on the safeguards the GDPR allows, such as the EU Standard Contractual Clauses.
        </p>
      </div>

      <div data-reveal>
        <h2>6. How long we keep it</h2>
        <ul>
          <li>Lead and call data: up to 3 months after our last contact.</li>
          <li>Client data: for the length of our work together, plus 3 months.</li>
          <li>Invoices and payment records: 7 years, as Dutch tax law requires.</li>
        </ul>
      </div>

      <div data-reveal>
        <h2>7. Your rights</h2>
        <p>
          You can ask us to see, correct, delete or export your data. You can also object to or limit how we use it, and
          withdraw consent at any time. Email laanfinn385@gmail.com and we reply within one week.
        </p>
        <p>
          Not happy with how we handle your data? You can complain to the Dutch Data Protection Authority (Autoriteit
          Persoonsgegevens).
        </p>
      </div>

      <div data-reveal>
        <h2>8. Security</h2>
        <p>
          We keep access to your data limited and protected. Account logins you share with us are only used for the
          agreed work, and we ask you to change them when our work ends.
        </p>
      </div>

      <div data-reveal>
        <h2>9. Cookies</h2>
        <p>Our website uses only the cookies it needs to work, if you allow it.</p>
      </div>

      <div data-reveal>
        <h2>10. Changes</h2>
        <p>We may update this policy. The date at the top always shows the latest version.</p>
      </div>
    </LegalPage>
  );
}
