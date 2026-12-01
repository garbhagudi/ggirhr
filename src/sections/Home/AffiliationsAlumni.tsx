"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import SectionShell from "components/ui/SectionShell";

type LogoItem = { id: string; name: string; image?: { url?: string } };

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block rounded-full bg-brandBlue px-6 py-2.5 text-xs sm:text-[15px] font-bold tracking-wide text-white shadow-sm">
    {children}
  </span>
);

function useMarquee(direction: "left" | "right", speed = 40) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const halfWidthRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };
    measure();
    window.addEventListener("resize", measure);

    let lastTime = performance.now();
    let rafId = requestAnimationFrame(step);

    function step(now: number) {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (!pausedRef.current) {
        const halfWidth = halfWidthRef.current;
        offsetRef.current += direction === "left" ? -speed * dt : speed * dt;
        if (halfWidth > 0) {
          if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
          if (offsetRef.current >= 0) offsetRef.current -= halfWidth;
        }
        track.style.transform = `translateX(${offsetRef.current}px)`;
      }
      rafId = requestAnimationFrame(step);
    }

    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(rafId);
    };
  }, [direction, speed]);

  const nudge = (dir: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = halfWidthRef.current;
    const step = 180;
    offsetRef.current += dir === "left" ? -step : step;
    if (halfWidth > 0) {
      if (offsetRef.current <= -halfWidth) offsetRef.current += halfWidth;
      if (offsetRef.current >= 0) offsetRef.current -= halfWidth;
    }
    track.style.transform = `translateX(${offsetRef.current}px)`;
  };

  const setPaused = (value: boolean) => {
    pausedRef.current = value;
  };

  return { trackRef, nudge, setPaused };
}

const ArrowButton = ({
  direction,
  onClick,
  className = "",
}: {
  direction: "left" | "right";
  onClick: () => void;
  className?: string;
}) => (
  <button
    type="button"
    aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
    onClick={onClick}
    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brandBlue bg-white text-brandBlue transition-colors hover:bg-brandBlue hover:text-white ${className}`}
  >
    {direction === "left" ? (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
    ) : (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    )}
  </button>
);

const LogoBox = ({
  item,
  className = "w-44",
}: {
  item: LogoItem;
  className?: string;
}) => (
  <div className={`relative h-[60px] shrink-0 overflow-hidden ${className}`}>
    <Image
      src={item.image.url}
      alt={item.name}
      fill
      sizes="176px"
      className="object-contain"
    />
  </div>
);

const AffiliationsAlumni = ({
  affiliations: affiliationItems = [],
  collaborations: collaborationItems = [],
  alumniCountries = [],
}: {
  affiliations?: LogoItem[];
  collaborations?: LogoItem[];
  alumniCountries?: LogoItem[];
}) => {
  const collaborations = useMarquee("left", 70);
  const alumni = useMarquee("right", 35);

  const hasAffiliations = affiliationItems.length > 0;
  const hasCollaborations = collaborationItems.length > 0;

  if (!hasAffiliations && !hasCollaborations && alumniCountries.length === 0)
    return null;

  return (
    <section className="bg-white py-14 lg:py-24">
      {(hasAffiliations || hasCollaborations) && (
        <SectionShell>
          <div
            className={`grid grid-cols-1 gap-10 lg:gap-12 lg:items-start ${
              hasAffiliations && hasCollaborations
                ? "lg:grid-cols-[6fr_10fr]"
                : ""
            }`}
          >
            {hasAffiliations && (
              <div>
                <div className="flex justify-center mb-8">
                  <Pill>
                    <span className="whitespace-nowrap">Our Affiliations</span>
                  </Pill>
                </div>
                <div className="flex flex-wrap justify-center gap-2 lg:gap-2">
                  {affiliationItems.map((item) => (
                    <LogoBox
                      key={item.id}
                      item={item}
                      className="w-[60px] sm:w-32"
                    />
                  ))}
                </div>
              </div>
            )}
            {hasCollaborations && (
              <div className="min-w-0">
                <div className="flex justify-center mb-8 text-center">
                  <Pill>On-the-job training (OJT) collaborations</Pill>
                </div>
                <div
                  className="overflow-hidden"
                  onMouseEnter={() => collaborations.setPaused(true)}
                  onMouseLeave={() => collaborations.setPaused(false)}
                >
                  <div
                    ref={collaborations.trackRef}
                    className="flex w-max items-center gap-2 will-change-transform"
                  >
                    {[...collaborationItems, ...collaborationItems].map(
                      (item, i) => (
                        <LogoBox key={`${item.id}-${i}`} item={item} />
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </SectionShell>
      )}
      <SectionShell>
        {alumniCountries.length > 0 && (
          <>
            <div className="flex justify-center mt-10 lg:mt-16 mb-8">
              <Pill>Alumni Countries</Pill>
            </div>
            <div className="relative">
              <ArrowButton
                direction="left"
                onClick={() => alumni.nudge("left")}
                className="hidden lg:flex absolute -left-14 top-1/2 -translate-y-1/2"
              />
              <div
                className="overflow-hidden"
                onMouseEnter={() => alumni.setPaused(true)}
                onMouseLeave={() => alumni.setPaused(false)}
              >
                <div
                  ref={alumni.trackRef}
                  className="flex w-max items-center gap-3 lg:gap-6 will-change-transform"
                >
                  {[...alumniCountries, ...alumniCountries].map(
                    (country, i) => (
                      <div
                        key={`${country.id}-${i}`}
                        className="relative h-16 w-16 sm:h-28 sm:w-28 lg:h-32 lg:w-32 shrink-0 overflow-hidden rounded-full border-2 border-brandBlue bg-gray-100"
                        title={country.name}
                      >
                        <Image
                          src={country.image.url}
                          alt={`${country.name} flag`}
                          fill
                          sizes="(min-width: 1024px) 128px, (min-width: 640px) 112px, 64px"
                          className="object-cover"
                        />
                      </div>
                    ),
                  )}
                </div>
              </div>
              <ArrowButton
                direction="right"
                onClick={() => alumni.nudge("right")}
                className="hidden lg:flex absolute -right-14 top-1/2 -translate-y-1/2"
              />
            </div>
          </>
        )}
      </SectionShell>
    </section>
  );
};

export default AffiliationsAlumni;
