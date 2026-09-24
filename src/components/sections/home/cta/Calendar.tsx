
"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Globe } from "lucide-react";

import { generateMonth, weekDays } from "./booking.utils";

export default function Calendar() {
  const today = new Date();

  const todayDate = new Date(today);
  todayDate.setHours(0, 0, 0, 0);

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(todayDate);

  const days = useMemo(
    () => generateMonth(year, month),
    [year, month]
  );

  const isCurrentMonth =
    month === today.getMonth() &&
    year === today.getFullYear();

  function previousMonth() {
    if (isCurrentMonth) return;

    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1);
    } else {
      setMonth((prev) => prev - 1);
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  }

  return (
    <div className="flex h-full flex-col p-2 sm:p-3 lg:p-6">
      {/* Heading */}

      {/* Month Navigation */}

      <div className="mb-4 flex items-center justify-between lg:mb-4">
        <button
          onClick={previousMonth}
          disabled={isCurrentMonth}
          className={`rounded-lg p-1.5 transition-all sm:p-2 ${
            isCurrentMonth
              ? "cursor-not-allowed opacity-40"
              : "hover:bg-secondary/10 hover:text-indigo-950"
          }`}
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <h3 className="text-sm font-semibold text-indigo-950 sm:text-base lg:text-lg">
          {new Date(year, month).toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </h3>

        <button
          onClick={nextMonth}
          className="rounded-lg p-1.5 transition-all hover:bg-secondary/10 hover:text-indigo-950 sm:p-2"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>

      {/* Week Days */}

      <div className="grid grid-cols-7 gap-1 sm:gap-1 lg:gap-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="pb-2 text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500 sm:text-xs lg:pb-3 lg:text-sm"
          >
            {day}
          </div>
        ))}

        {/* Dates */}

        {days.map((date) => {
          const compareDate = new Date(date);
          compareDate.setHours(0, 0, 0, 0);

          const isPast = compareDate < todayDate;

          const active =
            selectedDate.toDateString() === compareDate.toDateString();

          const currentMonth =
            compareDate.getMonth() === month;

          return (
            <button
              key={compareDate.toISOString()}
              disabled={isPast}
              onClick={() => {
                if (!isPast) {
                  setSelectedDate(compareDate);
                }
              }}
              className={`
                flex
                h-7 w-7
                items-center justify-center
                rounded-full
                text-xs font-semibold
                transition-all duration-200

                sm:h-10 sm:w-10
                sm:text-sm

                lg:h-12 lg:w-12
                lg:text-base

                ${
                  isPast
                    ? "cursor-not-allowed bg-slate-100 text-slate-300 opacity-60"
                    : active
                    ? "bg-secondary text-white shadow-lg shadow-indigo-950/20 ring-2 ring-secondary/30"
                    : currentMonth
                    ? "bg-secondary/10 text-indigo-950 hover:bg-secondary/20"
                    : "text-slate-300 hover:bg-slate-100"
                }
              `}
            >
              {compareDate.getDate()}
            </button>
          );
        })}
      </div>

      {/* Time Zone */}

      <div className="pt-2 lg:pt-3">
        <h4 className="mb-2 text-sm font-semibold text-indigo-950 lg:my-3">
          Time zone
        </h4>

        <button className="flex w-full items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs transition-all duration-300 hover:border-secondary hover:bg-secondary/10 sm:text-sm lg:px-4 lg:py-3 lg:text-base">
          <Globe className="h-3 w-3 lg:h-4 lg:w-4" />

          <span>Asia/Dhaka (GMT +06:00)</span>
        </button>
      </div>
    </div>
  );
}

