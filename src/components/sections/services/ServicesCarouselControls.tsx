"use client";

import {
  CarouselApi,
} from "@/components/ui/carousel";

import {
  useEffect,
  useState,
} from "react";

interface Props {
  api: CarouselApi;
}

export default function ServicesCarouselControls({
  api,
}: Props) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();

    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="mt-10 flex items-center justify-center gap-3">
      {api?.scrollSnapList().map((_, index) => (
        <button
          key={index}
          onClick={() => api.scrollTo(index)}
          className={`
            h-2 rounded-full transition-all duration-300

            ${
              current === index
                ? "w-8 bg-secondary"
                : "w-2 bg-primary/20 hover:bg-primary/40"
            }
          `}
        />
      ))}
    </div>
  );
}