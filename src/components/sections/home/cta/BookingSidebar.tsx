"use client";

import Image from "next/image";
import { Clock3 } from "lucide-react";
import { bookingEvent } from "./booking.data";

export default function BookingSidebar() {
  return (
    <aside className="flex h-full flex-col border-r bg-white p-4">
      {/* <Image
        src={bookingEvent.logo}
        alt={bookingEvent.company}
        width={72}
        height={72}
        className="mb-5 rounded-xl"
      /> */}

      <p className="text-lg font-semibold text-neutral-500">
        {bookingEvent.company}
      </p>

      <h2 className="mt-2 text-4xl font-bold tracking-tight">
        {bookingEvent.title}
      </h2>

      <div className="mt-8 flex items-center gap-3 text-neutral-700">
        <Clock3 className="h-5 w-5" />

        <span className="font-medium">
          {bookingEvent.duration} min
        </span>
      </div>

      <div className="mt-auto pt-4">
        <button className="text-sm font-semibold text-indigo-950 hover:text-sky-600">
          Privacy Policy
        </button>
      </div>
    </aside>
  );
}