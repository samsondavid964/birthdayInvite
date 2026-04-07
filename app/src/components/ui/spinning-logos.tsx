"use client";

import React from "react";
import Image from "next/image";
import { GUESTS } from "@/lib/data";

export const GuestOrbit: React.FC = () => {
  const guests = GUESTS.filter((g) => !("isBday" in g));
  const toRadians = (deg: number) => (Math.PI / 180) * deg;

  const radius = 150;
  const photoSize = 68;
  const padding = 40;
  const containerSize = radius * 2 + photoSize + padding;
  const centerSize = 110;

  return (
    <div className="flex justify-center items-center py-6">
      <div
        className="relative"
        style={{ width: containerSize, height: containerSize }}
      >
        {/* Orbit track ring */}
        <div
          className="absolute rounded-full"
          style={{
            inset: padding / 2,
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        />

        {/* Spinning container */}
        <div
          className="absolute inset-0"
          style={{ animation: "spin-slow 28s linear infinite" }}
        >
          {guests.map((guest, i) => {
            const angle = (360 / guests.length) * i;
            const x = radius * Math.cos(toRadians(angle));
            const y = radius * Math.sin(toRadians(angle));

            return (
              <div
                key={guest.name}
                className="absolute"
                style={{
                  top: `calc(50% + ${y}px)`,
                  left: `calc(50% + ${x}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Counter-rotate to keep upright */}
                <div
                  className="flex flex-col items-center"
                  style={{ animation: "spin-reverse 28s linear infinite" }}
                >
                  <div
                    className="rounded-full overflow-hidden"
                    style={{
                      width: photoSize,
                      height: photoSize,
                      boxShadow:
                        "0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(37,99,235,0.4)",
                    }}
                  >
                    <Image
                      src={guest.photo}
                      alt={guest.name}
                      width={photoSize * 2}
                      height={photoSize * 2}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className="font-[family-name:var(--font-display)] whitespace-nowrap"
                    style={{
                      marginTop: 6,
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      color: "rgba(255,255,255,0.55)",
                    }}
                  >
                    {guest.short}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center — Dafe */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex flex-col items-center">
            {/* Outer glow ring */}
            <div
              className="absolute rounded-full"
              style={{
                width: centerSize + 16,
                height: centerSize + 16,
                top: -8,
                left: "50%",
                transform: "translateX(-50%)",
                border: "1px solid rgba(37,99,235,0.25)",
                boxShadow: "0 0 30px rgba(37,99,235,0.12)",
              }}
            />
            {/* Photo */}
            <div
              className="rounded-full overflow-hidden"
              style={{
                width: centerSize,
                height: centerSize,
                boxShadow:
                  "0 0 0 3px rgba(245,158,11,0.45), 0 0 25px rgba(245,158,11,0.1)",
              }}
            >
              <Image
                src="/edafe/IMG_5265.jpg"
                alt="Dafe"
                width={centerSize * 2}
                height={centerSize * 2}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className="font-[family-name:var(--font-hand)]"
              style={{
                marginTop: 6,
                fontSize: 16,
                color: "var(--color-amber-light)",
              }}
            >
              The star
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
