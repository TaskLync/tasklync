import type { LegalSection } from "@/components/layout/LegalLayout";

/** Update these two dates on the day the policy goes live / is next revised. */
export const PRIVACY_EFFECTIVE_DATE = "6 December 2026";
export const PRIVACY_LAST_UPDATED = "6 December 2026";

/** Yellow highlight for the most important points. */
const H = ({ children }: { children: React.ReactNode }) => (
  <mark className="rounded bg-yellow-200 px-1 text-black">{children}</mark>
);

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction and Who We Are",
    content: (
      <>
        <p>
          This Privacy Policy explains how TASKLYNC (PRIVATE) LIMITED, trading as TaskLync
          ("TaskLync", "we", "us", "our"), collects, uses, shares, stores and protects personal
          information when you use our website at tasklync.pk, our mobile applications and related
          services (together, the "Platform").
        </p>
        <p>
          TaskLync is a technology marketplace that connects customers ("Homeowners") with
          independent service professionals ("Professionals") for home services in Pakistan. We
          decide why and how most personal information on the Platform is processed, so we are the
          party responsible for it.
        </p>
        <p>
          Privacy contact: <H>privacy@tasklync.pk</H>
        </p>
      </>
    ),
  },

  {
    id: "scope",
    title: "2. Who This Policy Applies To",
    content: (
      <>
        <p>This policy applies to:</p>
        <ul>
          <li>Visitors to our website, including people who join our waitlist or contact us</li>
          <li>Homeowners who create an account or request a booking</li>
          <li>Professionals who apply to join, or are approved on, the Platform</li>
          <li>Anyone who contacts our support team</li>
        </ul>
        <p>
          It does not apply to third-party websites or services that the Platform may link to (see
          Section 17).
        </p>
      </>
    ),
  },

  {
    id: "legal-framework",
    title: "3. The Legal Framework We Operate Under",
    content: (
      <>
        <p>
          <H>
            Pakistan does not currently have a comprehensive, enacted personal data protection law.
          </H>{" "}
          A Personal Data Protection Bill has been drafted by the Ministry of Information Technology
          and Telecommunication, but it has not been passed into law, and we do not treat it as
          binding.
        </p>
        <p>We handle personal information responsibly. Our practices are guided by:</p>
        <ul>
          <li>
            The right to dignity and privacy of the home under Article 14 of the{" "}
            <a href="https://pakistancode.gov.pk/" target="_blank" rel="noopener noreferrer">
              Constitution of Pakistan
            </a>
          </li>
          <li>
            The{" "}
            <a
              href="https://na.gov.pk/uploads/documents/679b243193585_457.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Prevention of Electronic Crimes (Amendment) Act, 2025
            </a>{" "}
            and the Prevention of Electronic Crimes Act, 2016, which address unauthorised access to
            information systems and related offences
          </li>
          <li>The Electronic Transactions Ordinance, 2002, on electronic records and communications</li>
          <li>
            The{" "}
            <a href="http://punjablaws.gov.pk/laws/477.html" target="_blank" rel="noopener noreferrer">
              Punjab Consumer Protection Act, 2005
            </a>
            , in relation to accurate representations we make to consumers
          </li>
          <li>
            Widely recognised privacy principles such as purpose limitation, data minimisation,
            transparency and security, which we follow as good practice
          </li>
        </ul>
        <p>
          If a data protection law is enacted in Pakistan, we will update this policy.
        </p>
      </>
    ),
  },

  {
    id: "what-we-collect",
    title: "4. Information We Collect",
    content: (
      <>
        <p>
          <strong>4.1 Information you give us (all users)</strong>
        </p>
        <ul>
          <li>Name, phone number and email address</li>
          <li>Account credentials and one-time passcodes (OTP) used to verify your phone or email</li>
          <li>Profile information, including any photo you choose to upload</li>
          <li>Messages you send through the Platform and your communications with our support team</li>
          <li>Ratings and reviews you submit</li>
        </ul>

        <p>
          <strong>4.2 Homeowners</strong>
        </p>
        <ul>
          <li>
            <H>Service addresses and location coordinates</H> for the property where work is needed
          </li>
          <li>Booking details: service type, description, photos you attach, preferred time, status and history</li>
          <li>Booking and payment status records, such as the agreed amount and whether it was paid in cash</li>
        </ul>

        <p>
          <strong>4.3 Professionals</strong>
        </p>
        <ul>
          <li>Profile details, skills, service categories, experience and service areas</li>
          <li>Availability and location information, as described in Section 10</li>
          <li>Booking history, ratings, and earnings or transaction records</li>
        </ul>

        <p>
          <strong>4.4 Verification information (Professionals)</strong>
        </p>
        <ul>
          <li>
            <H>Copies of identity documents</H> and the information on them
          </li>
          <li>Certificates and qualifications you choose to submit</li>
        </ul>

        <p>
          <strong>4.5 Information collected automatically</strong>
        </p>
        <ul>
          <li>IP address, device type, operating system, browser and app version</li>
          <li>Session identifiers and authentication tokens</li>
          <li>Push notification tokens, if you allow notifications</li>
          <li>Security, error and audit logs</li>
          <li>Pages visited and interactions with the Platform</li>
        </ul>

        <p>
          <strong>4.6 Website visitors</strong>
        </p>
        <ul>
          <li>Email address and any details you submit when joining the waitlist</li>
          <li>Details you submit through contact forms</li>
        </ul>
      </>
    ),
  },

  {
    id: "payments",
    title: "5. Payment Information",
    content: (
      <>
        <p>
          <H>TaskLync currently supports Cash on Delivery only.</H> The Homeowner pays the
          Professional in cash for the Booking, at the agreed price. We do not currently offer online
          card payments or payment gateway processing, and we do not collect card details.
        </p>
        <p>
          We keep records of Bookings and their payment status. If we introduce online payments in
          the future, we will update this policy before they go live.
        </p>
      </>
    ),
  },

  {
    id: "how-we-use",
    title: "6. Why We Use Your Information",
    content: (
      <>
        <ul>
          <li>
            <strong>Provide the service:</strong> create accounts, match Homeowners with
            Professionals, manage Bookings and enable messaging between the two
          </li>
          <li>
            <strong>Verify and keep the Platform safe:</strong> review Professional applications,
            detect fraud and misuse, enforce our Terms of Service
          </li>
          <li>
            <strong>Service communications:</strong> OTP codes, booking updates, security alerts and
            support replies
          </li>
          <li>
            <strong>Records:</strong> record Bookings and payment status, resolve disputes and keep
            accounting records
          </li>
          <li>
            <strong>Improve the Platform:</strong> fix errors and improve performance
          </li>
          <li>
            <strong>Legal compliance:</strong> meet obligations under Pakistani law and respond to
            lawful requests
          </li>
          <li>
            <strong>Marketing:</strong> optional promotional messages, with applicable consent (see
            Section 9)
          </li>
        </ul>
        <p>
          <H>
            We do not sell your personal information, and we do not give it to advertisers or data
            brokers.
          </H>
        </p>
      </>
    ),
  },

  {
    id: "sharing",
    title: "7. How Information Is Shared",
    content: (
      <>
        <p>
          <strong>7.1 Between Homeowners and Professionals</strong>
        </p>
        <p>
          <H>
            When a Booking is assigned to a Professional, we share only what is needed to carry it
            out: your name, the service address, the job details and your contact information.
          </H>{" "}
          Homeowners can see a Professional's name, profile, ratings and relevant service details. We
          do not show Professionals' identity documents to Homeowners.
        </p>
        <p>
          Professionals must keep Homeowner information confidential and use it only for the
          Booking. After a Booking is completed or cancelled, Professionals must not use that
          information for any other purpose.
        </p>

        <p>
          <strong>7.2 Internal access by TaskLync staff</strong>
        </p>
        <p>
          A limited number of authorised team members can access information through our
          administrative systems. Access is role-based (for example operations, finance, support and
          a senior administrator role), and administrator accounts are protected with
          authenticator-app multi-factor authentication.
        </p>

        <p>
          <strong>7.3 Service providers</strong>
        </p>
        <p>
          We use third-party providers to run the Platform, and they process information only to
          provide their service to us. They include Supabase (database), Upstash (caching) and
          Vercel (application hosting), together with providers for content delivery and security,
          image and document storage, and SMS, email and push notifications.
        </p>

        <p>
          <strong>7.4 Legal and safety reasons</strong>
        </p>
        <p>
          <H>
            We disclose information only where required by applicable law, a valid court order or a
            lawful request from a competent authority, and only to the extent necessary.
          </H>{" "}
          We may also share it where needed to protect people from harm or to establish or defend
          legal claims.
        </p>

        <p>
          <strong>7.5 Business changes</strong>
        </p>
        <p>
          If TaskLync is involved in a merger, investment or sale of assets, information may be
          transferred as part of that transaction, and the receiving party will be expected to honour
          this policy.
        </p>
      </>
    ),
  },

  {
    id: "international",
    title: "8. Where Your Information Is Stored",
    content: (
      <>
        <p>
          Some of our providers store or process information outside Pakistan. The infrastructure
          locations we currently use include:
        </p>
        <ul>
          <li>
            <H>Database (Supabase):</H> Amazon Web Services region ap-south-1 (India)
          </li>
          <li>
            <H>Cache (Upstash):</H> Amazon Web Services region ap-south (India)
          </li>
          <li>
            <H>Application hosting (Vercel):</H> deployed in the iad1 region (United States, east
            coast). This is where the application runs and is not necessarily where all data is
            stored.
          </li>
          <li>Other providers may process information in other countries.</li>
        </ul>
        <p>
          We choose providers that offer security and confidentiality commitments, and we limit the
          information we send them to what they need to provide their service.
        </p>
      </>
    ),
  },

  {
    id: "communications",
    title: "9. SMS, Email and Push Notifications",
    content: (
      <>
        <p>
          <H>Service messages</H> are needed to use the Platform: OTP codes, booking updates and
          security alerts. You cannot opt out of these while you have an active account, though you
          can control push notifications in your device settings.
        </p>
        <p>
          <H>Promotional messages</H> (offers, news, surveys) are optional. We send them only with the
          consent that applicable rules require, and each promotional email or SMS includes a way to
          opt out.
        </p>
      </>
    ),
  },

  {
    id: "location",
    title: "10. Location Information",
    content: (
      <>
        <p>
          Homeowners provide service addresses and may allow location access to pin a job site.
          Location information may also be used, depending on the permissions you grant in the app
          and the features that are enabled, to match and coordinate Bookings.{" "}
          <H>
            You can turn off location permission in your device settings at any time, although some
            features may then not work.
          </H>
        </p>
      </>
    ),
  },

  {
    id: "cookies",
    title: "11. Cookies and Similar Technologies",
    content: (
      <>
        <p>
          We use essential cookies and similar technologies needed to keep you signed in, protect the
          Platform and make it work. You can block or delete cookies in your browser settings, but
          parts of the Platform may stop working.
        </p>
      </>
    ),
  },

  {
    id: "retention",
    title: "12. How Long We Keep Information and Deletion",
    content: (
      <>
        <p>
          We keep personal information only as long as needed for the purposes in this policy and for
          legal, accounting, security and dispute-resolution reasons. When it is no longer needed, we
          delete or anonymise it.
        </p>
        <ul>
          <li>Waitlist and contact submissions are kept only while they are needed for that purpose.</li>
          <li>Account data is kept while your account is active and for a reasonable period afterwards.</li>
          <li>
            Booking and payment status records may be kept after a Booking is completed or cancelled
            for accounting, legal and safety reasons.
          </li>
          <li>Professional verification records are kept while needed to confirm and maintain approval.</li>
          <li>Chat messages and system or security logs are kept only as long as needed for support, safety and security.</li>
        </ul>
        <p>
          <strong>Account deletion.</strong>{" "}
          <H>
            You can delete your account online at{" "}
            <a href="/delete-account">tasklync.pk/delete-account</a> or email privacy@tasklync.pk.
          </H>{" "}
          We will delete or anonymise your data, except records we are required or entitled to keep
          (such as booking records, records needed for a dispute or investigation, and security
          logs). Copies in backups are removed as backups are replaced in the ordinary cycle, so
          deletion may not be instant or complete.
        </p>
      </>
    ),
  },

  {
    id: "security",
    title: "13. Security and Data Breaches",
    content: (
      <>
        <p>
          We use technical and organisational measures intended to protect personal information,
          including access controls, encrypted connections and multi-factor authentication for
          administrators. <H>No online system is completely secure, and we cannot guarantee absolute
          security.</H> Please keep your login details and OTP codes private and tell us immediately
          if you suspect unauthorised access to your account.
        </p>
        <p>
          If a security incident affects personal information, we will investigate it, take steps to
          contain and reduce its impact, and notify affected users and relevant authorities in line
          with applicable law.
        </p>
      </>
    ),
  },

  {
    id: "your-rights",
    title: "14. Your Choices and Requests",
    content: (
      <>
        <p>
          Email <H>privacy@tasklync.pk</H> to:
        </p>
        <ul>
          <li>Ask what personal information we hold about you and get a copy</li>
          <li>Correct information that is wrong or out of date</li>
          <li>Ask us to delete your account and associated data (subject to Section 12)</li>
          <li>Withdraw consent to optional processing, such as promotional messages</li>
          <li>Object to a particular use of your information</li>
        </ul>
        <p>
          We may need to confirm your identity first. <H>We aim to acknowledge requests within 5
          business days and give a substantive response within 30 calendar days.</H> These are our own
          service targets, not legal deadlines. We may decline a request where we have a legal
          obligation or legitimate need to keep the information, and we will explain why.
        </p>
      </>
    ),
  },

  {
    id: "children",
    title: "15. Children",
    content: (
      <>
        <p>
          The Platform is intended for people aged 18 and over. We do not knowingly collect personal
          information from anyone under 18. If you believe a child has given us information, contact
          privacy@tasklync.pk and we will take appropriate steps.
        </p>
      </>
    ),
  },

  {
    id: "users-outside-pakistan",
    title: "16. Users Outside Pakistan",
    content: (
      <>
        <p>
          TaskLync currently provides services in Pakistan, with Faisalabad as our initial market. We
          do not target people in other countries. If you are outside Pakistan and believe a foreign
          law gives you rights over your information, contact us and we will consider your request.
        </p>
      </>
    ),
  },

  {
    id: "third-party-sites",
    title: "17. Third-Party Links",
    content: (
      <>
        <p>
          The Platform may link to external websites, including official government sources. We are
          not responsible for their content or privacy practices.
        </p>
      </>
    ),
  },

  {
    id: "complaints",
    title: "18. Privacy Complaints",
    content: (
      <>
        <p>
          If you are unhappy with how we have handled your information, write to{" "}
          <H>privacy@tasklync.pk</H> with the details and we will review it and reply. Pakistan does
          not currently have a dedicated data protection authority. If our response does not resolve
          the issue, you may pursue other remedies available under Pakistani law.
        </p>
      </>
    ),
  },

  {
    id: "changes",
    title: "19. Changes to This Policy",
    content: (
      <>
        <p>
          We may update this policy as our Platform or the law changes. We will post the new version
          with an updated date and, for material changes, notify you through the Platform, email or
          SMS.
        </p>
        <p>
          <strong>Effective date:</strong> {PRIVACY_EFFECTIVE_DATE}
          <br />
          <strong>Last updated:</strong> {PRIVACY_LAST_UPDATED}
        </p>
      </>
    ),
  },

  {
    id: "contact",
    title: "20. Contact",
    content: (
      <>
        <p>
          <strong>TASKLYNC (PRIVATE) LIMITED (TaskLync)</strong>
          <br />
          Privacy Team
          <br />
          <H>privacy@tasklync.pk</H>
          <br />
          Pakistan
        </p>
      </>
    ),
  },
];