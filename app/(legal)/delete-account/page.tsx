import Link from "next/link";
import LegalLayout, { type LegalSection } from "@/components/layout/LegalLayout";
import DeleteAccountForm from "@/components/forms/DeleteAccountForm";
import { generateMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from "@/lib/seo/schemas";

export const metadata = generateMetadata({
  title: "Delete Account & Data",
  description:
    "Request deletion of your TaskLync Customer or TaskLync Worker account and personal data without installing the app.",
  path: "/delete-account",
});

const LAST_UPDATED = "25 Dec 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "request-form",
    title: "1. Request Account Deletion Online",
    content: (
      <>
        <p>
          You can delete your <strong>TaskLync Customer</strong> (<code>com.tasklync.user</code>) or{" "}
          <strong>TaskLync Worker</strong> (<code>com.tasklync.worker</code>) account directly from
          this page without reinstalling the app. To protect your account from unauthorized deletion,
          we verify ownership of your registered phone number with a 6-digit SMS code (OTP).
        </p>
        <div className="not-prose mt-6">
          <DeleteAccountForm />
        </div>
      </>
    ),
  },
  {
    id: "steps",
    title: "2. Steps to Delete Your TaskLync Account",
    content: (
      <>
        <p>
          <strong>Option A — On this website (no app required)</strong>
        </p>
        <ol>
          <li>Choose whether you want to delete your <strong>TaskLync Customer</strong> or <strong>TaskLync Worker</strong> account.</li>
          <li>Enter your registered Pakistani mobile number and select <strong>Send verification code</strong>.</li>
          <li>Enter the 6-digit OTP sent to your phone, check the acknowledgement box, type <strong>DELETE</strong>, and submit.</li>
          <li>Your account is immediately deactivated and signed out of all active sessions.</li>
        </ol>

        <p>
          <strong>Option B — Inside the TaskLync mobile apps</strong>
        </p>
        <ul>
          <li>
            <strong>TaskLync Customer App:</strong> Open the app → <strong>Profile</strong> →{" "}
            <strong>Delete Account</strong> → confirm deletion.
          </li>
          <li>
            <strong>TaskLync Worker App:</strong> Open the app → <strong>Profile</strong> →{" "}
            <strong>Settings</strong> → <strong>Delete Account</strong> → confirm deletion.
          </li>
        </ul>

        <p>
          <strong>Active bookings:</strong> If you have any active or in-progress bookings, you must
          complete or cancel them before your account can be deleted.
        </p>
      </>
    ),
  },
  {
    id: "data-deleted-retained",
    title: "3. Data Deleted vs. Data Retained",
    content: (
      <>
        <p>
          When TASKLYNC (PRIVATE) LIMITED (“TaskLync”) deletes your account, we handle your data as
          summarized below (consistent with Section 12 of our{" "}
          <Link href="/privacy" className="text-[#1F6F5F] underline underline-offset-2">
            Privacy Policy
          </Link>
          ):
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[540px] text-left text-[13.5px] leading-[1.6]">
            <thead className="bg-[#F7F7F5] text-[#0D1F1C]">
              <tr>
                <th className="px-4 py-3 font-semibold border-b border-gray-200">Data Category</th>
                <th className="px-4 py-3 font-semibold border-b border-gray-200">What Happens</th>
                <th className="px-4 py-3 font-semibold border-b border-gray-200">Retention Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-[#0D1F1C]/80">
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Profile details (name, avatar, email, preferences)
                </td>
                <td className="px-4 py-3">
                  Deactivated immediately; avatar file removed from storage; profile hidden from the
                  app and search results.
                </td>
                <td className="px-4 py-3">Removed immediately upon deletion.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Active login sessions & push tokens (FCM)
                </td>
                <td className="px-4 py-3">
                  Revoked and unregistered so your devices stop receiving account notifications.
                </td>
                <td className="px-4 py-3">
                  Revoked immediately (short-lived access tokens expire within 15 minutes).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Registered phone number
                </td>
                <td className="px-4 py-3">
                  Held on the soft-deleted record to prevent duplicate abuse or ban evasion, then
                  replaced with an anonymized placeholder.
                </td>
                <td className="px-4 py-3">30 days, then anonymized.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Booking, payment, and payout status records
                </td>
                <td className="px-4 py-3">
                  Retained in restricted records where required for accounting, tax, dispute
                  resolution, and legal compliance.
                </td>
                <td className="px-4 py-3">As required for accounting, legal, and safety obligations.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Chat messages, dispute records & security logs
                </td>
                <td className="px-4 py-3">
                  Retained only where needed to handle support, open disputes, fraud prevention, or
                  platform safety investigations.
                </td>
                <td className="px-4 py-3">Only as long as needed for safety, dispute, and security purposes.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-[#0D1F1C]">
                  Automated system backups
                </td>
                <td className="px-4 py-3">
                  Not actively used; overwritten automatically as backups rotate.
                </td>
                <td className="px-4 py-3">Ordinary backup rotation cycle.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "help",
    title: "4. Need Help Without Access to Your Phone?",
    content: (
      <>
        <p>
          If you no longer have access to your registered phone number to receive the SMS
          verification code, email{" "}
          <a
            href="mailto:privacy@tasklync.pk"
            className="text-[#1F6F5F] font-medium underline underline-offset-2"
          >
            privacy@tasklync.pk
          </a>{" "}
          with the subject line <strong>“TaskLync Account Deletion Request”</strong> and include the
          phone number and whether your account is a Customer or Worker account. We aim to
          acknowledge requests within 5 business days and give a substantive response within 30
          calendar days.
        </p>
        <p>
          For full details on how TaskLync handles personal information, please read our{" "}
          <Link href="/privacy" className="text-[#1F6F5F] underline underline-offset-2">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-[#1F6F5F] underline underline-offset-2">
            Terms of Service
          </Link>
          .
        </p>
      </>
    ),
  },
];

export default function DeleteAccountPage() {
  const schema = buildSchemaGraph([
    buildOrganizationSchema(),
    buildBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Delete Account", url: "/delete-account" },
    ]),
  ]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />

      <LegalLayout
        title="Delete Your TaskLync Account"
        lastUpdated={LAST_UPDATED}
        summary="Delete your TaskLync Customer or TaskLync Worker account and associated personal data online without installing the app. Verify your phone number with a one-time SMS code below to submit your deletion request immediately."
        sections={SECTIONS}
      />
    </main>
  );
}
