import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { getPlatformByName, type PlatformName } from '../../data/platforms';
import { submitSupportRequest } from '../../services/supportService';
import {
  composeWhatsAppNumber,
  containsSensitiveCredentialHint,
  COUNTRY_DIAL_CODES,
  isValidWhatsAppNumber,
  PREFERRED_CONTACT_METHODS,
  SCHEMA_LIMITS,
  type PreferredContactMethod,
  type SupportRequestInput,
  type SupportValidationErrors,
  validateSupportRequest,
} from '../../utils/supportLogic';
import { PlatformBrandIcon } from '../icons/PlatformIcons';

interface SupportWizardProps {
  initialPlatform?: PlatformName | '';
  initialProblem?: string;
}

export function SupportWizard({
  initialPlatform = '',
  initialProblem = '',
}: SupportWizardProps) {
  const { platforms } = useCatalog();

  const [selectedCountryKey, setSelectedCountryKey] = useState<string>('Bangladesh');
  const [customCountryName, setCustomCountryName] = useState<string>('');
  const [localWpNumber, setLocalWpNumber] = useState<string>('');

  const [form, setForm] = useState<SupportRequestInput>({
    platform: initialPlatform,
    problemCategory: initialProblem,
    problemDescription: '',
    fullName: '',
    contactNumber: '',
    country: 'Bangladesh',
    preferredContactMethod: 'WhatsApp',
  });

  const [errors, setErrors] = useState<SupportValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  const selectedCountryOption = useMemo(
    () =>
      COUNTRY_DIAL_CODES.find((c) => c.name === selectedCountryKey) ?? COUNTRY_DIAL_CODES[0],
    [selectedCountryKey]
  );

  useEffect(() => {
    if (initialPlatform) {
      setForm((prev) => ({
        ...prev,
        platform: initialPlatform,
        problemCategory: initialProblem || prev.problemCategory,
      }));
    }
  }, [initialPlatform, initialProblem]);

  const activePlatformConfig = useMemo(
    () => getPlatformByName(form.platform, platforms),
    [form.platform, platforms]
  );

  const hasCredentialWarning = useMemo(
    () => containsSensitiveCredentialHint(form.problemDescription),
    [form.problemDescription]
  );

  const resolvedCountry =
    selectedCountryKey === 'Other' ? customCountryName.trim() : selectedCountryOption.name;
  const resolvedWhatsApp = composeWhatsAppNumber(
    selectedCountryOption.dialCode,
    localWpNumber
  );

  const completedSteps = useMemo(() => {
    const s1 = Boolean(form.platform);
    const s2 = Boolean(form.problemCategory.trim());
    const s3 = form.problemDescription.trim().length >= SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MIN;
    const s4 =
      form.fullName.trim().length >= 2 &&
      isValidWhatsAppNumber(resolvedWhatsApp) &&
      resolvedCountry.length >= 2 &&
      Boolean(form.preferredContactMethod);
    return { s1, s2, s3, s4 };
  }, [form, resolvedWhatsApp, resolvedCountry]);

  const progressCount =
    (completedSteps.s1 ? 1 : 0) +
    (completedSteps.s2 ? 1 : 0) +
    (completedSteps.s3 ? 1 : 0) +
    (completedSteps.s4 ? 1 : 0) +
    (submittedRefId ? 1 : 0);

  const handlePlatformSelect = (platformName: PlatformName) => {
    setForm((prev) => ({
      ...prev,
      platform: platformName,
      problemCategory: prev.platform === platformName ? prev.problemCategory : '',
    }));
    setErrors((prev) => ({ ...prev, platform: undefined, problemCategory: undefined }));
  };

  const handleCountryChange = (countryKey: string) => {
    setSelectedCountryKey(countryKey);
    const option = COUNTRY_DIAL_CODES.find((c) => c.name === countryKey);
    const nextCountry = countryKey === 'Other' ? customCountryName.trim() : (option?.name ?? countryKey);
    const nextDial = option?.dialCode ?? '';
    setForm((prev) => ({
      ...prev,
      country: nextCountry,
      contactNumber: composeWhatsAppNumber(nextDial, localWpNumber),
    }));
    setErrors((prev) => ({ ...prev, country: undefined, contactNumber: undefined }));
  };

  const handleWpNumberChange = (val: string) => {
    setLocalWpNumber(val);
    setForm((prev) => ({
      ...prev,
      contactNumber: composeWhatsAppNumber(selectedCountryOption.dialCode, val),
    }));
    setErrors((prev) => ({ ...prev, contactNumber: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload: SupportRequestInput = {
      ...form,
      country: resolvedCountry,
      contactNumber: resolvedWhatsApp,
    };

    const validationErrors = validateSupportRequest(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (hasCredentialWarning) {
      setSubmitError(
        'Please remove any passwords, OTPs, or recovery codes from your description before submitting.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitSupportRequest(payload);
      setForm(payload);
      setSubmittedRefId(refId);
    } catch {
      setSubmitError(
        'We could not save your support request right now. Please verify your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedCountryKey('Bangladesh');
    setCustomCountryName('');
    setLocalWpNumber('');
    setForm({
      platform: '',
      problemCategory: '',
      problemDescription: '',
      fullName: '',
      contactNumber: '',
      country: 'Bangladesh',
      preferredContactMethod: 'WhatsApp',
    });
    setErrors({});
    setSubmitError(null);
    setSubmittedRefId(null);
  };

  if (submittedRefId) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="vt-panel overflow-hidden mx-auto max-w-2xl rounded-2xl border-[#287BFF]/45 p-8 md:p-10 text-center shadow-[0_0_60px_rgba(20,91,255,0.22)]"
      >
        <div className="vt-torn-corner-blue" aria-hidden="true" />
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/20 border border-[#22C55E]/60 text-[#22C55E]"
          >
            <CheckCircle2 className="w-9 h-9" />
          </motion.div>

          <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Your Request Has Been Received!
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A5A5A5]">
            Thank you for contacting Versee Tirtho. Your request has been submitted successfully. Our
            team will review the details and contact you via {form.preferredContactMethod} on{' '}
            <span className="text-white font-semibold">{form.contactNumber}</span>.
          </p>

          <div className="mt-7 rounded-xl border border-white/15 bg-[#050505] px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A5A5A5]">
              Request Reference ID
            </p>
            <p
              data-testid="request-reference-id"
              className="font-mono-tabular mt-2 text-2xl sm:text-3xl font-bold text-[#287BFF]"
            >
              {submittedRefId}
            </p>
            <p className="mt-2 text-xs text-[#A5A5A5]">
              {form.platform} · {form.problemCategory} · {form.preferredContactMethod}
            </p>
          </div>

          <p className="mt-5 text-xs text-[#A5A5A5]/90 leading-relaxed">
            Please keep this reference number for follow-up. Final platform review decisions depend
            on {form.platform}&apos;s official review team.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="vt-btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#145BFF] px-7 py-3 text-sm font-semibold text-white hover:bg-[#287BFF]"
            >
              <span>Return to Homepage</span>
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="vt-btn-outline-glow w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Guided Section Counter + Security Notice */}
      <div className="vt-panel overflow-hidden rounded-2xl p-5">
        <div className="vt-torn-corner" aria-hidden="true" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A5A5A5]">
            <span>Guided Support Intake</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-white">{progressCount} of 4 sections ready</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#A5A5A5]">
            <ShieldCheck className="w-4 h-4 text-[#22C55E] vt-icon-loop" />
            <span>Encrypted submission</span>
          </div>
        </div>
      </div>

      {/* Security Notice Banner */}
      <div className="flex items-start gap-3.5 rounded-2xl border border-[#145BFF]/35 bg-[#145BFF]/10 px-5 py-4">
        <Lock className="w-5 h-5 text-[#287BFF] shrink-0 mt-0.5 vt-icon-loop" />
        <p className="text-sm text-white/90 leading-relaxed">
          Your account security matters. Never share your password, OTP, or recovery codes with
          anyone.
        </p>
      </div>

      {/* STEP 01 — Select Platform (Target of Focus Mode CSS selector) */}
      <section className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="vt-torn-corner-blue" aria-hidden="true" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
                Step 01
              </span>
              <h2 className="mt-1 text-xl font-bold text-white">Select Platform</h2>
            </div>
            {form.platform && (
              <span className="text-xs font-medium text-[#A5A5A5]">Selected: {form.platform}</span>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {platforms.map((p, idx) => {
              const selected = form.platform === p.name;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePlatformSelect(p.name)}
                  aria-pressed={selected}
                  className={`vt-btn-outline-glow flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left cursor-pointer ${
                    selected
                      ? 'border-[#287BFF] bg-[#145BFF]/20 text-white shadow-[0_0_24px_rgba(20,91,255,0.28)]'
                      : 'border-white/15 bg-[#050505]/90 text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  <PlatformBrandIcon
                    platformId={p.iconKey || p.id}
                    animateLoop
                    loopIndex={idx}
                    className="w-7 h-7 shrink-0"
                  />
                  <span className="text-sm font-semibold whitespace-nowrap truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
          {errors.platform && (
            <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
              {errors.platform}
            </p>
          )}
        </div>
      </section>

      {/* STEP 02 — Select Problem */}
      <section className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="vt-torn-corner" aria-hidden="true" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
                Step 02
              </span>
              <h2 className="mt-1 text-xl font-bold text-white">Select Problem</h2>
            </div>
            {activePlatformConfig && (
              <span className="text-xs text-[#A5A5A5]">
                {activePlatformConfig.problems.length} {activePlatformConfig.name} categories
              </span>
            )}
          </div>

          {!activePlatformConfig ? (
            <p className="mt-4 text-sm text-[#A5A5A5]">
              Choose a platform in Step 01 above to view its specific problem categories.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {activePlatformConfig.problems.map((problem) => {
                const selected = form.problemCategory === problem.title;
                return (
                  <button
                    key={problem.id}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, problemCategory: problem.title }));
                      setErrors((prev) => ({ ...prev, problemCategory: undefined }));
                    }}
                    aria-pressed={selected}
                    className={`vt-btn-outline-glow rounded-xl border px-4 py-3 text-left cursor-pointer ${
                      selected
                        ? 'border-[#287BFF] bg-[#145BFF]/20 text-white'
                        : 'border-white/15 bg-[#050505]/90 text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    <span className="block text-sm font-semibold text-white">{problem.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-[#A5A5A5] line-clamp-2">
                      {problem.summary}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {errors.problemCategory && (
            <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
              {errors.problemCategory}
            </p>
          )}
        </div>
      </section>

      {/* STEP 03 — Describe Your Problem */}
      <section className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="vt-torn-corner-blue" aria-hidden="true" />
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
                Step 03
              </span>
              <h2 className="mt-1 text-xl font-bold text-white">Describe Your Problem</h2>
            </div>
            <span className="font-mono-tabular text-xs text-[#A5A5A5]">
              {form.problemDescription.length}/{SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MAX}
            </span>
          </div>

          <label htmlFor="problem-description" className="sr-only">
            Describe your problem
          </label>
          <textarea
            id="problem-description"
            rows={5}
            maxLength={SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MAX}
            value={form.problemDescription}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, problemDescription: e.target.value }));
              setErrors((prev) => ({ ...prev, problemDescription: undefined }));
            }}
            placeholder="Tell us what happened. Describe your issue in as much detail as possible..."
            className="mt-4 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-3.5 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none focus:ring-1 focus:ring-[#287BFF]"
          />

          {hasCredentialWarning && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
            >
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Security reminder: It looks like you typed a password, OTP, or recovery code.
                Please remove sensitive credentials before submitting.
              </span>
            </div>
          )}

          {errors.problemDescription && (
            <p role="alert" className="mt-2.5 text-xs font-medium text-rose-400">
              {errors.problemDescription}
            </p>
          )}
        </div>
      </section>

      {/* STEP 04 — Contact Details (Mandatory WhatsApp Number, Email Option Removed) */}
      <section className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="vt-torn-corner" aria-hidden="true" />
        <div className="relative z-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
            Step 04
          </span>
          <h2 className="mt-1 text-xl font-bold text-white">WhatsApp &amp; Contact Information</h2>
          <p className="mt-1 text-sm text-[#A5A5A5]">
            Provide your active WhatsApp number so Versee Tirtho can review your case and contact you
            directly.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="support-full-name" className="block text-xs font-semibold text-white">
                Full Name <span className="text-[#287BFF]">*</span>
              </label>
              <input
                id="support-full-name"
                type="text"
                required
                maxLength={SCHEMA_LIMITS.FULL_NAME_MAX}
                value={form.fullName}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, fullName: e.target.value }));
                  setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Your full name"
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none focus:ring-1 focus:ring-[#287BFF]"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="support-country" className="block text-xs font-semibold text-white">
                Select Country <span className="text-[#287BFF]">*</span>
              </label>
              <select
                id="support-country"
                value={selectedCountryKey}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-3.5 py-3 text-sm text-white focus:border-[#287BFF] focus:outline-none focus:ring-1 focus:ring-[#287BFF] cursor-pointer"
              >
                {COUNTRY_DIAL_CODES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.dialCode ? `${c.name} (${c.dialCode})` : 'Other Country'}
                  </option>
                ))}
              </select>
              {selectedCountryKey === 'Other' && (
                <input
                  type="text"
                  aria-label="Enter your country name"
                  maxLength={SCHEMA_LIMITS.COUNTRY_MAX}
                  value={customCountryName}
                  onChange={(e) => {
                    setCustomCountryName(e.target.value);
                    setForm((prev) => ({ ...prev, country: e.target.value }));
                    setErrors((prev) => ({ ...prev, country: undefined }));
                  }}
                  placeholder="Enter country name"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#050505]/95 px-3.5 py-2.5 text-xs text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
                />
              )}
              {errors.country && (
                <p role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.country}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="support-contact-number"
                className="flex items-center gap-1.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WP Number (WhatsApp)</span>
                <span className="text-[#287BFF]">*</span>
              </label>
              <div className="mt-2 flex items-stretch overflow-hidden rounded-xl border border-white/15 bg-[#050505]/95 focus-within:border-[#25D366] focus-within:ring-1 focus-within:ring-[#25D366]">
                {selectedCountryOption.dialCode && (
                  <span
                    data-testid="wp-dial-code"
                    className="font-mono-tabular flex items-center border-r border-white/10 bg-[#10131C] px-3 text-xs font-bold text-[#25D366] select-none shrink-0"
                  >
                    {selectedCountryOption.dialCode}
                  </span>
                )}
                <input
                  id="support-contact-number"
                  type="tel"
                  required
                  maxLength={SCHEMA_LIMITS.CONTACT_NUMBER_MAX}
                  value={localWpNumber}
                  onChange={(e) => handleWpNumberChange(e.target.value)}
                  placeholder={selectedCountryOption.example}
                  className="w-full bg-transparent px-3.5 py-3 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:outline-none"
                />
              </div>
              {errors.contactNumber && (
                <p role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.contactNumber}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <span className="block text-xs font-semibold text-white">
              Preferred Contact Method <span className="text-[#287BFF]">*</span>
            </span>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PREFERRED_CONTACT_METHODS.map((method: PreferredContactMethod) => {
                const selected = form.preferredContactMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, preferredContactMethod: method }));
                      setErrors((prev) => ({ ...prev, preferredContactMethod: undefined }));
                    }}
                    aria-pressed={selected}
                    className={`vt-btn-outline-glow flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold cursor-pointer ${
                      selected
                        ? 'border-[#287BFF] bg-[#145BFF]/20 text-white'
                        : 'border-white/15 bg-[#050505]/90 text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    {method === 'WhatsApp' && (
                      <MessageCircle className="w-4 h-4 text-[#25D366] vt-icon-loop" />
                    )}
                    {method === 'Phone Call' && (
                      <Phone className="w-4 h-4 text-[#38BDF8] vt-icon-loop vt-icon-loop-delay-1" />
                    )}
                    <span>{method}</span>
                  </button>
                );
              })}
            </div>
            {errors.preferredContactMethod && (
              <p role="alert" className="mt-2 text-xs font-medium text-rose-400">
                {errors.preferredContactMethod}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* STEP 05 — Submit Request */}
      <section className="vt-panel overflow-hidden rounded-2xl p-6 md:p-8">
        <div className="vt-torn-corner-blue" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
              Step 05
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">Submit Request</h2>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Submitting creates a tracked support record and generates your reference ID.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="vt-btn-glow inline-flex items-center justify-center gap-2.5 rounded-full bg-[#145BFF] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#287BFF] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Request...</span>
              </>
            ) : (
              <>
                <span>Submit Support Request</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </>
            )}
          </button>
        </div>

        {submitError && (
          <div
            role="alert"
            className="relative z-10 mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
          >
            {submitError}
          </div>
        )}
      </section>
    </form>
  );
}
