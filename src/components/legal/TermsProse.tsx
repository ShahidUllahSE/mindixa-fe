import { CONTACT_EMAIL } from "@/lib/contact";

export default function TermsProse() {
  return (
    <>
      <h2>Definitions</h2>
      <p>
        <strong>Mindexa</strong> refers to a sports-focused digital platform operated by Mindexa Technologies Pvt Ltd.
      </p>
      <p>
        <strong>You</strong> refers to the users of our services.
      </p>
      <p>
        <strong>Services</strong> means live scores, commentary, schedules, series, team and player information, alerts
        and all other features of Mindexa.
      </p>

      <h2>Access to the Services</h2>
      <p>
        Users must be at least 13 years old. Users under 18 should use Mindexa with the permission of a parent or
        guardian.
      </p>
      <p>Compliance with applicable laws and ethical standards is mandatory.</p>
      <p>
        Mindexa reserves the right to suspend, terminate or restrict access without prior notice, including when these
        terms are broken.
      </p>

      <h2>Accounts and Passwords</h2>
      <p>You must register with accurate and complete information, and keep it up to date.</p>
      <p>
        You are responsible for all activities conducted through your account, and for keeping your password and OTP
        codes confidential.
      </p>
      <p>
        Report any unauthorised access or suspicious activity to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>We may suspend or delete accounts that are misused or that use false information.</p>

      <h2>Conduct</h2>
      <p>Users must comply with all applicable laws and regulations and respect others.</p>
      <p>Do not misuse, disrupt, abuse or interfere with the platform or other users.</p>
      <p>
        Do not copy or collect our data with bots, scrapers or automated tools, or try to bypass our security measures.
      </p>

      <h2>Intellectual Property Rights</h2>
      <p>Mindexa owns all trademarks, logos, branding, designs and content created by us.</p>
      <p>
        Some content, such as team names, logos and match data, belongs to its respective owners and is shown under
        licence or with permission.
      </p>
      <p>Users may not copy, reproduce, distribute or use any intellectual property without prior written permission.</p>

      <h2>Reliance on Information</h2>
      <p>
        Scores, commentary, statistics and other information are provided for general information and entertainment only.
      </p>
      <p>
        Live data may be delayed, incomplete or contain errors. Please do not rely on it as official or as the only
        basis for any decision, including betting or financial decisions.
      </p>
      <p>Mindexa is not liable for decisions made based on the content provided.</p>

      <h2>User Generated Content</h2>
      <p>Users are solely responsible for any content, information or feedback they submit through the platform.</p>
      <p>Do not submit anything unlawful, abusive, hateful, misleading or that belongs to someone else.</p>

      <h2>Privacy Statement</h2>
      <p>
        All personal information is collected, processed and stored in accordance with our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Questions and Concerns</h2>
      <p>
        For inquiries, support or feedback, please contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Additional Information</h2>
      <p>Features, content and services may change without prior notice.</p>

      <h2>Third-Party Affiliations</h2>
      <p>
        Mindexa may show information, links and services provided by third parties, such as data providers, sign-in
        providers (Google and Apple) and other partners.
      </p>
      <p>The display of such information does not constitute an endorsement or guarantee by Mindexa.</p>
      <p>
        Third-party sites and services have their own terms and privacy policies, and Mindexa is not responsible for
        them.
      </p>

      <h2>Free Service and Future Changes</h2>
      <p>Mindexa is currently free to use.</p>
      <p>
        If paid features are introduced in future, their prices and terms will be shown clearly before you buy, and may
        be updated from time to time.
      </p>

      <h2 id="refund-policy">Refund Policy</h2>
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
      <p>
        No refund is given for any other reason, including change of mind, partial use, unused periods of a
        subscription, or cancelling after a subscription has been activated.
      </p>
      <p>
        <strong>How to request a refund:</strong> Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> within 7 days of the charge, from the email
        address linked to your account, with your order or transaction reference and a short description of the issue.
        We will review your request and reply within 7 working days. Approved refunds are returned to your original
        payment method; how long they take to reach you depends on your bank or wallet provider.
      </p>
      <p>
        If money leaves your account but the payment is not confirmed, it is normally returned automatically by your
        bank or wallet provider.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these terms from time to time. Updated terms apply once posted on this page, and we encourage you
        to review them regularly.
      </p>
      <p>Continued use of Mindexa after changes means you accept them.</p>
      <p>
        By using Mindexa, you acknowledge that you have read, understood, and agree to these Terms and Conditions.
      </p>
    </>
  );
}