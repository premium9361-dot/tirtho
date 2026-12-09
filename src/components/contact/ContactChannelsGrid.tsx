import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppHref, hasConfiguredValue } from '../../config/contact';
import { useCatalog } from '../../context/CatalogContext';
import { InstagramIcon, WhatsAppIcon } from '../icons/PlatformIcons';

export function ContactChannelsGrid() {
  const { contact } = useCatalog();
  const whatsappHref = buildWhatsAppHref(contact.WHATSAPP_NUMBER);
  const hasInstagram = hasConfiguredValue(contact.INSTAGRAM_URL);

  const cardClassName =
    'group vt-panel-interactive cursor-pointer overflow-hidden rounded-2xl p-6 flex flex-col justify-between min-h-[215px] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#287BFF]';

  const whatsappContent = (
    <>
      <div className="vt-torn-corner-blue" aria-hidden="true" />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#25D366]/40 bg-[#050806]/90 p-1 shadow-[0_0_22px_rgba(37,211,102,0.22)] transition-transform duration-300 group-hover:scale-105">
            <WhatsAppIcon className="w-10 h-10 vt-icon-loop" />
          </span>
          <span className="text-xs font-medium tracking-wide text-[#A5A5A5]">Direct Chat</span>
        </div>
        <h3 className="mt-5 text-lg font-bold text-white">WhatsApp</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#A5A5A5]">
          {whatsappHref
            ? 'Tap anywhere on this card to message Versee Tirtho directly on WhatsApp.'
            : 'Tap anywhere here to share your active WhatsApp number for fast personal follow-up.'}
        </p>
      </div>
      <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] group-hover:text-white transition-colors">
          <span>{whatsappHref ? 'Message on WhatsApp' : 'Request WhatsApp follow-up'}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </>
  );

  const instagramContent = (
    <>
      <div className="vt-torn-corner" aria-hidden="true" />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E1306C]/40 bg-[#07050A]/90 p-1 shadow-[0_0_22px_rgba(221,42,123,0.22)] transition-transform duration-300 group-hover:scale-105">
            <InstagramIcon className="w-10 h-10 vt-icon-loop vt-icon-loop-delay-1" />
          </span>
          <span className="text-xs font-medium tracking-wide text-[#A5A5A5]">@verseetirtho</span>
        </div>
        <h3 className="mt-5 text-lg font-bold text-white">Instagram</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#A5A5A5]">
          Follow Versee Tirtho directly on Instagram for creator content, platform alerts, and
          updates.
        </p>
      </div>
      <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5E99] group-hover:text-white transition-colors">
          <span>{hasInstagram ? 'Open @verseetirtho' : 'Explore Instagram Solutions'}</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </>
  );

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Whole-card clickable WhatsApp option */}
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open WhatsApp direct chat"
          className={cardClassName}
        >
          {whatsappContent}
        </a>
      ) : (
        <Link
          to="/support"
          aria-label="Request WhatsApp follow-up"
          className={cardClassName}
        >
          {whatsappContent}
        </Link>
      )}

      {/* Whole-card clickable Instagram option */}
      {hasInstagram ? (
        <a
          href={contact.INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Versee Tirtho on Instagram"
          className={cardClassName}
        >
          {instagramContent}
        </a>
      ) : (
        <Link
          to="/platforms/instagram"
          aria-label="Explore Instagram Solutions"
          className={cardClassName}
        >
          {instagramContent}
        </Link>
      )}
    </div>
  );
}
