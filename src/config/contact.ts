/**
 * Centralized Contact & Social Media Configuration for Versee Tirtho.
 * Default values can also be overridden live via the backend Admin Catalog settings (`site_settings/contact`).
 */
export interface SiteContactConfig {
  WHATSAPP_NUMBER: string;
  PHONE_NUMBER: string;
  INSTAGRAM_URL: string;
  TIKTOK_URL: string;
  FACEBOOK_URL: string;
  YOUTUBE_URL: string;
  SNAPCHAT_URL: string;
}

export const CONTACT_CONFIG: SiteContactConfig = {
  WHATSAPP_NUMBER: '',
  PHONE_NUMBER: '',
  INSTAGRAM_URL: 'https://www.instagram.com/verseetirtho/',
  TIKTOK_URL: '',
  FACEBOOK_URL: '',
  YOUTUBE_URL: '',
  SNAPCHAT_URL: '',
};

export function hasConfiguredValue(value: string): boolean {
  return value.trim().length > 0;
}

export function buildWhatsAppHref(number: string): string | null {
  const digits = number.replace(/[^\d]/g, '');
  return digits.length >= 6 ? `https://wa.me/${digits}` : null;
}

export function buildTelHref(phone: string): string | null {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned.length >= 6 ? `tel:${cleaned}` : null;
}
