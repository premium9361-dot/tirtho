import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { submitCallbackRequest } from '../../services/supportService';
import {
  type CallbackRequestInput,
  type CallbackValidationErrors,
  SCHEMA_LIMITS,
  validateCallbackRequest,
} from '../../utils/supportLogic';

export function CallbackForm() {
  const [form, setForm] = useState<CallbackRequestInput>({
    name: '',
    contactNumber: '',
    preferredTime: '',
    shortMessage: '',
  });
  const [errors, setErrors] = useState<CallbackValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateCallbackRequest(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitCallbackRequest(form);
      setSubmittedId(id);
    } catch {
      setSubmitError(
        'Could not submit your callback request right now. Please try again shortly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="vt-panel overflow-hidden rounded-2xl border-[#287BFF]/45 p-7 text-center">
        <div className="vt-torn-corner-blue" aria-hidden="true" />
        <div className="relative z-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#22C55E]/20 text-[#22C55E]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-white">Callback Request Received</h3>
          <p className="mt-2 text-sm text-[#A5A5A5]">
            Thank you, {form.name}. Our team will review your callback request and contact your
            WhatsApp/phone number during your preferred time window.
          </p>
          <p className="font-mono-tabular mt-4 text-sm font-semibold text-[#287BFF]">
            Reference: {submittedId}
          </p>
          <button
            type="button"
            onClick={() => {
              setForm({ name: '', contactNumber: '', preferredTime: '', shortMessage: '' });
              setSubmittedId(null);
            }}
            className="vt-btn-outline-glow mt-5 inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Send Another Callback Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8"
    >
      <div className="vt-torn-corner" aria-hidden="true" />
      <div className="relative z-10 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white">Request a Callback</h3>
          <p className="mt-1 text-sm text-[#A5A5A5]">
            Leave your WhatsApp number and preferred time window for our team to follow up.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cb-name" className="block text-xs font-semibold text-white">
              Name <span className="text-[#287BFF]">*</span>
            </label>
            <input
              id="cb-name"
              type="text"
              maxLength={SCHEMA_LIMITS.FULL_NAME_MAX}
              value={form.name}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, name: e.target.value }));
                setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="cb-phone"
              className="flex items-center gap-1.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp / Phone Number</span>
              <span className="text-[#287BFF]">*</span>
            </label>
            <input
              id="cb-phone"
              type="tel"
              maxLength={SCHEMA_LIMITS.CONTACT_NUMBER_MAX}
              value={form.contactNumber}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, contactNumber: e.target.value }));
                setErrors((prev) => ({ ...prev, contactNumber: undefined }));
              }}
              placeholder="WhatsApp number with country code"
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#25D366] focus:outline-none"
            />
            {errors.contactNumber && (
              <p className="mt-1 text-xs text-rose-400">{errors.contactNumber}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="cb-time" className="block text-xs font-semibold text-white">
            Preferred Time <span className="text-[#287BFF]">*</span>
          </label>
          <input
            id="cb-time"
            type="text"
            maxLength={SCHEMA_LIMITS.CALLBACK_TIME_MAX}
            value={form.preferredTime}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, preferredTime: e.target.value }));
              setErrors((prev) => ({ ...prev, preferredTime: undefined }));
            }}
            placeholder="e.g. Weekdays 2:00 PM – 6:00 PM (with timezone)"
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
          />
          {errors.preferredTime && (
            <p className="mt-1 text-xs text-rose-400">{errors.preferredTime}</p>
          )}
        </div>

        <div>
          <label htmlFor="cb-message" className="block text-xs font-semibold text-white">
            Short Message <span className="text-[#287BFF]">*</span>
          </label>
          <textarea
            id="cb-message"
            rows={3}
            maxLength={SCHEMA_LIMITS.CALLBACK_MESSAGE_MAX}
            value={form.shortMessage}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, shortMessage: e.target.value }));
              setErrors((prev) => ({ ...prev, shortMessage: undefined }));
            }}
            placeholder="Briefly mention your platform or reference ID..."
            className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-2.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
          />
          {errors.shortMessage && (
            <p className="mt-1 text-xs text-rose-400">{errors.shortMessage}</p>
          )}
        </div>

        {submitError && (
          <p role="alert" className="text-xs text-rose-400">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="vt-btn-glow w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#145BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#287BFF] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Request...</span>
            </>
          ) : (
            <span>Request a Callback</span>
          )}
        </button>
      </div>
    </form>
  );
}
