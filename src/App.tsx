import { useEffect, useMemo, useState } from 'react';
import {
  getDefaultDates,
  ReservationPass,
  ROOMS,
  RoomType,
  STAY_CATEGORIES,
  StayCategory,
  TOUR_SPACES,
} from './data/suites';
import { AmbientGoldDust } from './components/AmbientGoldDust';
import { GlobalInteractionEffects } from './components/GlobalInteractionEffects';
import { HeroBookingBar } from './components/HeroBookingBar';
import { HospitalitySections } from './components/HospitalitySections';
import { Navbar } from './components/Navbar';
import { PanoramaViewer360 } from './components/PanoramaViewer360';
import { RateCalculator } from './components/RateCalculator';
import { ReservationConfirmationModal } from './components/ReservationConfirmationModal';
import { ReservationDrawer } from './components/ReservationDrawer';
import { RippleButton } from './components/RippleButton';
import { ScrollReveal } from './components/ScrollReveal';
import { TiltSuiteCard } from './components/TiltSuiteCard';

const STORAGE_KEY = 'nilgiri_house_reservations_v1';

export default function App() {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [activeCategory, setActiveCategory] = useState<StayCategory>('all');
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[1].id);
  const [activeTourId, setActiveTourId] = useState<string>(TOUR_SPACES[0].id);

  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [selectedExperienceIds, setSelectedExperienceIds] = useState<string[]>([
    'airport-chauffeur',
  ]);

  const [reservations, setReservations] = useState<ReservationPass[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [activePassModal, setActivePassModal] = useState<ReservationPass | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [reservations]);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0],
    [selectedRoomId]
  );

  useEffect(() => {
    if (adults > selectedRoom.maxAdults) setAdults(selectedRoom.maxAdults);
    if (children > selectedRoom.maxChildren) setChildren(selectedRoom.maxChildren);
  }, [selectedRoom, adults, children]);

  const filteredRooms = useMemo(() => {
    if (activeCategory === 'all') return ROOMS;
    return ROOMS.filter((room) => room.filterTags.includes(activeCategory));
  }, [activeCategory]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn >= checkOut) {
      const next = new Date(`${nextCheckIn}T00:00:00`);
      next.setDate(next.getDate() + 2);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const handleCheckOutChange = (nextCheckOut: string) => {
    if (nextCheckOut <= checkIn) {
      const next = new Date(`${checkIn}T00:00:00`);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
      return;
    }
    setCheckOut(nextCheckOut);
  };

  const handleSelectStay = (room: RoomType) => {
    setSelectedRoomId(room.id);
    const matchingTour = TOUR_SPACES.find((t) => t.linkedRoomId === room.id);
    if (matchingTour) {
      setActiveTourId(matchingTour.id);
    }
    scrollToSection('rates-booking');
  };

  const handleOpen360View = (room: RoomType) => {
    setSelectedRoomId(room.id);
    const matchingTour = TOUR_SPACES.find((t) => t.linkedRoomId === room.id);
    setActiveTourId(matchingTour ? matchingTour.id : TOUR_SPACES[0].id);
    scrollToSection('tour-360');
  };

  const handleToggleExperience = (experienceId: string) => {
    setSelectedExperienceIds((prev) =>
      prev.includes(experienceId)
        ? prev.filter((id) => id !== experienceId)
        : [...prev, experienceId]
    );
  };

  const handleConfirmReservation = (pass: ReservationPass) => {
    setReservations((prev) => [pass, ...prev]);
    setActivePassModal(pass);
  };

  const handleRemoveReservation = (bookingRef: string) => {
    setReservations((prev) => prev.filter((item) => item.bookingRef !== bookingRef));
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] antialiased selection:bg-[#D4AF37]/30 selection:text-[#F3E5AB]">
      <GlobalInteractionEffects />
      <AmbientGoldDust />

      <Navbar
        reservationCount={reservations.length}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onBookStayClick={() => scrollToSection('rates-booking')}
      />

      <main className="relative z-20">
        {/* 1. THREE.JS 3D HERO — Midnight Obsidian (#09090B) */}
        <HeroBookingBar
          selectedRoomId={selectedRoomId}
          checkIn={checkIn}
          checkOut={checkOut}
          adults={adults}
          children={children}
          todayISO={defaults.todayISO}
          onChangeRoom={setSelectedRoomId}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={handleCheckOutChange}
          onChangeAdults={setAdults}
          onChangeChildren={setChildren}
          onCheckRates={() => scrollToSection('rates-booking')}
          onExploreStays={() => scrollToSection('stays')}
          onOpenTour={() => scrollToSection('tour-360')}
        />

        {/* 2. ROOMS & PRIVATE VILLAS — Midnight Obsidian (#09090B) with Dark Charcoal 3D Cards */}
        <section
          id="stays"
          className="bg-[#09090B] text-[#F5F2EB] py-20 sm:py-28 border-t border-[#D4AF37]/20"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] font-medium mb-3">
                    Suites, Rooms & Pool Villas
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F5F2EB] leading-tight">
                    Private Sanctuaries Among the Tea Slopes
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#C8C0B2] max-w-xl leading-relaxed">
                    Fourteen individually finished suites, courtyard rooms, and forest pool villas crafted for quiet, unhurried mountain living.
                  </p>
                </div>

                {/* Category Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter accommodations"
                  className="flex flex-wrap gap-2"
                >
                  {STAY_CATEGORIES.map((category) => {
                    const active = activeCategory === category.id;
                    return (
                      <RippleButton
                        key={category.id}
                        role="tab"
                        aria-selected={active}
                        variant={active ? 'primary' : 'secondary'}
                        onClick={() => setActiveCategory(category.id)}
                        className="px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
                      >
                        {category.label}
                      </RippleButton>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredRooms.map((room, index) => (
                <ScrollReveal key={room.id} delayMs={index * 75}>
                  <TiltSuiteCard
                    room={room}
                    isSelected={room.id === selectedRoomId}
                    onSelectStay={handleSelectStay}
                    onOpen360View={handleOpen360View}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE 360° ROOM & SPATIAL TOUR — Dark Charcoal (#121216) */}
        <PanoramaViewer360
          activeTourId={activeTourId}
          onChangeTourId={setActiveTourId}
          onSelectRoomForBooking={handleSelectStay}
        />

        {/* 4. LIVE RATE CALCULATOR & DARK-GOLD BOOKING ENGINE — Midnight Obsidian (#09090B) */}
        <RateCalculator
          selectedRoom={selectedRoom}
          checkIn={checkIn}
          checkOut={checkOut}
          adults={adults}
          children={children}
          todayISO={defaults.todayISO}
          selectedExperienceIds={selectedExperienceIds}
          onSelectRoom={setSelectedRoomId}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={handleCheckOutChange}
          onChangeAdults={setAdults}
          onChangeChildren={setChildren}
          onToggleExperience={handleToggleExperience}
          onConfirmReservation={handleConfirmReservation}
        />

        {/* 5, 6, 7. DINING (#121216), REVIEWS & PRESS (#09090B), LOCATION & FAQ (#121216) */}
        <HospitalitySections defaultDate={defaults.todayISO} />
      </main>

      <ReservationDrawer
        isOpen={isDrawerOpen}
        reservations={reservations}
        onClose={() => setIsDrawerOpen(false)}
        onViewPass={(pass) => {
          setIsDrawerOpen(false);
          setActivePassModal(pass);
        }}
        onRemoveReservation={handleRemoveReservation}
        onPlanAnotherStay={() => {
          setIsDrawerOpen(false);
          scrollToSection('rates-booking');
        }}
      />

      <ReservationConfirmationModal
        pass={activePassModal}
        onClose={() => setActivePassModal(null)}
      />
    </div>
  );
}
