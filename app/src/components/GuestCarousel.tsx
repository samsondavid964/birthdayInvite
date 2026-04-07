import Image from "next/image";
import { GUESTS } from "../lib/data";

export default function GuestCarousel() {
  const guests = GUESTS.filter((g) => !("isBday" in g));
  const doubled = [...guests, ...guests];

  return (
    <div className="relative overflow-hidden py-6 mt-8">
      <div
        className="flex gap-8 w-max hover:[animation-play-state:paused]"
        style={{ animation: "guestScroll 22s linear infinite" }}
      >
        {doubled.map((g, i) => (
          <div
            key={i}
            className="flex-shrink-0 text-center group cursor-default"
          >
            <div className="w-[110px] h-[110px] mx-auto mb-3 rounded-full overflow-hidden border-2 border-[var(--color-blue)]/40 shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all duration-300 group-hover:border-[var(--color-blue-light)] group-hover:shadow-[0_0_30px_rgba(37,99,235,0.35)] group-hover:scale-105">
              <Image
                src={g.photo}
                alt={g.name}
                width={110}
                height={110}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide">
              {g.short}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
