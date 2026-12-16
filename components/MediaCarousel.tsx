"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { PublicNode } from "@/lib/public-content";

type Video = NonNullable<PublicNode["videos"]>[number];
type Image = NonNullable<PublicNode["images"]>[number];
type Slide =
  | ({ kind: "video" } & Video)
  | ({ kind: "image" } & Image);

export function MediaCarousel({
  videos = [],
  images = [],
}: {
  videos?: Video[];
  images?: Image[];
}) {
  const slides: Slide[] = [
    ...videos.map((v) => ({ kind: "video" as const, ...v })),
    ...images.map((i) => ({ kind: "image" as const, ...i })),
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    // Let people use the video scrubber without dragging the slide
    watchDrag: (_api, evt) =>
      !(evt.target instanceof Element && evt.target.closest("video")),
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setIndex(emblaApi.selectedScrollSnap());
      // Stop audio/video from the slide we just left
      emblaApi.rootNode().querySelectorAll("video").forEach((v) => v.pause());
    };
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  const multiple = slides.length > 1;

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Project media"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
        if (e.key === "ArrowRight") emblaApi?.scrollNext();
      }}
    >
      <div className="carousel__viewport" ref={emblaRef}>
        <div className="carousel__container">
          {slides.map((slide, i) => (
            <div
              className="carousel__slide"
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
            >
              <figure>
                {slide.kind === "video" ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={slide.poster}
                    aria-label={slide.alt}
                  >
                    <source src={slide.src} type="video/mp4" />
                  </video>
                ) : (
                  <img src={slide.src} alt={slide.alt} loading="lazy" />
                )}
                <figcaption>{slide.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {multiple ? (
        <div className="carousel__controls">
          <button type="button" onClick={() => emblaApi?.scrollPrev()}
            disabled={index === 0} aria-label="Previous slide">←</button>
          <span aria-live="polite">{index + 1} / {slides.length}</span>
          <button type="button" onClick={() => emblaApi?.scrollNext()}
            disabled={index === slides.length - 1} aria-label="Next slide">→</button>
        </div>
      ) : null}
    </section>
  );
}