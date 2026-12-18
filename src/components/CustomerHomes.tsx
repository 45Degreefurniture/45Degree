import { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/showroomData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export function CustomerHomes() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section id="homes" className="py-16 sm:py-24 bg-[#141312] border-b border-[#2E2A26]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C8A878] mb-2">
              Interior Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#F3EFE7] text-balance">
              Showroom Gallery
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 70}>
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="group relative w-full h-full flex flex-col text-left bg-[#1C1A18] border border-[#2E2A26] hover:border-[#C8A878]/70 transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A878]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24211E]">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      item.imagePosition || 'object-center'
                    }`}
                  />
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-[#141312]/85 border border-[#C8A878]/40 text-[#F3EFE7] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4 text-[#C8A878]" />
                  </div>
                </div>

                <div className="relative p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-[#C8A878] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                  <h3 className="font-serif text-2xl font-medium text-[#F3EFE7]">{item.title}</h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0C0B0A]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="animate-modal-enter bg-[#1C1A18] border border-[#2E2A26] max-w-3xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#24211E]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close gallery preview"
                className="absolute top-4 right-4 w-10 h-10 bg-[#141312] border border-[#2E2A26] text-[#F3EFE7] hover:border-[#C8A878] hover:text-[#C8A878] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F3EFE7]">
                {activeItem.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
