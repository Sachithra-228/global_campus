"use client";

import CircularGallery from "@/components/ui/CircularGallery";

type CountriesFlagsGalleryProps = {
  items: { image: string; text: string }[];
};

export function CountriesFlagsGallery({ items }: CountriesFlagsGalleryProps) {
  return (
    <div className="relative mt-14 h-[260px] w-full overflow-hidden">
      <CircularGallery
        items={items}
        bend={2}
        textColor="#ffffff"
        borderRadius={0.5}
        scrollEase={0.03}
        scrollSpeed={1.7}
      />
    </div>
  );
}
