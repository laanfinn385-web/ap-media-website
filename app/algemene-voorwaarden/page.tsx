import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, LegalPage } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms & conditions — A&P Media",
  description: "The rules for working with A&P Media, in plain words.",
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms & conditions"
      lead={`The rules for working with A&P Media, in plain words. Last updated: ${LAST_UPDATED}.`}
    >
      <div data-reveal>
        <h2>1. Who we are</h2>
        <p>
          These terms apply to all services from A&amp;P Media (Articulate &amp; Purposeful Media), run by Finn Laan in
          the Netherlands. KvK number: 97337781. Address: Leiden, Zuid-Holland. Email: laanfinn385@gmail.com.
        </p>
        <p>Our services are for businesses. By booking or paying, you confirm you act as a business, not as a consumer.</p>
      </div>

      <div data-reveal>
        <h2>2. Our services</h2>
        <ul>
          <li>
            <strong>Free 7-day intake sprint:</strong>{" "}we message your existing followers to book intake calls, followed
            by a review call on day 7.
          </li>
          <li>
            <strong>The full schedule method (8 weeks):</strong>{" "}the Intake Engine, content planning, scripting, editing
            and posting 5 days a week, a new landing page, your dashboard in the A&amp;P Studio, and WhatsApp access to
            Finn.
          </li>
        </ul>
        <p>Price and payment terms are set out in your written agreement or invoice.</p>
      </div>

      <div data-reveal>
        <h2>3. Sprint deposit</h2>
        <p>
          To start the free sprint, we ask a refundable deposit of $200. You get it back after you attend the day-7
          review call. If you join the full schedule method, you can choose to credit it to your payments instead. If you
          miss the review call without notice, the deposit is not refunded.
        </p>
      </div>

      <div data-reveal>
        <h2>4. Our guarantee</h2>
        <p>
          We guarantee 8 booked intake calls within 8 weeks. If we miss that, we keep working for free until you reach 8.
          The guarantee is extra work, not a refund.
        </p>
        <p>The guarantee only applies if you keep your side of the deal (section 5).</p>
      </div>

      <div data-reveal>
        <h2>5. What we need from you</h2>
        <ul>
          <li>Film at least 5 videos a week.</li>
          <li>Brain-dump your knowledge for each topic in the A&amp;P Studio on time.</li>
          <li>Reply to our questions within 2 working days.</li>
          <li>Keep your Instagram account active and give us the access we need.</li>
          <li>Show up to the intake calls we book for you.</li>
        </ul>
      </div>

      <div data-reveal>
        <h2>6. Access to your Instagram account</h2>
        <p>
          To run DMs, we log into your account with your permission. We only use that access for the agreed work. We
          never buy followers or fake testimonials, and never do anything that knowingly risks a block. Instagram sets its
          own rules, so we can&apos;t be held liable for actions Meta takes on your account.
        </p>
      </div>

      <div data-reveal>
        <h2>7. Content and ownership</h2>
        <p>
          Once paid, you own the content we make for you. We may show the work in our portfolio, unless you tell us not
          to.
        </p>
      </div>

      <div data-reveal>
        <h2>8. Ending our work</h2>
        <p>
          The 8-week program runs for 8 weeks. You can stop the weekly plan with 4 days’ written notice, but weeks already
          started are not refunded. We can end the work if you break these terms, for example by not paying or not
          filming. In that case the guarantee no longer applies.
        </p>
      </div>

      <div data-reveal>
        <h2>9. Liability</h2>
        <p>
          We do our best, but results also depend on you and your market. Our total liability is limited to the amount you
          paid us in the last 3 months. We are not liable for indirect loss, such as lost profit.
        </p>
      </div>

      <div data-reveal>
        <h2>10. Privacy</h2>
        <p>
          How we handle personal data is explained in our <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>

      <div data-reveal>
        <h2>11. Changes and law</h2>
        <p>
          We may update these terms. The version on our website applies from the date shown at the top. Dutch law
          applies, and any dispute goes to the court of Den Haag.
        </p>
      </div>
    </LegalPage>
  );
}
