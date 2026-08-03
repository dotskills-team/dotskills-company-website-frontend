"use client";

import { CircleCheckBig } from "lucide-react";

export default function BookingSuccess() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">

      <CircleCheckBig className="h-20 w-20 text-green-600" />

      <h2 className="mt-8 text-4xl font-bold">
        Booking Confirmed
      </h2>

      <p className="mt-5 max-w-sm text-neutral-500">
        We've sent your meeting details to your email.
      </p>

    </div>
  );
}