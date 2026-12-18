import { ArrowUpRight } from 'lucide-react';
import { ROOM_CATEGORIES, RoomCategory } from '../data/showroomData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface RoomGridProps {
  onSelectRoom: (room: RoomCategory) => void;
}

export function RoomGrid({ onSelectRoom }: RoomGridProps) {
  return (
    <section id="rooms" className="py-16 sm:py-24 bg-[#141312] border-b border-[#2E2A26]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <p className="text-xs font-medium tracking-[0.16em] text-[#C8A878] mb-2">
              Curated Interiors
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-[#F3EFE7] text-balance">
              Shop by Room
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {ROOM_CATEGORIES.map((room, index) => (
            <Reveal key={room.id} delayMs={index * 70}>
              <button
                type="button"
                onClick={() => onSelectRoom(room.id)}
                className="group relative w-full h-full flex flex-col text-left bg-[#1C1A18] border border-[#2E2A26] hover:border-[#C8A878]/70 transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A878]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#24211E]">
                  <ResilientImage
                    src={room.image}
                    alt={room.alt}
                    fallbackTitle={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="relative p-5 sm:p-6 flex items-center justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-[#C8A878] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />
                  <h3 className="font-serif text-2xl font-medium text-[#F3EFE7]">
                    {room.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#C8A878] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
