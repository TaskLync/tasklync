"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Loader2, ShieldCheck, Smartphone, Wrench } from "lucide-react";

type AccountRole = "user" | "worker";
type Step = "phone" | "verify" | "done";

function formatMaskedPhone(e164: string): string {
  if (!e164.startsWith("+92") || e164.length !== 13) return e164;
  return `+92 ${e164.slice(3, 6)} ••• ••${e164.slice(11)}`;
}

export default function DeleteAccountForm() {
  const [step, setStep] = useState<Step>("phone");
  const [role, setRole] = useState<AccountRole>("user");
  const [phoneInput, setPhoneInput] = useState("");
  const [normalizedPhone, setNormalizedPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [doneMessage, setDoneMessage] = useState("");

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setInterval(() => {
      setResendSeconds((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendSeconds]);

  const handleSendOtp = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setError(null);

    const cleaned = phoneInput.trim();
    if (!cleaned) {
      setError("Please enter your registered Pakistani mobile number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/account-deletion/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: cleaned, role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setError(data?.message || "Could not send a verification code. Please try again.");
        return;
      }
      setNormalizedPhone(data.phone || cleaned);
      setOtp("");
      setResendSeconds(60);
      setStep("verify");
    } catch {
      setError("Network error. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter the 6-digit verification code sent to your phone.");
      return;
    }
    if (!acknowledged) {
      setError("Please confirm that you understand the account deletion and data retention notice.");
      return;
    }
    if (confirmText.trim().toUpperCase() !== "DELETE") {
      setError("Please type DELETE to confirm permanent account deletion.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/account-deletion/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: normalizedPhone || phoneInput.trim(),
          role,
          otp: otp.trim(),
          confirmText: "DELETE",
          acknowledged: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setError(data?.message || "Could not complete account deletion. Please try again.");
        return;
      }
      setDoneMessage(
        data?.message ||
          "Your TaskLync account has been deactivated and scheduled for deletion.",
      );
      setStep("done");
    } catch {
      setError("Network error. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep("phone");
    setOtp("");
    setConfirmText("");
    setAcknowledged(false);
    setError(null);
    setResendSeconds(0);
  };

  if (step === "done") {
    return (
      <div
        className="rounded-2xl border border-[#16A34A]/25 bg-[#16A34A]/[0.04] p-7 sm:p-8"
        style={{ fontFamily: "var(--font-poppins)" }}
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-[#16A34A] mt-0.5" />
          <div>
            <h3 className="text-[19px] font-semibold text-[#0D1F1C] mb-2">
              Deletion request completed
            </h3>
            <p className="text-[14px] leading-[1.7] text-[#0D1F1C]/80 mb-3">
              {doneMessage}
            </p>
            <p className="text-[13px] leading-[1.7] text-[#0D1F1C]/60">
              Your active sessions have been signed out and your profile has been removed from public
              visibility. Your phone number will remain reserved against reuse for 30 days before it
              is anonymized. If you need any further assistance, email{" "}
              <a
                href="mailto:privacy@tasklync.pk"
                className="font-medium text-[#1F6F5F] underline underline-offset-2"
              >
                privacy@tasklync.pk
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl border border-[rgba(31,111,95,0.16)] bg-white p-6 sm:p-8 shadow-sm"
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      <div className="flex items-center gap-2.5 text-[#1F6F5F] mb-5">
        <ShieldCheck className="h-5 w-5" />
        <span className="text-[12px] font-semibold uppercase tracking-[0.1em]">
          {step === "phone" ? "Step 1 of 2 · Verify Phone Number" : "Step 2 of 2 · Confirm Deletion"}
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] leading-[1.6] text-red-800"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      {step === "phone" ? (
        <form onSubmit={handleSendOtp} className="space-y-5" noValidate>
          {/* Account Type */}
          <div>
            <label className="block text-[13px] font-medium text-[#0D1F1C] mb-2.5">
              Which TaskLync account do you want to delete?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setRole("user");
                  setError(null);
                }}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  role === "user"
                    ? "border-[#16A34A] bg-[#16A34A]/[0.06] text-[#0D1F1C]"
                    : "border-gray-200 bg-white text-[#0D1F1C]/70 hover:border-gray-300"
                }`}
              >
                <Smartphone
                  className={`h-5 w-5 shrink-0 ${role === "user" ? "text-[#16A34A]" : "text-gray-400"}`}
                />
                <div>
                  <div className="text-[14px] font-semibold leading-tight">TaskLync Customer</div>
                  <div className="text-[12px] text-[#0D1F1C]/55 mt-0.5">Homeowner / Booking account</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole("worker");
                  setError(null);
                }}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  role === "worker"
                    ? "border-[#16A34A] bg-[#16A34A]/[0.06] text-[#0D1F1C]"
                    : "border-gray-200 bg-white text-[#0D1F1C]/70 hover:border-gray-300"
                }`}
              >
                <Wrench
                  className={`h-5 w-5 shrink-0 ${role === "worker" ? "text-[#16A34A]" : "text-gray-400"}`}
                />
                <div>
                  <div className="text-[14px] font-semibold leading-tight">TaskLync Worker</div>
                  <div className="text-[12px] text-[#0D1F1C]/55 mt-0.5">Service provider account</div>
                </div>
              </button>
            </div>
          </div>

          {/* Phone input */}
          <div>
            <label htmlFor="delete-phone" className="block text-[13px] font-medium text-[#0D1F1C] mb-2">
              Registered mobile number (Pakistan)
            </label>
            <div className="flex rounded-xl border border-gray-300 focus-within:border-[#16A34A] focus-within:ring-2 focus-within:ring-[#16A34A]/20 overflow-hidden bg-white">
              <span className="inline-flex items-center bg-[#F7F7F5] border-r border-gray-200 px-3.5 text-[14px] font-medium text-[#0D1F1C]/80 select-none">
                +92
              </span>
              <input
                id="delete-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="300 1234567"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                disabled={loading}
                className="w-full px-3.5 py-3 text-[15px] text-[#0D1F1C] placeholder:text-gray-400 outline-none bg-transparent"
              />
            </div>
            <p className="mt-2 text-[12px] text-[#0D1F1C]/55">
              We will send a 6-digit one-time verification code (OTP) by SMS to confirm you own this
              number.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F6F5F] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#18594C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Send verification code
          </button>
        </form>
      ) : (
        <form onSubmit={handleConfirmDelete} className="space-y-5" noValidate>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F7F7F5] px-4 py-3 text-[13px]">
            <span className="text-[#0D1F1C]/80">
              Deleting <strong>{role === "worker" ? "TaskLync Worker" : "TaskLync Customer"}</strong>{" "}
              account for <strong>{formatMaskedPhone(normalizedPhone || phoneInput)}</strong>
            </span>
            <button
              type="button"
              onClick={resetForm}
              className="text-[12px] font-medium text-[#1F6F5F] underline underline-offset-2 cursor-pointer"
            >
              Change number
            </button>
          </div>

          {/* OTP */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="delete-otp" className="text-[13px] font-medium text-[#0D1F1C]">
                6-digit verification code
              </label>
              <button
                type="button"
                disabled={loading || resendSeconds > 0}
                onClick={() => void handleSendOtp()}
                className="text-[12px] font-medium text-[#1F6F5F] disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
              >
                {resendSeconds > 0 ? `Resend code in ${resendSeconds}s` : "Resend code"}
              </button>
            </div>
            <input
              id="delete-otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              disabled={loading}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[18px] font-semibold tracking-[0.35em] text-[#0D1F1C] placeholder:text-gray-300 focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 outline-none"
            />
          </div>

          {/* Type DELETE */}
          <div>
            <label htmlFor="delete-confirm" className="block text-[13px] font-medium text-[#0D1F1C] mb-2">
              Type <span className="font-mono font-semibold text-red-700">DELETE</span> to confirm
            </label>
            <input
              id="delete-confirm"
              type="text"
              autoComplete="off"
              placeholder="DELETE"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              disabled={loading}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[14px] text-[#0D1F1C] placeholder:text-gray-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 outline-none"
            />
          </div>

          {/* Acknowledgement */}
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(e) => setAcknowledged(e.target.checked)}
              disabled={loading}
              className="mt-1 h-4 w-4 rounded border-gray-300 accent-[#16A34A]"
            />
            <span className="text-[13px] leading-[1.6] text-[#0D1F1C]/75">
              I understand my account will be deactivated immediately, active bookings must be
              completed or cancelled first, and certain booking, payment, dispute, and security
              records may be retained as described above.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-[14px] font-semibold text-white hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Permanently delete my account
          </button>
        </form>
      )}
    </div>
  );
}
