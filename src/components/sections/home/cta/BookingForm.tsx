"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";

interface Props {
  time: string;
  date: string;
  onBack: () => void;
  onComplete: () => void;
}

export default function BookingForm({
  time,
  date,
  onBack,
  onComplete,
}: Props) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    // fake request
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    setLoading(false);

    onComplete();
  }

  return (
    <div className="flex h-full flex-col p-8">

      <button
        onClick={onBack}
        className="mb-8 flex w-fit items-center gap-2 rounded-lg px-3 py-2 hover:bg-neutral-100"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <h2 className="text-3xl font-bold">
        Enter Details
      </h2>

      <p className="mt-3 text-neutral-500">
        {date} • {time}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6"
      >
        <div>
          <label className="mb-2 block font-medium">
            Full Name
          </label>

          <input
            required
            type="text"
            placeholder="John Doe"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-violet-600"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Email
          </label>

          <input
            required
            type="email"
            placeholder="john@email.com"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-violet-600"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Notes
          </label>

          <textarea
            rows={5}
            placeholder="Anything you'd like us to know?"
            className="w-full rounded-xl border px-4 py-3 outline-none focus:border-violet-600"
          />
        </div>

        <button
          disabled={loading}
          className="w-full rounded-xl bg-violet-700 py-4 font-semibold text-white transition hover:bg-violet-800 disabled:opacity-60"
        >
          {loading
            ? "Scheduling..."
            : "Schedule Event"}
        </button>
      </form>

    </div>
  );
}