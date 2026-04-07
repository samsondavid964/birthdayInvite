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
          transition: transform 0.3s ease, filter 0.3s ease;
        }

        .image-item:hover {
          transform: scale(1.05);
          filter: brightness(1.1);
        }
      `}</style>

      <div className="relative w-full overflow-hidden flex items-center justify-center py-2">
        <div className="scroll-container w-full">
          <div
            className="infinite-scroll flex w-max"
            style={{ gap: `${gap}px` }}
          >
            {duplicatedImages.map((image, index) => (
              <div
                key={index}
                className="image-item relative flex-shrink-0 w-[180px] h-[240px] rounded-xl overflow-hidden shadow-2xl"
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
