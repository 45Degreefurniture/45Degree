import { useState } from 'react';
import { CustomerHomes } from './components/CustomerHomes';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { VisitBookingModal } from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProductCollection } from './components/ProductCollection';
import { RoomGrid } from './components/RoomGrid';
import { RoomCategory } from './data/showroomData';

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | 'All'>('All');
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRoomSelect = (room: RoomCategory) => {
    setSelectedRoom(room);
    scrollToCollection();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#141312] text-[#F3EFE7]">
      <Navbar onBookVisit={() => setVisitModalOpen(true)} />

      <main className="flex-1">
        <Hero
          onExploreCollection={scrollToCollection}
          onBookVisit={() => setVisitModalOpen(true)}
        />

        <RoomGrid onSelectRoom={handleRoomSelect} />

        <ProductCollection selectedRoom={selectedRoom} onSelectRoom={setSelectedRoom} />

        <CustomerHomes />
      </main>

      <Footer onBookVisit={() => setVisitModalOpen(true)} />

      <VisitBookingModal isOpen={visitModalOpen} onClose={() => setVisitModalOpen(false)} />
    </div>
  );
}
