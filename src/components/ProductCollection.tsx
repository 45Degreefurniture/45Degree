import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  FEATURED_PRODUCTS,
  RoomCategory,
} from '../data/showroomData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ProductCollectionProps {
  selectedRoom: RoomCategory | 'All';
  onSelectRoom: (room: RoomCategory | 'All') => void;
}

const FILTER_OPTIONS: Array<{ label: string; value: RoomCategory | 'All' }> = [
  { label: 'All Pieces', value: 'All' },
  { label: 'Living Room', value: 'Living Room' },
  { label: 'Bedroom', value: 'Bedroom' },
  { label: 'Dining Room', value: 'Dining Room' },
  { label: 'Office', value: 'Office' },
];

export function ProductCollection({
  selectedRoom,
  onSelectRoom,
}: ProductCollectionProps) {
  const filteredProducts =
    selectedRoom === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.category === selectedRoom);

  return (
    <section id="collection" className="py-16 sm:py-24 bg-[#181614] border-b border-[#2E2A26]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C8A878] mb-2">
                Showroom Collection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#F3EFE7] text-balance">
                Featured Furniture
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter collection by room"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141312] border border-[#2E2A26] self-start lg:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = selectedRoom === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectRoom(option.value)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8A878] ${
                      isActive
                        ? 'bg-[#C8A878] text-[#141312]'
                        : 'text-[#B8B0A4] hover:text-[#F3EFE7]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {filteredProducts.map((product, index) => {
            const whatsappMessage = `Assalam-o-Alaikum 45 Degree, I would like to inquire about the ${product.name}.`;

            return (
              <Reveal key={product.id} delayMs={index * 65}>
                <article className="group relative h-full flex flex-col bg-[#1C1A18] border border-[#2E2A26] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A878]/70">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#24211E]">
                    <ResilientImage
                      src={product.image}
                      alt={product.alt}
                      fallbackTitle={product.name}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                        product.imagePosition || 'object-center'
                      }`}
                    />
                  </div>

                  <div className="relative flex-1 flex items-center justify-between gap-4 p-6">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-[#C8A878] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                    />

                    <h3 className="font-serif text-2xl font-medium text-[#F3EFE7]">
                      {product.name}
                    </h3>

                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Inquire on WhatsApp about ${product.name}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#141312] bg-[#C8A878] hover:bg-[#F3EFE7] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A878]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>Inquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
