"use client";

import { useState } from "react";
import { timeSlots } from "./booking.data";

export default function TimeSlots() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <div className="flex h-full min-h-0 flex-col p-6">
      {/* Selected Date */}
      

      {/* Scrollable Slots */}
        <div className="space-y-3">
          {timeSlots.map((slot) => {
            const active = selectedSlot === slot.id;

            return (
              <div key={slot.id} className="flex gap-3">
                <button
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`flex-1 rounded-xl border-2 py-2 text-lg font-semibold transition-all duration-300 ${
                    active
                      ? "border-indigo-950 bg-indigo-950 text-white shadow-lg shadow-indigo-950/20"
                      : "border-cyan-300 bg-white text-indigo-950 hover:border-cyan-500 hover:bg-cyan-50"
                  }`}
                >
                  {slot.time}
                </button>

                {active && (
                  <button
                    className="
                      rounded-xl
                      bg-indigo-950
                      px-4
                      font-semibold
                      text-white
                      transition-all
                      duration-300
                      hover:bg-indigo-900
                      hover:shadow-lg
                      hover:shadow-indigo-950/20
                    "
                  >
                    Next
                  </button>
                )}
              </div>
            );
          })}
        </div>
    </div>
  );
}