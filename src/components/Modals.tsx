import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, SHOWROOM_INFO } from '../data/showroomData';

interface VisitBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VisitBookingModal({ isOpen, onClose }: VisitBookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-22');
  const [timeSlot, setTimeSlot] = useState('4:00 PM');
  const [roomInterest, setRoomInterest] = useState('Living Room');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappBookingUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum 45 Degree, I would like to book a showroom visit at Shop #58, Golra Road.\nName: ${
      name || 'Guest'
    }\nPhone: ${phone || 'N/A'}\nDate: ${date} at ${timeSlot}\nInterest: ${roomInterest}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-modal-title"
      className="fixed inset-0 z-50 bg-[#0C0B0A]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter bg-[#1C1A18] border border-[#2E2A26] max-w-lg w-full p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#B8B0A4] hover:text-[#F3EFE7] hover:bg-[#24211E] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="w-10 h-10 text-[#C8A878] mx-auto mb-4" strokeWidth={1.5} />
            <h3 id="visit-modal-title" className="font-serif text-3xl text-[#F3EFE7] mb-2">
              Visit Request Received
            </h3>
            <p className="text-sm text-[#B8B0A4] leading-relaxed mb-6">
              Thank you, {name}. Our 45 Degree showroom consultant at Golra Road has reserved{' '}
              <span className="font-medium text-[#F3EFE7]">
                {date} at {timeSlot}
              </span>{' '}
              for your {roomInterest} consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 text-sm font-medium text-[#F3EFE7] bg-[#24211E] hover:bg-[#2E2A26] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-xs font-medium tracking-[0.14em] text-[#C8A878] mb-2">
              Private Consultation
            </p>
            <h3 id="visit-modal-title" className="font-serif text-3xl text-[#F3EFE7] mb-2">
              Book a Showroom Visit
            </h3>
            <p className="text-sm text-[#B8B0A4] mb-2 flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C8A878] mt-0.5 shrink-0" />
              <span>
                {SHOWROOM_INFO.addressLine1}, {SHOWROOM_INFO.addressLine2}
              </span>
            </p>
            <p className="text-xs text-[#B8B0A4] mb-6 tabular-nums">
              {SHOWROOM_INFO.hoursStandard} · {SHOWROOM_INFO.hoursFriday}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-name" className="block text-xs font-medium text-[#F3EFE7] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] placeholder:text-[#6E675F] focus:outline-none focus:border-[#C8A878]"
                  />
                </div>
                <div>
                  <label htmlFor="visit-phone" className="block text-xs font-medium text-[#F3EFE7] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0331 2777017"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] placeholder:text-[#6E675F] tabular-nums focus:outline-none focus:border-[#C8A878]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-date" className="block text-xs font-medium text-[#F3EFE7] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] tabular-nums focus:outline-none focus:border-[#C8A878]"
                  />
                </div>
                <div>
                  <label htmlFor="visit-time" className="block text-xs font-medium text-[#F3EFE7] mb-1.5">
                    Time Slot
                  </label>
                  <select
                    id="visit-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] focus:outline-none focus:border-[#C8A878]"
                  >
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="2:30 PM">2:30 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="6:30 PM">6:30 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="visit-room" className="block text-xs font-medium text-[#F3EFE7] mb-1.5">
                  Primary Area of Interest
                </label>
                <select
                  id="visit-room"
                  value={roomInterest}
                  onChange={(e) => setRoomInterest(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] focus:outline-none focus:border-[#C8A878]"
                >
                  <option value="Living Room">Living Room Collection</option>
                  <option value="Bedroom">Bedroom Suite</option>
                  <option value="Dining Room">Dining Room</option>
                  <option value="Office Furniture">Executive Office Furniture</option>
                  <option value="Full Home">Full Residence Furnishing</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Showroom Appointment</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
