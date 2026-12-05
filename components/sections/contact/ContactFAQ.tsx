const faqs: Record<string, { q: string; a: string }[]> = {
  support: [
    {
      q: "How do I find out which services are available near me?",
      a: "Download the TaskLync app and enter your address. Availability depends on your location and the service you choose. TaskLync is now serving Faisalabad, but professionals are being onboarded gradually, so some services may not be available in every area yet.",
    },
    {
      q: "I joined the waitlist earlier. What happens now?",
      a: "TaskLync is now live in Faisalabad. You do not need a waitlist spot to use it: download the Customer app and sign in. If you are a professional, download the Worker app to apply.",
    },
    {
      q: "What happens if I have an issue with a booking or service?",
      a: "Use this form and choose a category, or raise a concern from the app. Our team reviews every request and will follow up by email.",
    },
  ],

  press: [
    {
      q: "Do you have official press materials available?",
      a: "Yes. Our press kit includes logos, founder information, product screenshots, company descriptions in multiple formats, and key platform facts. It is available at tasklync.pk/press.",
    },
    {
      q: "Can I interview the founders or leadership team?",
      a: "Yes. TaskLync leadership is available for media interviews. Please contact press@tasklync.pk with your publication details, deadline, and topic focus. Our media team typically responds within one business day.",
    },
    {
      q: "Do you offer exclusives or embargoed announcements?",
      a: "We occasionally coordinate embargoed updates or exclusives on a case by case basis depending on timing and publication reach. Please include your request details in your message.",
    },
  ],

  partnerships: [
    {
      q: "What types of partnerships does TaskLync support?",
      a: "We work with organisations across real estate, insurance, property management, and home services ecosystems. Any business that regularly connects customers with home-related services is a potential partner.",
    },
    {
      q: "How do referral partnerships work?",
      a: "Partners refer customers who need verified home professionals. TaskLync handles vetting, matching, scheduling, and payment flow. Partnership models may include referral fees, integration support, or co marketing depending on scale.",
    },
    {
      q: "We are a large organisation. Who should we contact?",
      a: "Enterprise partnership requests are handled directly by our partnerships team. Please submit your enquiry through this form and select Partnerships. Your message will be routed to the appropriate contact.",
    },
  ],

  professional: [
    {
      q: "How do I apply to become a TaskLync professional?",
      a: "Download the TaskLync Worker app from tasklync.pk/download and create your profile. All professionals go through a structured vetting process that includes identity verification, background screening, licence validation, and insurance checks.",
    },
    {
      q: "Is there a fee to join TaskLync?",
      a: "There is no application fee, and TaskLync is currently commission-free for professionals. If fees are introduced later, they will be announced in advance.",
    },
    {
      q: "What if my application is not approved?",
      a: "If your application is not approved, you may request a review by emailing appeals@tasklync.pk within 14 days. Include any additional documentation relevant to the stage where your application did not pass. We respond within 10 business days.",
    },
  ],
};

export default function ContactFAQ({ type }: { type: string }) {
  const items = faqs[type] ?? [];
  if (items.length === 0) return null;

  return (
    <div>
      <div
        className="text-[#0D1F1C] font-semibold text-[13px] uppercase tracking-[0.08em] mb-5"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Common questions
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.q}
            className="border border-[rgba(31,111,95,0.1)] rounded-xl p-5 bg-white"
          >
            <div
              className="text-[#0D1F1C] font-medium text-[13.5px] leading-snug mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {item.q}
            </div>
            <p
              className="text-[rgba(13,31,28,0.6)] text-[13px] leading-[1.7]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}