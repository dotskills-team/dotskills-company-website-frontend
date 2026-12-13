"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Menu, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";

import { CONTACT } from "@/components/sections/home/home.content";

import MobileNavigation from "./MobileNavigation";

// Same number as the footer and the contact page
const CALL_HREF = "tel:+8801577697124";

const itemClass =
  "group relative flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl text-[10.5px] font-medium tracking-wide text-white/65 transition-colors duration-200 active:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white";

const iconClass =
  "size-[1.3rem] transition-transform duration-200 group-active:scale-90";

/** Floating bottom menu for phones and tablets (hidden from lg up). */
export default function MobileBottomBar() {
  const pathname = usePathname();

  // Already on the homepage: scroll to the calendar, even on repeat taps
  const handleMeetingClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const calendar =
      pathname === "/" ? document.getElementById("schedule") : null;
    if (!calendar) return;
    event.preventDefault();
    calendar.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Keeps the end of the footer clear of the floating bar */}
      <div
        aria-hidden="true"
        className="relative -mt-px h-[calc(6.5rem+env(safe-area-inset-bottom))] bg-primary lg:hidden"
      />

      <nav
        aria-label="Quick navigation"
        className="pointer-events-none fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md lg:hidden"
      >
        {/* Bar surface: two sides plus a centre piece with a round notch.
            All three share the same vertical gradient, so they read as one. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex [filter:drop-shadow(0_14px_22px_rgb(8_10_35/0.38))]"
        >
          <div className="-mr-px flex-1 rounded-l-[1.4rem] border border-r-0 border-white/15 bg-linear-to-b from-[#20265a] to-[#0c0f2b] bg-origin-border" />
          <svg viewBox="0 0 104 64" className="h-16 w-26 shrink-0">
            <defs>
              <linearGradient id="mobile-bar-fill" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
                <stop stopColor="#20265a" />
                <stop offset="1" stopColor="#0c0f2b" />
              </linearGradient>
            </defs>
            <path
              d="M0 0H6C14 0 17 5 19 12.2A34 34 0 0 0 85 12.2C87 5 90 0 98 0H104V64H0Z"
              fill="url(#mobile-bar-fill)"
            />
            <path
              d="M0 .5H6C14 .5 17 5.5 19 12.7A34 34 0 0 0 85 12.7C87 5.5 90 .5 98 .5H104M0 63.5H104"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.15"
            />
          </svg>
          <div className="-ml-px flex-1 rounded-r-[1.4rem] border border-l-0 border-white/15 bg-linear-to-b from-[#20265a] to-[#0c0f2b] bg-origin-border" />
        </div>

        <div className="pointer-events-auto relative flex">
          <div className="flex min-w-0 flex-1 pl-1">
            <Link
              href="/#schedule"
              onClick={handleMeetingClick}
              aria-label="Meeting, schedule a call"
              className={itemClass}
            >
              <CalendarDays className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              Meeting
            </Link>
            <a href={CALL_HREF} className={itemClass}>
              <Phone className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              Call
            </a>
          </div>

          <div className="relative w-26 shrink-0">
            <Link
              href="/services"
              aria-label="Our services"
              className="absolute left-1/2 top-[-1.5rem] size-14 -translate-x-1/2 rounded-full bg-linear-to-br from-[var(--ai-cyan)] via-[var(--ai-blue)] to-secondary p-[2.5px] shadow-[0_8px_22px_-4px] shadow-secondary/60 transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-blue)]"
            >
              <span className="relative block size-full overflow-hidden rounded-full bg-white">
                <Image
                  src="/logo.png"
                  alt=""
                  fill
                  sizes="51px"
                  className="object-contain p-2"
                />
              </span>
            </Link>
          </div>

          <div className="flex min-w-0 flex-1 pr-1">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={itemClass}
            >
              <FaWhatsapp className={iconClass} aria-hidden="true" />
              WhatsApp
            </a>
            <MobileNavigation
              triggerClassName={itemClass}
              trigger={
                <>
                  <Menu className={iconClass} strokeWidth={1.75} aria-hidden="true" />
                  More
                </>
              }
            />
          </div>
        </div>
      </nav>
    </>
  );
}
