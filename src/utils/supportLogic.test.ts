import test from 'node:test';
import assert from 'node:assert/strict';
import { PLATFORMS } from '../data/platforms';
import {
  composeWhatsAppNumber,
  computeAdminStats,
  containsSensitiveCredentialHint,
  COUNTRY_DIAL_CODES,
  filterSupportRequests,
  generateReferenceId,
  isValidWhatsAppNumber,
  SCHEMA_LIMITS,
  validateCallbackRequest,
  validateSupportRequest,
  type SupportRequestRecord,
} from './supportLogic';

test('generateReferenceId produces valid VT and CB reference IDs matching blueprint pattern', () => {
  const vtId = generateReferenceId('VT', new Uint8Array([1, 2, 3, 4, 5, 6]));
  const cbId = generateReferenceId('CB', new Uint8Array([10, 11, 12, 13, 14, 15]));
  assert.match(vtId, SCHEMA_LIMITS.REQUEST_ID_PATTERN);
  assert.match(cbId, SCHEMA_LIMITS.CALLBACK_ID_PATTERN);
});

test('PLATFORMS lists Instagram first and includes Instagram Account Suspended option', () => {
  assert.equal(PLATFORMS[0].id, 'instagram');
  assert.equal(PLATFORMS[1].id, 'facebook');
  assert.ok(
    PLATFORMS[0].problems.some((p) => p.title === 'Instagram Account Suspended'),
    'Instagram should include Instagram Account Suspended category'
  );
});

test('validateSupportRequest rejects missing required fields and invalid WhatsApp number', () => {
  const errors = validateSupportRequest({
    fullName: 'A',
    contactNumber: '1234',
    country: '',
    platform: '',
    problemCategory: '',
    problemDescription: 'short',
    preferredContactMethod: '',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.contactNumber);
  assert.ok(errors.country);
  assert.ok(errors.platform);
  assert.ok(errors.problemCategory);
  assert.ok(errors.problemDescription);
  assert.ok(errors.preferredContactMethod);
});

test('validateSupportRequest passes with mandatory WhatsApp number and composeWhatsAppNumber', () => {
  assert.equal(isValidWhatsAppNumber('+8801700000000'), true);
  assert.equal(isValidWhatsAppNumber('12345'), false);
  assert.ok(COUNTRY_DIAL_CODES.some((c) => c.name === 'Bangladesh' && c.dialCode === '+880'));
  assert.equal(composeWhatsAppNumber('+880', '01712345678'), '+880 1712345678');
  assert.equal(composeWhatsAppNumber('+880', '+8801712345678'), '+8801712345678');

  const errors = validateSupportRequest({
    fullName: 'Arjun Mehta',
    contactNumber: composeWhatsAppNumber('+880', '1700000000'),
    country: 'Bangladesh',
    platform: 'Instagram',
    problemCategory: 'Instagram Account Suspended',
    problemDescription:
      'My creator Instagram account was suspended yesterday with a 180-day appeal prompt.',
    preferredContactMethod: 'WhatsApp',
  });
  assert.deepEqual(errors, {});
});

test('containsSensitiveCredentialHint detects password or OTP disclosures', () => {
  assert.equal(containsSensitiveCredentialHint('My password is secret123'), true);
  assert.equal(containsSensitiveCredentialHint('Here is my OTP: 482910'), true);
  assert.equal(
    containsSensitiveCredentialHint('My account was locked after changing phones last week.'),
    false
  );
});

test('validateCallbackRequest enforces required fields and valid WhatsApp/phone digits', () => {
  const bad = validateCallbackRequest({
    name: '',
    contactNumber: '123',
    preferredTime: '',
    shortMessage: 'Hi',
  });
  assert.ok(bad.name);
  assert.ok(bad.contactNumber);
  assert.ok(bad.preferredTime);
  assert.ok(bad.shortMessage);

  const good = validateCallbackRequest({
    name: 'Nadia Rahman',
    contactNumber: '+1 555 204 8810',
    preferredTime: 'Weekdays 3 PM - 6 PM',
    shortMessage: 'Need guidance on a suspended Instagram profile.',
  });
  assert.deepEqual(good, {});
});

test('computeAdminStats and filterSupportRequests calculate accurate dashboard totals', () => {
  const sample: SupportRequestRecord[] = [
    {
      id: 'VT-111111',
      requestId: 'VT-111111',
      fullName: 'Rafi Ahmed',
      contactNumber: '+8801900000001',
      country: 'Bangladesh',
      platform: 'Instagram',
      problemCategory: 'Instagram Account Suspended',
      problemDescription: 'Account suspended unexpectedly this morning.',
      preferredContactMethod: 'WhatsApp',
      status: 'New',
      internalNotes: '',
      createdAt: new Date('2026-12-01T10:00:00Z'),
      updatedAt: new Date('2026-12-01T10:00:00Z'),
    },
    {
      id: 'VT-222222',
      requestId: 'VT-222222',
      fullName: 'Maya Lin',
      contactNumber: '+1 415 555 0199',
      country: 'United States',
      platform: 'YouTube',
      problemCategory: 'AdSense Problems',
      problemDescription: 'PIN verification delayed in AdSense Step 2.',
      preferredContactMethod: 'Phone Call',
      status: 'Under Review',
      internalNotes: 'Checking AdSense status wording.',
      createdAt: new Date('2026-12-02T12:00:00Z'),
      updatedAt: new Date('2026-12-02T12:00:00Z'),
    },
    {
      id: 'VT-333333',
      requestId: 'VT-333333',
      fullName: 'Tariq Hasan',
      contactNumber: '+44 7700 900077',
      country: 'United Kingdom',
      platform: 'Instagram',
      problemCategory: 'Account Hacked',
      problemDescription: 'Username and email changed while traveling.',
      preferredContactMethod: 'WhatsApp',
      status: 'Resolved',
      internalNotes: 'Guided through selfie verification.',
      createdAt: new Date('2026-12-02T15:00:00Z'),
      updatedAt: new Date('2026-12-03T09:00:00Z'),
    },
  ];

  const stats = computeAdminStats(sample);
  assert.deepEqual(stats, {
    total: 3,
    newCount: 1,
    pendingCount: 2,
    resolvedCount: 1,
  });

  const filtered = filterSupportRequests(sample, {
    search: 'adsense',
    platform: 'YouTube',
    category: 'All',
    status: 'All',
    dateFilter: '2026-12-02',
  });
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].requestId, 'VT-222222');
});
