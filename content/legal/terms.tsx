import type { LegalSection } from "@/components/layout/LegalLayout";

/** Update these two dates on the day the Terms go live / are next revised. */
export const TERMS_EFFECTIVE_DATE = "6 December 2026";
export const TERMS_LAST_UPDATED = "6 December 2026";

/** Yellow highlight for the most important points. */
const H = ({ children }: { children: React.ReactNode }) => (
  <mark className="rounded bg-yellow-200 px-1 text-black">{children}</mark>
);

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance and Definitions",
    content: (
      <>
        <p>
          These Terms of Service ("Terms") are an agreement between you and TASKLYNC (PRIVATE)
          LIMITED, trading as TaskLync ("TaskLync", "we", "us", "our"). They apply to your use of
          tasklync.pk, our mobile applications and related services (the "Platform").{" "}
          <H>
            By creating an account, making a booking, applying as a Professional, or otherwise using
            the Platform, you accept these Terms.
          </H>{" "}
          If you do not agree, please do not use the Platform.
        </p>
        <ul>
          <li>
            <strong>"Homeowner"</strong> means a person who uses the Platform to find and book a
            Professional for services at a property.
          </li>
          <li>
            <strong>"Professional"</strong> means a service provider (an individual or a business)
            approved to offer services through the Platform.
          </li>
          <li>
            <strong>"Booking"</strong> means a service request made through the Platform that has
            been accepted by, or assigned to, a Professional and confirmed to the Homeowner.
          </li>
          <li>
            <strong>"Services"</strong> means the home services performed by a Professional, such as
            electrical, plumbing, appliance and AC repair, cleaning, moving help and general
            maintenance.
          </li>
        </ul>
        <p>
          Please also read our Privacy Policy, which explains how we handle personal information, and
          our Cancellation, Refund and Booking Policy.
        </p>
      </>
    ),
  },

  {
    id: "platform-role",
    title: "2. What TaskLync Does, and What It Does Not",
    content: (
      <>
        <p>
          TaskLync provides a technology platform that helps Homeowners discover Professionals,
          request and manage Bookings, communicate, and leave reviews.{" "}
          <H>
            The Services themselves are provided by Professionals, not by TaskLync. We do not perform
            the work.
          </H>{" "}
          We do not guarantee that a particular Professional will be available or that the work will
          meet a particular standard.
        </p>
        <p>
          Professionals are independent service providers who run their own work, choose how to carry
          out a job and are responsible for their own tools, staff and taxes. Nothing in these Terms
          makes a Professional an employee, partner or agent of TaskLync.
        </p>
        <p>
          We take reasonable steps to review Professionals (Section 7), but TaskLync is not
          responsible for the acts or omissions of Professionals or Homeowners except where the law
          makes us responsible, or where we fail to do something we have promised in these Terms.
        </p>
      </>
    ),
  },

  {
    id: "eligibility",
    title: "3. Eligibility and Your Account",
    content: (
      <>
        <p>
          You must be at least <H>18 years old</H> and legally able to enter into a contract in
          Pakistan to hold an account. You agree to give accurate, current information (including a
          phone number you control) and to keep it up to date.
        </p>
        <p>
          You are responsible for keeping your login details and one-time passcodes (OTPs) secret and
          for activity under your account. Tell us promptly at <H>legal@tasklync.pk</H> or through
          in-app support if you suspect unauthorised use.
        </p>
        <p>
          We may suspend or close an account, or limit features, if we reasonably believe you have
          broken these Terms, given false information, committed or attempted fraud, put anyone's
          safety at risk, or if we are required to by law. Where reasonable and safe, we will tell
          you why. <H>You may ask us to review a suspension by writing to legal@tasklync.pk within
          14 days</H>, and we will consider your response. You may close your account at any time,
          subject to any outstanding Bookings.
        </p>
      </>
    ),
  },

  {
    id: "homeowner-terms",
    title: "4. Homeowner Terms",
    content: (
      <>
        <p>
          <strong>4.1 Making a Booking.</strong> You submit a request describing the work, location
          and preferred time. A Booking is formed when a Professional accepts it or is assigned to it
          and we confirm this to you through the Platform, SMS or email.
        </p>
        <p>
          <strong>4.2 Your responsibilities.</strong>
        </p>
        <ul>
          <li>Describe the job accurately and give the correct address and contact details</li>
          <li>Be present, or arrange a responsible adult, and give safe access to the property</li>
          <li>Tell the Professional and us about hazards you know of at the property</li>
          <li>Treat Professionals with respect; no abuse, threats or discrimination</li>
          <li>Pay the agreed price for work completed (Section 6)</li>
        </ul>
        <p>
          <strong>4.3 Changes in scope.</strong> If the job turns out to be bigger or different than
          described, the Professional should tell you before continuing, and extra work and price
          should be agreed before it starts.
        </p>
        <p>
          <strong>4.4 Cancellation and rescheduling.</strong> You can cancel or reschedule a Booking
          through the Platform before the Professional starts work.{" "}
          <H>We currently do not charge a cancellation fee.</H> Repeated last-minute cancellations or
          no-shows by a Homeowner may lead to a warning or account limits. Full details are in our
          Cancellation, Refund and Booking Policy.
        </p>
      </>
    ),
  },

  {
    id: "professional-terms",
    title: "5. Professional Terms",
    content: (
      <>
        <p>
          Professionals also agree to a separate Professional Agreement, which applies to
          Professionals for the matters it covers if the two differ. In general, Professionals agree
          to:
        </p>
        <ul>
          <li>Give accurate profile, identity and qualification information</li>
          <li>Hold any licence, certificate or permit that the work legally requires</li>
          <li>Arrive on time or warn the Homeowner and us promptly about delays or cancellations</li>
          <li>
            Quote prices honestly and <H>not charge more than was agreed</H> without the Homeowner's
            consent
          </li>
          <li>Carry out work with reasonable skill and care and behave respectfully and safely</li>
          <li>
            <H>
              Keep Homeowners' personal information (including addresses and phone numbers)
              confidential and use it only for the Booking
            </H>
          </li>
          <li>Follow the law and applicable safety requirements</li>
        </ul>
        <p>
          <strong>Fees.</strong> TaskLync may charge Professionals a platform fee or commission on
          Bookings. The amount, and how and when it is paid, is set out in the Professional Agreement
          or shown in the Platform before the Professional accepts a Booking, and we give advance
          notice of changes.{" "}
          <H>
            Homeowners are charged no fee other than the agreed service price unless a charge is
            shown to them before they confirm.
          </H>
        </p>
        <p>
          <strong>Taxes and registrations.</strong> Professionals are responsible for their own tax
          obligations and any registrations the law requires of them.
        </p>
      </>
    ),
  },

  {
    id: "payments",
    title: "6. Pricing and Payments",
    content: (
      <>
        <p>
          <H>TaskLync currently supports Cash on Delivery only.</H> The Homeowner pays the
          Professional in cash for the work, at the price shown or agreed before work starts. We do
          not currently offer online card payments or payment gateway processing, and{" "}
          <H>TaskLync does not collect or hold customer payments for Services.</H> If we introduce
          online payments, we will update these Terms and our Privacy Policy before they go live.
        </p>
        <p>
          The price must be clear before work starts. Professionals must not demand more than the
          agreed amount without the Homeowner's agreement to a change of scope. We will not add
          undisclosed charges.
        </p>
        <p>
          Because payment is made directly to the Professional, any refund or price adjustment for
          poor or incomplete work is first a matter between the Homeowner and the Professional. If
          you cannot resolve it, report it to us under Section 13 and we may help mediate and take
          action on the Professional's account. See our Cancellation, Refund and Booking Policy.
        </p>
      </>
    ),
  },

  {
    id: "verification",
    title: "7. Verification and Trust",
    content: (
      <>
        <p>
          Professionals may be asked to submit identity documents, certificates and qualifications
          before they are approved, and we may review or re-check these from time to time.
        </p>
        <p>
          <H>
            Verification helps build trust, but it is not a guarantee. It does not mean we have
            confirmed a Professional's competence, honesty, safety or future conduct.
          </H>{" "}
          It is not a certificate or endorsement. Please use your own judgment, for example by
          checking ratings, confirming the price, and being present during the work.
        </p>
        <p>
          We may reject, suspend or remove any Professional who does not meet our standards, fails a
          check, or receives serious complaints.
        </p>
      </>
    ),
  },

  {
    id: "reviews",
    title: "8. Reviews and Ratings",
    content: (
      <>
        <p>
          Reviews should be honest and based on a real Booking. You must not post fake or paid
          reviews, review your own account, or write content that is defamatory, abusive,
          discriminatory, threatening or reveals someone's private information. We may remove or
          moderate reviews that break these rules or that we are legally required to take down.{" "}
          <H>We do not remove reviews only because they are negative.</H>
        </p>
      </>
    ),
  },

  {
    id: "prohibited",
    title: "9. Prohibited Conduct",
    content: (
      <>
        <p>You must not:</p>
        <ul>
          <li>Use the Platform for anything unlawful, or to defraud or harass anyone</li>
          <li>Create fake accounts or impersonate someone</li>
          <li>Misuse another person's address, phone number or location</li>
          <li>Access, probe or interfere with our systems or other users' accounts without authority</li>
          <li>Scrape, copy or resell Platform data</li>
          <li>Upload malicious code or send spam</li>
        </ul>
        <p>
          Unauthorised access to computer systems and electronic fraud may be offences under the
          Prevention of Electronic Crimes Act, 2016 (as amended). We may report serious misuse to the
          authorities.
        </p>
        <p>
          <strong>Avoiding platform fees.</strong> Professionals must not use the Platform to find
          Homeowners and then deliberately take that work off the Platform to avoid fees that would
          otherwise apply to Bookings that started on TaskLync. Breach may lead to a warning,
          suspension or removal.
        </p>
      </>
    ),
  },

  {
    id: "ip",
    title: "10. Intellectual Property",
    content: (
      <>
        <p>
          The Platform, its software, design, name and logo belong to TaskLync or its licensors. You
          may use the Platform only as these Terms allow. You keep ownership of content you post
          (such as photos and reviews) but give us a non-exclusive, royalty-free licence to host,
          display and use it to operate and promote the Platform.
        </p>
      </>
    ),
  },

  {
    id: "liability",
    title: "11. Responsibility and Limits of Liability",
    content: (
      <>
        <p>
          <H>
            Nothing in these Terms removes any right you have as a consumer under Pakistani law, or
            excludes liability that cannot lawfully be excluded
          </H>
          , including for fraud or for death or personal injury caused by our own negligence.
        </p>
        <p>Subject to that:</p>
        <ul>
          <li>
            Work performed by a Professional is the responsibility of that Professional. If a
            Professional damages your property, performs poor work, or behaves improperly, report it
            to us; you may also have claims directly against the Professional.
          </li>
          <li>
            We are responsible for the parts of the Platform that we operate and will take
            reasonable care in doing so. We do not promise that the Platform will always be
            available or error-free, and we are not liable for interruptions caused by events
            outside our reasonable control, such as power or internet failures, natural disasters or
            failures of third-party providers.
          </li>
          <li>
            To the extent the law allows, we are not liable for indirect or consequential losses,
            such as loss of profit or opportunity.
          </li>
        </ul>
        <p>
          <H>
            TaskLync does not currently offer insurance, a damage-protection scheme or a service
            guarantee.
          </H>
        </p>
      </>
    ),
  },

  {
    id: "indemnity",
    title: "12. Responsibility for Your Own Actions",
    content: (
      <>
        <p>
          If a Professional's breach of these Terms or unlawful conduct causes TaskLync loss or a
          third-party claim, the Professional agrees to compensate TaskLync for that loss to the
          extent the law allows. A Homeowner has the same responsibility only for fraud or unlawful
          conduct.
        </p>
      </>
    ),
  },

  {
    id: "complaints-and-disputes",
    title: "13. Complaints and Disputes About a Booking",
    content: (
      <>
        <p>
          If you have a problem with a Booking, first try to resolve it with the other person. If
          that does not work, <H>report it to us within 7 days of the service date</H> through in-app
          support or at <H>legal@tasklync.pk</H>, and include photos, messages or other evidence.
        </p>
        <p>
          <H>
            We aim to acknowledge complaints within 5 business days and give a substantive response
            within 30 calendar days.
          </H>{" "}
          These are our own service targets, not legal deadlines. We will consider information from
          both sides and may help reach a fair outcome, such as a re-visit, an agreed price
          adjustment, a warning or action on an account.
        </p>
        <p>
          Our help does not limit anyone's right to bring a claim against the other party through the
          courts.
        </p>
      </>
    ),
  },

  {
    id: "law-and-courts",
    title: "14. Consumer Rights, Governing Law and Courts",
    content: (
      <>
        <p>
          <strong>Consumer rights.</strong> If you are a consumer in the Punjab, you may have rights
          under the{" "}
          <a href="http://punjablaws.gov.pk/laws/477.html" target="_blank" rel="noopener noreferrer">
            Punjab Consumer Protection Act, 2005
          </a>
          , including in relation to faulty services and false or misleading representations.{" "}
          <H>
            Nothing in these Terms limits those rights or your right to complain to the competent
            authority or court.
          </H>
        </p>
        <p>
          <strong>Governing law.</strong> These Terms are governed by the laws of Pakistan. Subject
          to any mandatory consumer rights, <H>the courts of Faisalabad, Punjab, Pakistan</H> have
          jurisdiction.
        </p>
        <p>
          Before starting formal legal proceedings, we ask that you first contact{" "}
          <strong>legal@tasklync.pk</strong> so we can try to resolve the matter informally.
        </p>
      </>
    ),
  },

  {
    id: "general",
    title: "15. General Provisions",
    content: (
      <>
        <ul>
          <li>
            <strong>Electronic agreement.</strong> Clicking to accept, or using the Platform, forms a
            valid electronic agreement, and we may give notices by email, SMS, in-app message or by
            posting on the Platform.
          </li>
          <li>
            <strong>Severability.</strong> If part of these Terms is unenforceable, the rest stays in
            force.
          </li>
          <li>
            <strong>No waiver.</strong> If we do not enforce a right immediately, we do not give it
            up.
          </li>
          <li>
            <strong>Assignment.</strong> We may transfer our rights under these Terms in connection
            with a business transfer. You may not transfer yours without our consent.
          </li>
          <li>
            <strong>Entire agreement.</strong> These Terms and the policies they refer to are the
            whole agreement between you and TaskLync about the Platform.
          </li>
        </ul>
      </>
    ),
  },

  {
    id: "changes",
    title: "16. Changes to These Terms",
    content: (
      <>
        <p>
          We may update these Terms. We will post the new version with a new date and, for material
          changes, give notice through the Platform, email or SMS before they apply. If you keep
          using the Platform after the changes take effect, you accept them; if you do not agree, you
          may close your account. Changes do not affect confirmed Bookings unless the law requires
          it.
        </p>
        <p>
          <strong>Effective date:</strong> {TERMS_EFFECTIVE_DATE}
          <br />
          <strong>Last updated:</strong> {TERMS_LAST_UPDATED}
        </p>
      </>
    ),
  },

  {
    id: "contact",
    title: "17. Contact",
    content: (
      <>
        <p>
          <strong>TASKLYNC (PRIVATE) LIMITED (TaskLync)</strong>
          <br />
          <H>legal@tasklync.pk</H>
          <br />
          Pakistan
        </p>
      </>
    ),
  },
];