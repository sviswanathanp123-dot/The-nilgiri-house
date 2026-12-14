import React, { useEffect, useRef, useState } from 'react';
import { Eye, Layers, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PanoramaHotspot,
  ROOMS,
  RoomType,
  TOUR_SPACES,
  TourSpace,
} from '../data/suites';
import { RippleButton } from './RippleButton';

interface PanoramaViewer360Props {
  activeTourId: string;
  onChangeTourId: (tourId: string) => void;
  onSelectRoomForBooking: (room: RoomType) => void;
}

export const PanoramaViewer360: React.FC<PanoramaViewer360Props> = ({
  activeTourId,
  onChangeTourId,
  onSelectRoomForBooking,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const activeSpace: TourSpace =
    TOUR_SPACES.find((s) => s.id === activeTourId) ?? TOUR_SPACES[0];

  const [viewMode, setViewMode] = useState<'panorama' | 'floorplan'>('panorama');
  const [yawDeg, setYawDeg] = useState<number>(175);
  const [pitchPct, setPitchPct] = useState<number>(50);
  const [zoom, setZoom] = useState<number>(1.08);
  const [isDragging, setIsDragging] = useState(false);
  const [orbitTilt, setOrbitTilt] = useState({ rx: 0, ry: 0 });
  const [activeHotspot, setActiveHotspot] = useState<PanoramaHotspot | null>(
    activeSpace.hotspots[0] ?? null
  );

  const dragStateRef = useRef<{
    active: boolean;
    lastX: number;
    lastY: number;
    velX: number;
    velY: number;
  }>({ active: false, lastX: 0, lastY: 0, velX: 0, velY: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveHotspot(activeSpace.hotspots[0] ?? null);
    setYawDeg(activeSpace.hotspots[0]?.angleDeg ?? 180);
    setPitchPct(50);
    setZoom(1.08);
    setOrbitTilt({ rx: 0, ry: 0 });
  }, [activeSpace.id]);

  // Smooth 3D drag-to-orbit inertia
  useEffect(() => {
    let mounted = true;
    const step = () => {
      if (!mounted) return;
      const st = dragStateRef.current;
      if (!st.active && (Math.abs(st.velX) > 0.015 || Math.abs(st.velY) > 0.015)) {
        setYawDeg((prev) => (prev - st.velX + 360) % 360);
        setPitchPct((prev) => Math.min(72, Math.max(28, prev - st.velY * 0.45)));
        setOrbitTilt({
          rx: Math.max(-3.5, Math.min(3.5, -st.velY * 0.35)),
          ry: Math.max(-4.5, Math.min(4.5, st.velX * 0.45)),
        });
        st.velX *= 0.92;
        st.velY *= 0.92;
      } else if (!st.active) {
        setOrbitTilt((prev) =>
          Math.abs(prev.rx) < 0.05 && Math.abs(prev.ry) < 0.05
            ? prev
            : { rx: prev.rx * 0.85, ry: prev.ry * 0.85 }
        );
      }
      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      mounted = false;
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStateRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      velX: 0,
      velY: 0,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.velX = dx * 0.3;
    st.velY = dy * 0.18;

    setYawDeg((prev) => (prev - dx * 0.35 + 360) % 360);
    setPitchPct((prev) => Math.min(72, Math.max(28, prev - dy * 0.16)));
    setOrbitTilt({
      rx: Math.max(-3.5, Math.min(3.5, -dy * 0.12)),
      ry: Math.max(-4.5, Math.min(4.5, dx * 0.14)),
    });
  };

  const endDrag = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const linkedRoom = activeSpace.linkedRoomId
    ? ROOMS.find((r) => r.id === activeSpace.linkedRoomId)
    : undefined;

  const focusHotspot = (hotspot: PanoramaHotspot) => {
    setActiveHotspot(hotspot);
    setYawDeg(hotspot.angleDeg);
    setPitchPct(hotspot.pitchPct);
    dragStateRef.current.velX = 0;
    dragStateRef.current.velY = 0;
  };

  const getHotspotScreenX = (angleDeg: number) => {
    let delta = angleDeg - yawDeg;
    while (delta > 180) delta -= 360;
    while (delta < -180) delta += 360;
    return 50 + delta * 0.55;
  };

  const bgPosX = ((yawDeg / 360) * 100).toFixed(2);
  const bgPosY = pitchPct.toFixed(2);

  return (
    <section
      id="tour-360"
      className="bg-[#121216] text-[#F5F2EB] py-20 sm:py-28 border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF37] mb-3">
              Interactive 360° Spatial Tour
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F5F2EB] leading-tight">
              Step Inside Before You Arrive
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#C8C0B2] max-w-xl leading-relaxed">
              Drag smoothly with your finger or mouse to orbit each suite in 3D space, zoom into craftsmanship details, and tap glowing gold markers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <RippleButton
              variant={viewMode === 'panorama' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('panorama')}
              className="px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <Eye className="w-3.5 h-3.5" />
              360° View
            </RippleButton>
            <RippleButton
              variant={viewMode === 'floorplan' ? 'primary' : 'secondary'}
              onClick={() => setViewMode('floorplan')}
              className="px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <Layers className="w-3.5 h-3.5" />
              Floorplan Pins
            </RippleButton>
          </div>
        </div>

        {/* Room & Estate Space Switcher */}
        <div className="flex flex-wrap gap-2.5 mb-6">
          {TOUR_SPACES.map((space) => {
            const active = space.id === activeSpace.id;
            return (
              <RippleButton
                key={space.id}
                variant={active ? 'primary' : 'secondary'}
                onClick={() => onChangeTourId(space.id)}
                className="px-4 py-2.5 text-xs tracking-wide"
              >
                {space.label}
              </RippleButton>
            );
          })}
        </div>

        {/* Interactive 3D Spatial Viewport with Smooth 3D Crossfade */}
        <div
          style={{ perspective: '1200px' }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSpace.id}-${viewMode}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: -6, scale: 0.98 }
              }
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateY: 6, scale: 0.98 }
              }
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/35 bg-[#09090B] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
            >
              {viewMode === 'panorama' ? (
                <div
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  className={`relative h-[440px] sm:h-[540px] lg:h-[590px] select-none touch-none overflow-hidden ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  {/* 3D Orbiting Panoramic Backdrop */}
                  <div
                    className="absolute inset-0 transition-transform duration-150 ease-out will-change-transform"
                    style={{
                      transform: prefersReducedMotion
                        ? undefined
                        : `perspective(1200px) rotateX(${orbitTilt.rx.toFixed(
                            2
                          )}deg) rotateY(${orbitTilt.ry.toFixed(2)}deg) scale(1.04)`,
                      backgroundImage: `url(${activeSpace.imageUrl})`,
                      backgroundSize: `${Math.round(zoom * 145)}% auto`,
                      backgroundPosition: `${bgPosX}% ${bgPosY}%`,
                      backgroundRepeat: 'repeat-x',
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/88 via-transparent to-[#09090B]/50" />

                  {/* Top-left Space Caption */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 rounded-xl bg-[rgba(18,18,22,0.85)] backdrop-blur-md border border-[#D4AF37]/35 px-4 py-2.5">
                    <p className="font-display text-lg sm:text-xl text-[#F5F2EB]">
                      {activeSpace.label}
                    </p>
                    <p className="text-xs text-[#F3E5AB] mt-0.5 tabular-nums">
                      {activeSpace.subtitle}
                    </p>
                  </div>

                  {/* Top-right Zoom & Reset Controls */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-1.5 rounded-xl bg-[rgba(18,18,22,0.85)] backdrop-blur-md border border-[#D4AF37]/30 p-1.5">
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() =>
                        setZoom((z) => Math.max(1.0, Number((z - 0.14).toFixed(2))))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5F2EB] hover:bg-[#D4AF37]/15 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-[#D4AF37] px-1.5 tabular-nums font-medium">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() =>
                        setZoom((z) => Math.min(1.75, Number((z + 0.14).toFixed(2))))
                      }
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5F2EB] hover:bg-[#D4AF37]/15 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Reset camera view"
                      onClick={() => {
                        setYawDeg(activeSpace.hotspots[0]?.angleDeg ?? 180);
                        setPitchPct(50);
                        setZoom(1.08);
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F3E5AB] hover:bg-[#D4AF37]/15 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Interactive 3D Floating Hotspot Markers */}
                  {activeSpace.hotspots.map((hotspot) => {
                    const screenX = getHotspotScreenX(hotspot.angleDeg);
                    const visible = screenX >= 6 && screenX <= 94;
                    if (!visible) return null;
                    const isSelectedPin = activeHotspot?.id === hotspot.id;

                    return (
                      <motion.button
                        key={hotspot.id}
                        type="button"
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -2 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                        onClick={() => focusHotspot(hotspot)}
                        style={{
                          left: `${screenX}%`,
                          top: `${hotspot.pitchPct}%`,
                          transform: 'translate(-50%, -50%) translateZ(24px)',
                        }}
                        className={`absolute z-20 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium backdrop-blur-md border transition-colors duration-200 cursor-pointer whitespace-nowrap shadow-[0_12px_28px_rgba(0,0,0,0.65)] ${
                          isSelectedPin
                            ? 'bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#09090B] border-[#F3E5AB] font-semibold'
                            : 'bg-[rgba(18,18,22,0.88)] text-[#F5F2EB] border-[#D4AF37]/70 hover:border-[#F3E5AB]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isSelectedPin ? 'bg-[#09090B]' : 'bg-[#D4AF37]'
                          }`}
                        />
                        <span>{hotspot.label}</span>
                      </motion.button>
                    );
                  })}

                  {/* Dark-Gold Glass Hotspot Detail Card */}
                  <AnimatePresence>
                    {activeHotspot && (
                      <motion.div
                        key={activeHotspot.id}
                        initial={{ opacity: 0, y: 14, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-md z-30 rounded-2xl bg-[rgba(18,18,22,0.92)] backdrop-blur-xl border border-[#D4AF37]/50 p-5 shadow-[0_24px_56px_rgba(0,0,0,0.8)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                              {activeHotspot.zoneSize} · {activeHotspot.material}
                            </p>
                            <h3 className="font-display text-2xl text-[#F3E5AB] mt-1">
                              {activeHotspot.label}
                            </h3>
                          </div>
                          <button
                            type="button"
                            aria-label="Close detail card"
                            onClick={() => setActiveHotspot(null)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#BEB8AE] hover:text-[#F5F2EB] hover:bg-white/10 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="mt-2.5 text-sm text-[#DFD8CA] leading-relaxed">
                          {activeHotspot.description}
                        </p>
                        {linkedRoom && (
                          <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/20 flex items-center justify-between gap-3">
                            <span className="text-xs text-[#BEB8AE]">
                              {linkedRoom.name}
                            </span>
                            <RippleButton
                              variant="primary"
                              onClick={() => onSelectRoomForBooking(linkedRoom)}
                              className="px-4 py-2 text-[11px] uppercase tracking-[0.14em]"
                            >
                              Select Stay
                            </RippleButton>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Orbit Telemetry Readout */}
                  <div className="hidden sm:flex absolute bottom-6 right-6 z-20 items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#F3E5AB]/90 bg-[rgba(18,18,22,0.82)] backdrop-blur-md px-3.5 py-2 rounded-lg border border-[#D4AF37]/25 pointer-events-none tabular-nums">
                    Drag to orbit 360° · {Math.round(yawDeg)}°
                  </div>
                </div>
              ) : (
                /* 3D Architectural Floorplan View */
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] bg-[#09090B]">
                  <div className="lg:col-span-7 relative p-6 sm:p-8 flex items-center justify-center bg-[#09090B] border-b lg:border-b-0 lg:border-r border-[#D4AF37]/20">
                    <div className="relative w-full max-w-lg aspect-[4/3] rounded-xl border border-[#D4AF37]/35 bg-[#121216] p-6">
                      <div
                        aria-hidden="true"
                        className="absolute inset-4 border border-dashed border-[#D4AF37]/25 rounded-lg pointer-events-none"
                      />
                      <div className="text-[10px] uppercase tracking-[0.2em] text-[#F3E5AB]">
                        Spatial Floorplan · {activeSpace.label}
                      </div>

                      {activeSpace.hotspots.map((hotspot, index) => {
                        const selected = activeHotspot?.id === hotspot.id;
                        return (
                          <button
                            key={hotspot.id}
                            type="button"
                            onClick={() => setActiveHotspot(hotspot)}
                            style={{
                              left: `${hotspot.floorX}%`,
                              top: `${hotspot.floorY}%`,
                              transform: 'translate(-50%, -50%)',
                            }}
                            className={`absolute flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#09090B] border-[#F3E5AB] shadow-lg scale-105'
                                : 'bg-[rgba(18,18,22,0.92)] text-[#F5F2EB] border-[#D4AF37]/50 hover:border-[#F3E5AB]'
                            }`}
                          >
                            <span className="font-semibold tabular-nums">{index + 1}.</span>
                            <span>{hotspot.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#121216]">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                        Space Highlights
                      </p>
                      <h3 className="font-display text-3xl text-[#F3E5AB] mt-1.5">
                        {activeHotspot?.label ?? activeSpace.label}
                      </h3>
                      {activeHotspot && (
                        <>
                          <p className="text-xs uppercase tracking-[0.16em] text-[#C8C0B2] mt-2">
                            {activeHotspot.zoneSize} · {activeHotspot.material}
                          </p>
                          <p className="mt-4 text-sm text-[#DFD8CA] leading-relaxed">
                            {activeHotspot.description}
                          </p>
                        </>
                      )}

                      <div className="mt-6 space-y-2 border-t border-[#D4AF37]/15 pt-5">
                        {activeSpace.hotspots.map((spot) => (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => setActiveHotspot(spot)}
                            className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between ${
                              activeHotspot?.id === spot.id
                                ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F3E5AB]'
                                : 'bg-[#09090B]/70 border-[#D4AF37]/20 text-[#C8C0B2] hover:border-[#D4AF37]/50'
                            }`}
                          >
                            <span className="text-sm font-medium">{spot.label}</span>
                            <span className="text-xs text-[#D4AF37]">{spot.zoneSize}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {linkedRoom && (
                      <RippleButton
                        variant="primary"
                        onClick={() => onSelectRoomForBooking(linkedRoom)}
                        className="w-full py-3.5 text-xs uppercase tracking-[0.16em]"
                      >
                        Select {linkedRoom.name}
                      </RippleButton>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
