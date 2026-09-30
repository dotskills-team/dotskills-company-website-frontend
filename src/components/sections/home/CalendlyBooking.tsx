"use client";

import { InlineWidget } from "react-calendly";

export default function CalendlyBooking() {
  return (
    <div className="h-[1000px] w-full overflow-hidden rounded-2xl bg-background sm:h-[820px] lg:h-[740px]">
      <InlineWidget
        url="https://calendly.com/dotskills-official/30min"
        styles={{ width: "100%", height: "100%", minWidth: "320px" }}
        pageSettings={{
        //   hideGdprBanner: true,
        //   hideEventTypeDetails: true, // left content amra nijerai dekhachchi
        }}
      />
    </div>
  );
}