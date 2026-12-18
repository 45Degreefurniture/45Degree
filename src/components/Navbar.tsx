import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/showroomData';

interface NavbarProps {
  onBookVisit: () => void;
}

const NAV_LINKS = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Collection', href: '#collection' },
  { label: 'Gallery', href: '#homes' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookVisit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#141312]/90 backdrop-blur-md border-b border-[#2E2A26]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#"
          className="inline-flex items-center gap-3 font-serif text-2xl font-semibold tracking-tight text-[#F3EFE7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A878]"
        >
          <img
            src={SHOWROOM_INFO.logoEmblem}
            alt="45 Degree emblem"
            className="w-9 h-9 object-cover object-[72%_78%] border border-[#2E2A26] bg-[#141312] shrink-0"
          />
          <span>{SHOWROOM_INFO.brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8B0A4]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 hover:text-[#F3EFE7] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A878]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#C8A878] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookVisit}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A878]"
          >
            Book a Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F3EFE7] hover:bg-[#24211E] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2E2A26] bg-[#141312] px-5 py-5 space-y-3 animate-modal-enter">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-base font-medium text-[#F3EFE7] border-b border-[#24211E] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookVisit();
            }}
            className="w-full py-3 px-5 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
          >
            Book a Showroom Visit
          </button>
        </div>
      )}
    </header>
  );
}
