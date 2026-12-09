export type BuiltInPlatformId = 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'snapchat';
export type PlatformId = BuiltInPlatformId | (string & {});
export type PlatformName = string;

export interface PlatformProblem {
  id: string;
  title: string;
  summary: string;
  preparationTip: string;
}

export interface PlatformConfig {
  id: PlatformId;
  name: PlatformName;
  tagline: string;
  description: string;
  accentColor: string;
  glowRgba: string;
  helpScope: string;
  iconKey: string;
  sortOrder: number;
  active: boolean;
  problems: PlatformProblem[];
}

export const PLATFORMS: PlatformConfig[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    tagline: 'Suspended Accounts, Security & Creator Reach',
    description:
      'Priority guidance for suspended or disabled accounts, hacked takeovers, 2FA lockouts, impersonation, and reach drops.',
    accentColor: '#E1306C',
    glowRgba: 'rgba(225, 48, 108, 0.28)',
    helpScope:
      'Covers Instagram account suspensions, 180-day appeal reviews, Meta Verified checkpoints, and creator recovery flows.',
    iconKey: 'instagram',
    sortOrder: 0,
    active: true,
    problems: [
      {
        id: 'ig-account-suspended',
        title: 'Instagram Account Suspended',
        summary: 'Account suspended notice, 180-day disagreement countdown, or sudden suspension during security checks.',
        preparationTip: 'Note the exact suspension date, countdown window, and whether a selfie or ID appeal screen appears.',
      },
      {
        id: 'ig-account-disabled',
        title: 'Account Disabled',
        summary: 'Account permanently or temporarily disabled with a prompt to appeal or confirm your identity.',
        preparationTip: 'Note the exact reason or policy notice shown when you try to sign in.',
      },
      {
        id: 'ig-account-hacked',
        title: 'Account Hacked',
        summary: 'Handle, email, or phone changed without permission, or unauthorized posts appearing.',
        preparationTip: 'Record your original @username and when you last had normal access.',
      },
      {
        id: 'ig-unable-login',
        title: 'Unable to Log In',
        summary: 'Sign-in errors, blank challenge screens, or account not found messages.',
        preparationTip: 'Mention whether you log in via username, email, phone, or linked Facebook.',
      },
      {
        id: 'ig-password-recovery',
        title: 'Password Recovery',
        summary: 'Reset links not arriving, expired links, or conflicting linked Meta accounts.',
        preparationTip: 'Let us know which email or phone number was originally linked (never share passwords).',
      },
      {
        id: 'ig-suspicious-login',
        title: 'Suspicious Login Activity',
        summary: 'Repeated security alerts, unrecognized locations, or temporary account lock loops.',
        preparationTip: 'Describe any recent login alerts or security notices you received.',
      },
      {
        id: 'ig-two-factor',
        title: 'Two-Factor Authentication Issues',
        summary: 'Authenticator app mismatch, missing SMS codes, or lost backup access.',
        preparationTip: 'Note if you still have access to a trusted device or selfie verification prompt.',
      },
      {
        id: 'ig-account-recovery',
        title: 'Account Recovery',
        summary: 'Structured guidance through official Instagram recovery and video-selfie flows.',
        preparationTip: 'Confirm whether your profile contains photos of you for official identity checks.',
      },
      {
        id: 'ig-impersonation',
        title: 'Impersonation Issues',
        summary: 'Fake profiles copying your name, photos, or brand identity to mislead followers.',
        preparationTip: 'Include the impersonating handle or context of how the fake account operates.',
      },
      {
        id: 'ig-verification',
        title: 'Verification Guidance',
        summary: 'Understanding eligibility, Meta Verified hurdles, and badge review rejections.',
        preparationTip: 'Describe where your verification application paused or was declined.',
      },
      {
        id: 'ig-reach-visibility',
        title: 'Reach and Visibility Issues',
        summary: 'Sudden Account Status flags, Explore/Reels recommendation limits, or reduced reach.',
        preparationTip: 'Check Settings > Account Status and note any non-recommendable content alerts.',
      },
      {
        id: 'ig-monetization',
        title: 'Monetization Problems',
        summary: 'Subscriptions, Gifts, Badges, or payout onboarding and tax verification delays.',
        preparationTip: 'Mention which monetization feature is restricted in your Professional Dashboard.',
      },
      {
        id: 'ig-copyright',
        title: 'Copyright Issues',
        summary: 'Music licensing blocks, DMCA takedowns, or mistaken intellectual property removals.',
        preparationTip: 'Note the date of the removal notice and whether a counter-notice option appears.',
      },
      {
        id: 'ig-other',
        title: 'Other Instagram Problems',
        summary: 'Feature bugs, DM limits, shadow restrictions, or any uncategorized Instagram issue.',
        preparationTip: 'Share as much context as possible so we can guide your next steps.',
      },
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    tagline: 'Profiles, Pages, Business & Ad Accounts',
    description:
      'Guidance for disabled profiles, hacked access, Page restrictions, verification steps, and ad account issues.',
    accentColor: '#1877F2',
    glowRgba: 'rgba(24, 119, 242, 0.28)',
    helpScope:
      'Covers personal profiles, creator Pages, Business Manager permissions, and advertising policy reviews.',
    iconKey: 'facebook',
    sortOrder: 1,
    active: true,
    problems: [
      {
        id: 'fb-account-disabled',
        title: 'Account Disabled or Suspended',
        summary: 'Profile disabled, suspended, or awaiting a policy or identity appeal review.',
        preparationTip: 'Note the exact message shown on your login screen and when the suspension occurred.',
      },
      {
        id: 'fb-account-hacked',
        title: 'Account Hacked',
        summary: 'Unauthorized changes to email, phone number, profile name, or unrecognized activity.',
        preparationTip: 'Describe what changed and whether you still have access to your original email.',
      },
      {
        id: 'fb-login-problems',
        title: 'Login Problems',
        summary: 'Unable to sign in due to locked sessions, unrecognized devices, or looping screens.',
        preparationTip: 'Share which device and browser or app version you usually sign in from.',
      },
      {
        id: 'fb-password-recovery',
        title: 'Password Recovery Guidance',
        summary: 'Guidance on navigating official Meta recovery paths when reset emails or codes fail.',
        preparationTip: 'Never include your old password—only note which recovery options are still reachable.',
      },
      {
        id: 'fb-two-factor',
        title: 'Two-Factor Authentication Issues',
        summary: 'Lost access to authenticator apps, SMS delivery failures, or stuck 2FA prompts.',
        preparationTip: 'Mention whether you use SMS, an authenticator app, or another logged-in device.',
      },
      {
        id: 'fb-identity-verification',
        title: 'Identity Verification Problems',
        summary: 'ID confirmation rejections, unclear document errors, or pending identity checkpoints.',
        preparationTip: 'Share the checkpoint prompt wording without uploading sensitive ID images here.',
      },
      {
        id: 'fb-page-restricted',
        title: 'Page Restricted',
        summary: 'Publishing, boosting, or reach restrictions placed on a Facebook Page.',
        preparationTip: 'Note any recent Page Quality notices or policy alerts visible in your dashboard.',
      },
      {
        id: 'fb-page-unpublished',
        title: 'Page Unpublished',
        summary: 'Page unexpectedly hidden from public view or flagged for an appeal.',
        preparationTip: 'Include your Page name and whether an appeal option is currently visible.',
      },
      {
        id: 'fb-page-access',
        title: 'Page Access Problems',
        summary: 'Lost admin permissions, Business Portfolio conflicts, or missing Page role transfers.',
        preparationTip: 'Describe who currently holds Full Control or Partial Access on the Page.',
      },
      {
        id: 'fb-ads-restricted',
        title: 'Facebook Ads Account Restricted',
        summary: 'Ad account disabled or restricted from running campaigns in Meta Ads Manager.',
        preparationTip: 'Note whether the restriction affects the personal profile, ad account, or Business Portfolio.',
      },
      {
        id: 'fb-ad-payments',
        title: 'Advertising Payment Issues',
        summary: 'Failed billing thresholds, unsettled balances, or payment method verification holds.',
        preparationTip: 'Describe the billing error message without sharing card numbers.',
      },
      {
        id: 'fb-monetization',
        title: 'Monetization Problems',
        summary: 'In-stream ads, Stars, Reels bonus eligibility, or payout account review holds.',
        preparationTip: 'Specify which monetization tool is paused or flagged in Professional Dashboard.',
      },
      {
        id: 'fb-copyright',
        title: 'Copyright and Content Issues',
        summary: 'Content takedowns, rights manager claims, or disputed audio/video strikes.',
        preparationTip: 'Mention whether the report came from an automated claim or manual rights holder.',
      },
      {
        id: 'fb-other',
        title: 'Other Facebook Problems',
        summary: 'Any other technical glitch, privacy concern, or account challenge on Facebook.',
        preparationTip: 'Provide a clear timeline of what happened before the issue started.',
      },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    tagline: 'Creator Accounts, LIVE & Rewards',
    description:
      'Navigate banned or suspended profiles, removed videos, LIVE access blocks, and Creator Rewards problems.',
    accentColor: '#25F4EE',
    glowRgba: 'rgba(37, 244, 238, 0.25)',
    helpScope:
      'Covers personal and creator TikTok accounts, strike appeals, LIVE Studio access, and Creator Rewards.',
    iconKey: 'tiktok',
    sortOrder: 2,
    active: true,
    problems: [
      {
        id: 'tt-account-banned',
        title: 'Account Banned',
        summary: 'Permanent ban notice due to cumulative strikes or critical policy flags.',
        preparationTip: 'Include whether the appeal button is still available in your login prompt.',
      },
      {
        id: 'tt-account-suspended',
        title: 'Account Suspended',
        summary: 'Temporary suspension, age-verification lock, or restricted posting privileges.',
        preparationTip: 'Note the suspension duration or reason displayed in your inbox notifications.',
      },
      {
        id: 'tt-login-issues',
        title: 'Login Issues',
        summary: 'Third-party sign-in mismatches (Google/Apple/Phone) or missing verification codes.',
        preparationTip: 'Specify how you originally created the account (phone, email, or social login).',
      },
      {
        id: 'tt-hacked-account',
        title: 'Hacked Account',
        summary: 'Unauthorized access, changed username/email, or unknown videos posted.',
        preparationTip: 'Share your original @username and approximate date of the takeover.',
      },
      {
        id: 'tt-video-removed',
        title: 'Video Removed',
        summary: 'Specific uploads muted, taken down, or marked ineligible for the For You feed.',
        preparationTip: 'Mention the content type and the specific guideline reason cited.',
      },
      {
        id: 'tt-community-guidelines',
        title: 'Community Guidelines Issues',
        summary: 'Account warning points, repeated strikes, or misunderstood policy violations.',
        preparationTip: 'Note your current account standing under Account Check or System Notifications.',
      },
      {
        id: 'tt-live-access',
        title: 'LIVE Access Problems',
        summary: 'Missing LIVE button, revoked LIVE privileges, or LIVE Studio approval issues.',
        preparationTip: 'Confirm whether your account meets age and follower requirements or received a LIVE ban.',
      },
      {
        id: 'tt-monetization',
        title: 'Monetization Issues',
        summary: 'LIVE Gifts, Series, or TikTok Shop creator payout and eligibility holds.',
        preparationTip: 'Describe the region and monetization program affected.',
      },
      {
        id: 'tt-creator-rewards',
        title: 'Creator Rewards Issues',
        summary: 'Creator Rewards Program disqualifications, uncounted views, or security flags.',
        preparationTip: 'Note the disqualification reason shown inside the Creator Rewards dashboard.',
      },
      {
        id: 'tt-verification',
        title: 'Account Verification',
        summary: 'Guidance on verified badge requirements, press criteria, and review preparation.',
        preparationTip: 'Share whether you are applying as an individual creator, public figure, or brand.',
      },
      {
        id: 'tt-other',
        title: 'Other TikTok Problems',
        summary: 'Any other TikTok technical error, region issue, or creator support challenge.',
        preparationTip: 'Outline what steps you have already tried inside the TikTok app.',
      },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    tagline: 'Channels, Monetization & AdSense',
    description:
      'Guidance for channel suspensions, YPP monetization reviews, copyright strikes, Content ID, and AdSense.',
    accentColor: '#FF0000',
    glowRgba: 'rgba(255, 0, 0, 0.25)',
    helpScope:
      'Covers personal & Brand Account YouTube channels, Studio monetization, Content ID, and Google AdSense linking.',
    iconKey: 'youtube',
    sortOrder: 3,
    active: true,
    problems: [
      {
        id: 'yt-channel-suspended',
        title: 'Channel Suspended',
        summary: 'Temporary channel suspension or upload freeze following guideline alerts.',
        preparationTip: 'Keep your channel URL or @handle ready and note the email notification date.',
      },
      {
        id: 'yt-channel-termination',
        title: 'Channel Termination',
        summary: 'Channel removed for spam, circumvention, or Community Guidelines decisions.',
        preparationTip: 'Describe the stated policy reason from the termination email without guessing.',
      },
      {
        id: 'yt-monetization-disabled',
        title: 'Monetization Disabled',
        summary: 'Channel demonetized for reused content, repetitious content, or invalid traffic.',
        preparationTip: 'Share the exact reason listed in YouTube Studio > Earn.',
      },
      {
        id: 'yt-ypp-issues',
        title: 'YouTube Partner Program Issues',
        summary: 'Stuck YPP review steps, rejected applications, or eligibility threshold discrepancies.',
        preparationTip: 'Specify which YPP onboarding step (Step 1, 2, or 3) is currently stalled.',
      },
      {
        id: 'yt-copyright-strike',
        title: 'Copyright Strike',
        summary: 'Active DMCA takedown strike, retraction guidance, or counter-notification questions.',
        preparationTip: 'Note how many active strikes are on the channel and who issued the notice.',
      },
      {
        id: 'yt-content-id',
        title: 'Content ID Issues',
        summary: 'Audio or visual Content ID claims affecting revenue sharing or video availability.',
        preparationTip: 'Describe whether you own licenses for the claimed music or footage.',
      },
      {
        id: 'yt-adsense',
        title: 'AdSense Problems',
        summary: 'PIN verification delays, duplicate AdSense errors, identity checks, or payout holds.',
        preparationTip: 'Mention the exact AdSense error status shown in Step 2 of YouTube Studio.',
      },
      {
        id: 'yt-login-recovery',
        title: 'Login and Account Recovery',
        summary: 'Lost Google Account access, suspicious activity, or hijacked channel recovery.',
        preparationTip: 'Note whether your channel is under a personal Google Account or a Brand Account.',
      },
      {
        id: 'yt-channel-access',
        title: 'Channel Access Problems',
        summary: 'Brand Account owner permissions, missing manager invites, or transfer locks.',
        preparationTip: 'Describe who holds Primary Owner permissions and what role change is blocked.',
      },
      {
        id: 'yt-video-visibility',
        title: 'Video Visibility Issues',
        summary: 'Videos limited to restricted mode, age-gated, stuck processing, or unlisted holds.',
        preparationTip: 'Mention whether the restriction applies to a single upload or across multiple videos.',
      },
      {
        id: 'yt-other',
        title: 'Other YouTube Problems',
        summary: 'Handle changes, Shorts feed glitches, or any other YouTube Studio challenge.',
        preparationTip: 'Provide clear context and any reference details from YouTube Studio.',
      },
    ],
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    tagline: 'Account Locks, Recovery & Access',
    description:
      'Clear next steps for temporary or permanent account locks, hacked Snapchats, and login recovery.',
    accentColor: '#FFFC00',
    glowRgba: 'rgba(255, 252, 0, 0.22)',
    helpScope:
      'Covers Snapchat account locks, compromised sign-ins, device-level blocks, and official support escalation.',
    iconKey: 'snapchat',
    sortOrder: 4,
    active: true,
    problems: [
      {
        id: 'sc-account-locked',
        title: 'Account Locked',
        summary: 'General account lock screen preventing sign-in or Snap access.',
        preparationTip: 'Note the exact lock message and error code displayed by Snapchat.',
      },
      {
        id: 'sc-account-hacked',
        title: 'Account Hacked',
        summary: 'Unfamiliar login alerts, changed email/phone, or friends receiving spam Snaps.',
        preparationTip: 'Include your Snapchat username and when the unauthorized activity began.',
      },
      {
        id: 'sc-login-issues',
        title: 'Login Issues',
        summary: 'Error codes (such as SS06/C04), connection errors, or device login blocks.',
        preparationTip: 'Mention the exact error code if one appears on the login screen.',
      },
      {
        id: 'sc-password-recovery',
        title: 'Password Recovery',
        summary: 'Guidance on resetting access when linked phone numbers or emails are outdated.',
        preparationTip: 'Never share passwords; only note whether your email or phone is still active.',
      },
      {
        id: 'sc-temporary-lock',
        title: 'Temporary Lock',
        summary: 'Account temporarily locked due to third-party apps, VPNs, or suspicious sign-ins.',
        preparationTip: 'Note how long the lock has lasted and whether you use any third-party plugins.',
      },
      {
        id: 'sc-permanent-lock',
        title: 'Permanent Lock',
        summary: 'Permanent lock notices and guidance on navigating official Snapchat appeals.',
        preparationTip: 'Share the wording of the lock notice and whether an appeal option appeared.',
      },
      {
        id: 'sc-verification',
        title: 'Verification Issues',
        summary: 'SMS/email verification codes not arriving or 2FA recovery code loss.',
        preparationTip: 'Confirm your country code and whether your carrier blocks automated shortcodes.',
      },
      {
        id: 'sc-support-issues',
        title: 'Snapchat Support Issues',
        summary: 'Unanswered support tickets, automated loops, or unclear ticket follow-up steps.',
        preparationTip: 'Summarize what responses you received from Snapchat Support so far.',
      },
      {
        id: 'sc-other',
        title: 'Other Snapchat Problems',
        summary: 'Memories sync glitches, Snap Map issues, or any other Snapchat account concern.',
        preparationTip: 'Tell us what happened and which device (iOS/Android) you are using.',
      },
    ],
  },
];

export function getPlatformById(
  id: string | undefined,
  platforms: PlatformConfig[] = PLATFORMS
): PlatformConfig | undefined {
  if (!id) return undefined;
  return platforms.find((p) => p.id.toLowerCase() === id.toLowerCase());
}

export function getPlatformByName(
  name: string | undefined,
  platforms: PlatformConfig[] = PLATFORMS
): PlatformConfig | undefined {
  if (!name) return undefined;
  return platforms.find((p) => p.name.toLowerCase() === name.toLowerCase());
}
