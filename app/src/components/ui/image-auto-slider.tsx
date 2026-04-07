import React from 'react';
import Image from 'next/image';

type ImageAutoSliderProps = {
  images: string[];
  /** Animation duration in seconds (default: 20) */
  duration?: number;
  /** Gap between images in px (default: 24) */
  gap?: number;
};

export function ImageAutoSlider({
  images,
  duration = 20,
  gap = 24,
}: ImageAutoSliderProps) {
  const duplicatedImages = [...images, ...images];

  const rotations = [2, -1.5, 1.8, -2.2, 1.2, -1.8, 2.5, -1, 1.5, -2];

  return (
    <>
      <style>{`
        @keyframes scroll-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .infinite-scroll {
          animation: scroll-right ${duration}s linear infinite;
        }

        .scroll-container {
          mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
          -webkit-mask: linear-gradient(
            90deg,
            transparent 0%,
            black 10%,
            black 90%,
            transparent 100%
          );
        }

        .image-item {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s ease;
        }

        .image-item:hover {
          transform: scale(1.08) rotate(0deg) !important;
          filter: brightness(1.15) saturate(1.1);
        }
      `}</style>

      <div className="relative w-full overflow-hidden flex items-center justify-center py-4 film-grain">
        <div className="scroll-container w-full">
          <div
            className="infinite-scroll flex w-max items-center"
            style={{ gap: `${gap}px` }}
          >
            {duplicatedImages.map((image, index) => (
              <div
                key={index}
                className="image-item relative flex-shrink-0 w-[180px] h-[240px] rounded-xl overflow-hidden shadow-2xl border border-white/[0.08]"
                style={{
                  transform: `rotate(${rotations[index % rotations.length]}deg)`,
                }}
              >
                <Image
                  src={image}
                  alt={`Gallery image ${(index % images.length) + 1}`}
                  fill
                  className="object-cover"
                  sizes="180px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
