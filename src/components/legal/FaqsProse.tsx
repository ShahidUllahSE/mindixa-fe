import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export default function FaqsProse() {
  return (
    <>
      <h2>About Mindexa</h2>
      <h3>What is Mindexa?</h3>
      <p>
        Mindexa is our cricket platform. It gives you live scores, ball-by-ball commentary, series details, upcoming
        fixtures and recent results, all in one clean place, so you can follow the game without any distractions.
      </p>
      <h3>What makes Mindexa different?</h3>
      <p>
        Mindexa is built for cricket fans, not for betting. We provide scores, commentary and match information without
        any betting noise: no odds, no betting tips, no gambling ads and no promotions for betting sites.
      </p>

      <h2>Using Mindexa</h2>
      <h3>What can I follow on Mindexa?</h3>
      <ul>
        <li>
          <strong>Live scores:</strong> the current score, overs, wickets, run rate and key match stats for ongoing
          matches.
        </li>
        <li>
          <strong>Ball-by-ball commentary:</strong> every delivery described as it happens.
        </li>
        <li>
          <strong>Series details:</strong> schedules, teams and standings for each series.
        </li>
        <li>
          <strong>Upcoming matches:</strong> fixtures with dates and times.
        </li>
        <li>
          <strong>Recent results:</strong> scorecards and outcomes of completed matches.
        </li>
      </ul>
      <h3>Which matches and tournaments are covered?</h3>
      <p>
        Mindexa covers international matches, domestic leagues, T20 leagues, women&apos;s cricket, and more. Coverage for
        a particular series may vary. If a match you follow is missing, let us know and we will look into adding it.
      </p>
      <h3>How fast are the scores and commentary updated?</h3>
      <p>
        Scores and commentary are updated in near real time. A short delay of a few seconds is normal, and it can vary
        with your internet connection and our data sources. If your connection is slow, pull down to refresh.
      </p>
      <h3>The score or commentary looks wrong. What should I do?</h3>
      <p>
        Live data can occasionally lag or be corrected by the official scorers. Please refresh first. If it still looks
        wrong, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the match name, what you saw and a screenshot if
        possible, and we will check it.
      </p>
      <h3>Can I get notifications for my favourite teams or matches?</h3>
      <p>
        Yes. You can turn on alerts for match start, wickets and results from the app&apos;s notification settings.
        Notifications only cover cricket updates. We do not send betting or gambling messages.
      </p>
      <h3>Does Mindexa offer betting, odds or predictions for gambling?</h3>
      <p>No. Mindexa does not offer betting, odds or gambling features, and we do not link to betting sites.</p>
      <h3>Which devices can I use Mindexa on?</h3>
      <p>
        Mindexa is available on Android, iOS and web. Visit our <Link href="/">website</Link> to get started.
      </p>

      <h2>Payments</h2>
      <h3>Is Mindexa free?</h3>
      <p>Mindexa is free to use. A paid plan, if offered, removes ads and unlocks extra features.</p>
      <h3>Which payment methods do you accept?</h3>
      <p>
        Payments are handled by our licensed partners. You enter your card or wallet details on our payment partner&apos;s
        secure page.
      </p>
      <h3>Is my payment information safe?</h3>
      <p>Yes. We never see or store your full card number, CVV or wallet PIN.</p>
      <h3>What currency are prices in?</h3>
      <p>All prices are in PKR and include applicable taxes. The total is always shown before you pay.</p>
      <h3>My payment is pending. Should I pay again?</h3>
      <p>
        No. Please wait; we will confirm by email once our payment partner confirms the payment. If money left your
        account but the payment was not confirmed, it is normally returned automatically by your bank or wallet
        provider.
      </p>

      <h2>Refunds and Cancellations</h2>
      <h3>Can I get a refund?</h3>
      <p>
        Once a subscription has been activated, it cannot be returned or cancelled for a refund. Refunds are given only
        in the following cases:
      </p>
      <ul>
        <li>If you are charged multiple times within one month, the extra deductions are eligible for a refund.</li>
        <li>
          If a technical issue causes an incorrect charge, for example payment is deducted but the subscription is not
          activated, or the wrong amount is charged.
        </li>
      </ul>
      <h3>I changed my mind after buying. Can I cancel for a refund?</h3>
      <p>
        No. Refunds are not given for change of mind, partial use or unused time once a subscription has been activated.
      </p>
      <h3>How do I request a refund?</h3>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> within 7 days of the charge, with your order or
        transaction reference and a short description of the issue. We reply within 7 working days, and approved refunds
        go back to your original payment method.
      </p>
      <h3>How do I cancel a subscription?</h3>
      <p>
        You can cancel at any time from your account settings. Your plan will not renew, and you keep access until the
        end of the period you have already paid for. Cancelling does not give a refund for the current period.
      </p>

      <h2>Privacy and Account</h2>
      <h3>What information do you collect?</h3>
      <p>
        Only what we need: details you share through our contact form or account sign-up, purchase records, and basic
        device and log data. See our <Link href="/privacy">Privacy Policy</Link> for full details.
      </p>
      <h3>Do you sell my data?</h3>
      <p>
        No. We never sell your personal information. We share it only with partners who help us run our services, such
        as hosting, analytics and payment providers, or when required by law.
      </p>
      <h3>How do I delete my data or account?</h3>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address linked to your account, or use
        the delete option in your account settings where available. We delete your data within 30 days, except records
        we must keep by law.
      </p>
      <h3>Will you ever ask for my OTP or password?</h3>
      <p>Never. Do not share your one-time code or password with anyone, even if they say they are from Mindexa.</p>

      <h2>Contact</h2>
      <h3>How can I contact Mindexa?</h3>
      <p>
        Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or use the{" "}
        <Link href="/#contact">contact form</Link> on our website. Our office is at Plot 250, Street 6, Sector I-9/2,
        Industrial Estate, Islamabad, Pakistan.
      </p>
    </>
  );
}