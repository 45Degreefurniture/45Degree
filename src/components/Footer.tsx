import {
  Clock,
  ExternalLink,
  Instagram,
  Facebook,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, SHOWROOM_INFO } from '../data/showroomData';

interface FooterProps {
  onBookVisit: () => void;
}

export function Footer({ onBookVisit }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#0F0E0D] text-[#E8DFD1] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#2E2A26]">
          {/* Brand Summary & Uploaded Company Logo */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-row items-start gap-5">
            <img
              src={SHOWROOM_INFO.logoPrimary}
              alt="45 Degree Furniture — The Art of Comfort"
              className="w-28 sm:w-32 shrink-0 border border-[#2E2A26] bg-[#141312] object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#F3EFE7] mb-1">
                {SHOWROOM_INFO.brandName}
              </h2>
              <p className="text-xs tracking-[0.14em] text-[#C8A878] mb-5">
                {SHOWROOM_INFO.tagline}
              </p>
              <button
                type="button"
                onClick={onBookVisit}
                className="px-5 py-2.5 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors duration-150 cursor-pointer"
              >
                Schedule Private Consultation
              </button>
            </div>
          </div>

          {/* Showroom Address & Map Link */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#C8A878] mb-4">
              Islamabad Showroom
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#F3EFE7] mb-4">
              <MapPin className="w-4 h-4 text-[#C8A878] mt-0.5 shrink-0" />
              <div>
                <p>{SHOWROOM_INFO.addressLine1}</p>
                <p className="text-[#B8B0A4]">{SHOWROOM_INFO.addressLine2}</p>
              </div>
            </div>
            <a
              href={SHOWROOM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8A878] hover:text-[#F3EFE7] transition-colors border-b border-[#C8A878]/50 pb-0.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#C8A878] mb-4">
              Opening Hours
            </h3>
            <div className="flex items-start gap-3 text-sm text-[#F3EFE7]">
              <Clock className="w-4 h-4 text-[#C8A878] mt-0.5 shrink-0" />
              <div className="space-y-1.5 tabular-nums">
                <p>{SHOWROOM_INFO.hoursStandard}</p>
                <p className="text-[#C8A878] font-medium">{SHOWROOM_INFO.hoursFriday}</p>
              </div>
            </div>
          </div>

          {/* Phone / WhatsApp & Social */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#C8A878] mb-4">
              Direct Concierge
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="flex items-center gap-2.5 text-[#F3EFE7] hover:text-[#C8A878] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C8A878] shrink-0" />
                <span>{SHOWROOM_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum 45 Degree, I would like to speak with a showroom consultant.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F3EFE7] hover:text-[#C8A878] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8A878] shrink-0" />
                <span>WhatsApp Showroom</span>
              </a>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="45 Degree on Instagram"
                className="w-10 h-10 border border-[#2E2A26] hover:border-[#C8A878] flex items-center justify-center text-[#E8DFD1] hover:text-[#C8A878] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="45 Degree on Facebook"
                className="w-10 h-10 border border-[#2E2A26] hover:border-[#C8A878] flex items-center justify-center text-[#E8DFD1] hover:text-[#C8A878] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Assalam-o-Alaikum 45 Degree!')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-10 h-10 border border-[#2E2A26] hover:border-[#C8A878] flex items-center justify-center text-[#E8DFD1] hover:text-[#C8A878] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C847A]">
          <p>
            &copy; {new Date().getFullYear()} {SHOWROOM_INFO.fullBrandName} ·{' '}
            {SHOWROOM_INFO.website}
          </p>
          <p>{SHOWROOM_INFO.city}, {SHOWROOM_INFO.country}</p>
        </div>
      </div>
    </footer>
  );
}
