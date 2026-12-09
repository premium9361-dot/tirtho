import type { PlatformName } from '../data/platforms';

export type PreferredContactMethod = 'WhatsApp' | 'Phone Call';

export type SupportRequestStatus =
  | 'New'
  | 'Under Review'
  | 'Contacted'
  | 'In Progress'
  | 'Resolved'
  | 'Closed';

export type CallbackRequestStatus = 'New' | 'Contacted' | 'Closed';

export interface SupportRequestInput {
  fullName: string;
  contactNumber: string;
  country: string;
  platform: PlatformName | '';
  problemCategory: string;
  problemDescription: string;
  preferredContactMethod: PreferredContactMethod | '';
}

export interface SupportRequestRecord {
  id: string;
  requestId: string;
  fullName: string;
  email?: string;
  contactNumber: string;
  country: string;
  platform: PlatformName;
  problemCategory: string;
  problemDescription: string;
  preferredContactMethod: PreferredContactMethod | 'Email';
  status: SupportRequestStatus;
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CallbackRequestInput {
  name: string;
  contactNumber: string;
  preferredTime: string;
  shortMessage: string;
}

export interface CallbackRequestRecord {
  id: string;
  callbackId: string;
  name: string;
  contactNumber: string;
  preferredTime: string;
  shortMessage: string;
  status: CallbackRequestStatus;
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

export const SUPPORT_REQUEST_STATUSES: SupportRequestStatus[] = [
  'New',
  'Under Review',
  'Contacted',
  'In Progress',
  'Resolved',
  'Closed',
];

export const CALLBACK_REQUEST_STATUSES: CallbackRequestStatus[] = [
  'New',
  'Contacted',
  'Closed',
];

export const PREFERRED_CONTACT_METHODS: PreferredContactMethod[] = [
  'WhatsApp',
  'Phone Call',
];

/**
 * Verbatim limits & regexes synchronized with firebase-blueprint.json & firestore.rules.
 */
export const SCHEMA_LIMITS = {
  REQUEST_ID_PATTERN: /^VT-[A-Z0-9]{6,10}$/,
  CALLBACK_ID_PATTERN: /^CB-[A-Z0-9]{6,10}$/,
  FULL_NAME_MIN: 2,
  FULL_NAME_MAX: 100,
  CONTACT_NUMBER_MIN: 5,
  CONTACT_NUMBER_MAX: 40,
  COUNTRY_MIN: 2,
  COUNTRY_MAX: 80,
  PLATFORM_MIN: 2,
  PLATFORM_MAX: 60,
  PROBLEM_CATEGORY_MIN: 2,
  PROBLEM_CATEGORY_MAX: 120,
  PROBLEM_DESCRIPTION_MIN: 10,
  PROBLEM_DESCRIPTION_MAX: 4000,
  INTERNAL_NOTES_MAX: 4000,
  CALLBACK_TIME_MIN: 2,
  CALLBACK_TIME_MAX: 100,
  CALLBACK_MESSAGE_MIN: 3,
  CALLBACK_MESSAGE_MAX: 1500,
} as const;

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateReferenceId(prefix: 'VT' | 'CB', randomBytes?: Uint8Array): string {
  let code = '';
  for (let i = 0; i < 6; i++) {
    const idx = randomBytes
      ? randomBytes[i % randomBytes.length] % REF_ALPHABET.length
      : Math.floor(Math.random() * REF_ALPHABET.length);
    code += REF_ALPHABET[idx];
  }
  return `${prefix}-${code}`;
}

export function containsSensitiveCredentialHint(text: string): boolean {
  const normalized = text.toLowerCase();
  const patterns = [
    /\bpassword\s*[:=is-]/i,
    /\bpasscode\s*[:=is-]/i,
    /\botp\s*[:=is-]\s*\d{4,8}/i,
    /\brecovery\s+code\s*[:=is-]/i,
    /\b2fa\s+code\s*[:=is-]/i,
    /\bauth(?:entication)?\s+token\b/i,
  ];
  return patterns.some((rx) => rx.test(normalized));
}

export interface CountryDialOption {
  name: string;
  dialCode: string;
  example: string;
}

export const COUNTRY_DIAL_CODES: CountryDialOption[] = [
  { name: 'Bangladesh', dialCode: '+880', example: '1712-345678' },
  { name: 'India', dialCode: '+91', example: '98765-43210' },
  { name: 'Pakistan', dialCode: '+92', example: '300-1234567' },
  { name: 'United States', dialCode: '+1', example: '415-555-0199' },
  { name: 'United Kingdom', dialCode: '+44', example: '7700-900077' },
  { name: 'Canada', dialCode: '+1', example: '416-555-0142' },
  { name: 'United Arab Emirates', dialCode: '+971', example: '50-123-4567' },
  { name: 'Saudi Arabia', dialCode: '+966', example: '50-123-4567' },
  { name: 'Malaysia', dialCode: '+60', example: '12-345-6789' },
  { name: 'Singapore', dialCode: '+65', example: '8123-4567' },
  { name: 'Qatar', dialCode: '+974', example: '5512-3456' },
  { name: 'Kuwait', dialCode: '+965', example: '5123-4567' },
  { name: 'Oman', dialCode: '+968', example: '9123-4567' },
  { name: 'Australia', dialCode: '+61', example: '412-345-678' },
  { name: 'Germany', dialCode: '+49', example: '151-12345678' },
  { name: 'France', dialCode: '+33', example: '6-12-34-56-78' },
  { name: 'Italy', dialCode: '+39', example: '312-3456789' },
  { name: 'Spain', dialCode: '+34', example: '612-345-678' },
  { name: 'Indonesia', dialCode: '+62', example: '812-3456-7890' },
  { name: 'Philippines', dialCode: '+63', example: '917-123-4567' },
  { name: 'Japan', dialCode: '+81', example: '90-1234-5678' },
  { name: 'South Korea', dialCode: '+82', example: '10-1234-5678' },
  { name: 'Brazil', dialCode: '+55', example: '11-91234-5678' },
  { name: 'Nigeria', dialCode: '+234', example: '802-123-4567' },
  { name: 'Kenya', dialCode: '+254', example: '712-345678' },
  { name: 'South Africa', dialCode: '+27', example: '82-123-4567' },
  { name: 'Other', dialCode: '', example: '+CountryCode Number' },
];

export function composeWhatsAppNumber(dialCode: string, localNumber: string): string {
  const raw = localNumber.trim();
  if (!raw) return '';
  if (raw.startsWith('+')) {
    return raw;
  }
  const cleanCode = dialCode.trim();
  if (!cleanCode) {
    return raw;
  }
  const codeDigits = cleanCode.replace(/[^\d]/g, '');
  const rawDigits = raw.replace(/[^\d]/g, '');
  if (codeDigits && rawDigits.startsWith(codeDigits) && rawDigits.length >= codeDigits.length + 7) {
    return `+${rawDigits}`;
  }
  const normalizedLocal = raw.replace(/^0+(?=\d{7,})/, '');
  return `${cleanCode} ${normalizedLocal}`;
}

export function isValidWhatsAppNumber(value: string): boolean {
  const trimmed = value.trim();
  const digits = trimmed.replace(/[^\d]/g, '');
  return (
    trimmed.length >= SCHEMA_LIMITS.CONTACT_NUMBER_MIN &&
    trimmed.length <= SCHEMA_LIMITS.CONTACT_NUMBER_MAX &&
    digits.length >= 7
  );
}

export type SupportValidationErrors = Partial<Record<keyof SupportRequestInput, string>>;

export function validateSupportRequest(input: SupportRequestInput): SupportValidationErrors {
  const errors: SupportValidationErrors = {};

  const platform = input.platform.trim();
  if (platform.length < SCHEMA_LIMITS.PLATFORM_MIN || platform.length > SCHEMA_LIMITS.PLATFORM_MAX) {
    errors.platform = 'Please select the social media platform you need help with.';
  }

  const category = input.problemCategory.trim();
  if (category.length < SCHEMA_LIMITS.PROBLEM_CATEGORY_MIN) {
    errors.problemCategory = 'Please select a problem category.';
  } else if (category.length > SCHEMA_LIMITS.PROBLEM_CATEGORY_MAX) {
    errors.problemCategory = `Problem category must be under ${SCHEMA_LIMITS.PROBLEM_CATEGORY_MAX} characters.`;
  }

  const desc = input.problemDescription.trim();
  if (desc.length < SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MIN) {
    errors.problemDescription = `Please describe your issue in at least ${SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MIN} characters.`;
  } else if (desc.length > SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MAX) {
    errors.problemDescription = `Description cannot exceed ${SCHEMA_LIMITS.PROBLEM_DESCRIPTION_MAX} characters.`;
  }

  const fullName = input.fullName.trim();
  if (fullName.length < SCHEMA_LIMITS.FULL_NAME_MIN) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > SCHEMA_LIMITS.FULL_NAME_MAX) {
    errors.fullName = `Full name must be under ${SCHEMA_LIMITS.FULL_NAME_MAX} characters.`;
  }

  const phone = input.contactNumber.trim();
  if (!isValidWhatsAppNumber(phone)) {
    errors.contactNumber = 'Please enter a valid WhatsApp number (with country code, at least 7 digits).';
  }

  const country = input.country.trim();
  if (country.length < SCHEMA_LIMITS.COUNTRY_MIN) {
    errors.country = 'Please enter your country.';
  } else if (country.length > SCHEMA_LIMITS.COUNTRY_MAX) {
    errors.country = `Country name must be under ${SCHEMA_LIMITS.COUNTRY_MAX} characters.`;
  }

  if (
    !input.preferredContactMethod ||
    !PREFERRED_CONTACT_METHODS.includes(input.preferredContactMethod as PreferredContactMethod)
  ) {
    errors.preferredContactMethod = 'Please choose WhatsApp or Phone Call as your preferred contact method.';
  }

  return errors;
}

export type CallbackValidationErrors = Partial<Record<keyof CallbackRequestInput, string>>;

export function validateCallbackRequest(input: CallbackRequestInput): CallbackValidationErrors {
  const errors: CallbackValidationErrors = {};

  const name = input.name.trim();
  if (name.length < SCHEMA_LIMITS.FULL_NAME_MIN || name.length > SCHEMA_LIMITS.FULL_NAME_MAX) {
    errors.name = 'Please enter your name (2–100 characters).';
  }

  const contactNumber = input.contactNumber.trim();
  if (!isValidWhatsAppNumber(contactNumber)) {
    errors.contactNumber = 'Please enter a valid WhatsApp / contact number.';
  }

  const preferredTime = input.preferredTime.trim();
  if (
    preferredTime.length < SCHEMA_LIMITS.CALLBACK_TIME_MIN ||
    preferredTime.length > SCHEMA_LIMITS.CALLBACK_TIME_MAX
  ) {
    errors.preferredTime = 'Please specify your preferred callback time.';
  }

  const shortMessage = input.shortMessage.trim();
  if (
    shortMessage.length < SCHEMA_LIMITS.CALLBACK_MESSAGE_MIN ||
    shortMessage.length > SCHEMA_LIMITS.CALLBACK_MESSAGE_MAX
  ) {
    errors.shortMessage = 'Please include a short message (at least 3 characters).';
  }

  return errors;
}

export interface AdminOverviewStats {
  total: number;
  newCount: number;
  pendingCount: number;
  resolvedCount: number;
}

export function computeAdminStats(requests: SupportRequestRecord[]): AdminOverviewStats {
  let newCount = 0;
  let pendingCount = 0;
  let resolvedCount = 0;

  for (const req of requests) {
    if (req.status === 'New') {
      newCount += 1;
      pendingCount += 1;
    } else if (
      req.status === 'Under Review' ||
      req.status === 'Contacted' ||
      req.status === 'In Progress'
    ) {
      pendingCount += 1;
    } else if (req.status === 'Resolved' || req.status === 'Closed') {
      resolvedCount += 1;
    }
  }

  return {
    total: requests.length,
    newCount,
    pendingCount,
    resolvedCount,
  };
}

export interface RequestFilterOptions {
  search: string;
  platform: string;
  category: string;
  status: string;
  dateFilter: string;
}

export function filterSupportRequests(
  requests: SupportRequestRecord[],
  filters: RequestFilterOptions
): SupportRequestRecord[] {
  const q = filters.search.trim().toLowerCase();

  return requests.filter((req) => {
    if (filters.platform && filters.platform !== 'All' && req.platform !== filters.platform) {
      return false;
    }
    if (filters.category && filters.category !== 'All' && req.problemCategory !== filters.category) {
      return false;
    }
    if (filters.status && filters.status !== 'All' && req.status !== filters.status) {
      return false;
    }
    if (filters.dateFilter) {
      const isoDate = req.createdAt.toISOString().slice(0, 10);
      if (isoDate !== filters.dateFilter) {
        return false;
      }
    }
    if (q) {
      const haystack = [
        req.requestId,
        req.fullName,
        req.contactNumber,
        req.country,
        req.platform,
        req.problemCategory,
        req.problemDescription,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}
