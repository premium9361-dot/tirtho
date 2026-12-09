export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Service' | 'Security' | 'Process';
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What types of social media problems can I submit?',
    category: 'Service',
    answer:
      'You can submit requests covering disabled or suspended accounts, suspected account takeovers, login and two-factor authentication lockouts, Page or Ad account restrictions, monetization reviews, copyright or Content ID disputes, and visibility issues.',
  },
  {
    id: 'faq-2',
    question: 'Which platforms are supported?',
    category: 'Service',
    answer:
      'Versee Tirtho currently provides dedicated problem centers and personalized guidance for five major platforms: Facebook, Instagram, TikTok, YouTube, and Snapchat.',
  },
  {
    id: 'faq-3',
    question: 'How do I submit a support request?',
    category: 'Process',
    answer:
      'Select your platform from the Platforms section, choose the specific problem category you are facing, describe your situation without sharing sensitive credentials, provide your contact information and preferred contact method, and submit to receive your unique reference ID.',
  },
  {
    id: 'faq-4',
    question: 'How will I be contacted?',
    category: 'Process',
    answer:
      'During the support request flow, you choose your preferred contact method—Phone Call, WhatsApp, or Email. Our team reviews your submission and reaches out through your selected channel.',
  },
  {
    id: 'faq-5',
    question: 'Is this an official Meta or TikTok support service?',
    category: 'Service',
    answer:
      'No. Versee Tirtho is an independent digital guidance service and is not affiliated with, endorsed by, or officially supported by Meta (Facebook/Instagram), TikTok, Google/YouTube, or Snap Inc.',
  },
  {
    id: 'faq-6',
    question: 'Can you guarantee account recovery?',
    category: 'Service',
    answer:
      'No. Final decisions regarding account reinstatement, monetization approval, verification badges, or policy appeals rest solely with the respective social media platform. We provide structured guidance to help you understand your options and navigate official workflows.',
  },
  {
    id: 'faq-7',
    question: 'Is my personal information secure?',
    category: 'Security',
    answer:
      'Yes. Request records are stored in a protected database accessible only to authorized administrators, never visible to other public visitors. We also strictly instruct you never to share passwords, OTP codes, recovery codes, or login tokens.',
  },
  {
    id: 'faq-8',
    question: 'Can I request help with a restricted account?',
    category: 'Service',
    answer:
      'Yes. Whether your profile, creator Page, Business Manager, LIVE access, or ad account has been restricted, select the matching category under your platform and share the context of the restriction so we can review it with you.',
  },
  {
    id: 'faq-9',
    question: 'How can I follow up on my request?',
    category: 'Process',
    answer:
      'Keep your unique Reference ID (for example, VT-8K4M2P) shown after submitting your request. When following up via our Contact page or callback form, include your Reference ID so we can locate your case promptly.',
  },
];
