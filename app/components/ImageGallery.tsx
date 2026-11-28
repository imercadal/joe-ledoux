"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowsPointingOutIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

interface ImageGalleryProps {
  images: string[];
  folder: string;
  title?: string;
}

export default function ImageGallery({ images, folder, title }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentIndex = selectedImage ? images.indexOf(selectedImage) : -1;

  const goTo = useCallback((index: number) => {
    const next = (index + images.length) % images.length;
    setSelectedImage(images[next]);
  }, [images]);

  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goTo(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goTo(currentIndex - 1);
      } else if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    // Prevent the page behind the overlay from scrolling
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, currentIndex, goTo]);

  // Opens the selected photo fullscreen, or the first one if none is selected yet
  const openFullscreen = () => {
    if (!selectedImage) setSelectedImage(images[0]);
    setIsFullscreen(true);
  };

  return (
    <div className="w-full">
      {title && (
        <div className="flex items-center gap-3 mb-4">
          <h2 className="text-2xl font-bold tracking-wider">{title}</h2>
          <button
            onClick={openFullscreen}
            className="text-accent hover:text-dark transition-colors"
            aria-label="Open gallery fullscreen"
            title="Open gallery fullscreen"
          >
            <ArrowTopRightOnSquareIcon className="w-6 h-6" />
          </button>
        </div>
      )}
      {selectedImage && (
      <div className="relative w-full shadow-xl" style={{ height: "30em" }}>
        <Image
          src={`/${folder}/${selectedImage}.webp`}
          alt={selectedImage}
          fill
          className="object-contain"
          sizes="(max-width: 896px) 100vw, 896px"
        />
        <button
          onClick={() => goTo(currentIndex - 1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-darkest/60 text-lightText hover:text-accent transition-colors"
          aria-label="Previous image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          onClick={() => goTo(currentIndex + 1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-darkest/60 text-lightText hover:text-accent transition-colors"
          aria-label="Next image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        <button
          onClick={() => setIsFullscreen(true)}
          className="absolute top-2 right-2 p-2 text-accent hover:text-dark transition-colors"
          aria-label="View fullscreen"
        >
          <ArrowsPointingOutIcon className="w-6 h-6" />
        </button>
      </div>
      )}

      {/* Fullscreen overlay */}
      {isFullscreen && selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center gap-2 bg-black/90 md:p-4"
          onClick={() => setIsFullscreen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image"
        >
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
            aria-label="Close fullscreen"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(currentIndex - 1);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:text-accent transition-colors md:static md:translate-y-0 md:flex-shrink-0 md:rounded-none md:bg-transparent"
            aria-label="Previous image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <div
            className="relative h-full flex-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={`/${folder}/${selectedImage}.webp`}
              alt={selectedImage}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(currentIndex + 1);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/50 text-white hover:text-accent transition-colors md:static md:translate-y-0 md:flex-shrink-0 md:rounded-none md:bg-transparent"
            aria-label="Next image"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}

      {/* Horizontal carousel */}
      <div className="flex overflow-x-auto mt-4 space-x-2">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative flex-shrink-0 cursor-pointer border-2 rounded-sm"
            style={{ width: "150px", height: "150px" }}
            onClick={() => setSelectedImage(img)}
          >
            <Image
              src={`/${folder}/${img}.webp`}
              alt={img}
              fill
              className={`object-cover hover:opacity-75 ${
                selectedImage === img ? "border-accent" : "border-transparent"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
