"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type MouseEvent } from "react";
import { BotMessageSquare, House, Menu, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";

import { openChat } from "@/components/chat/open-chat";
import { CONTACT } from "@/components/sections/home/home.content";
import { cn } from "@/lib/utils";

import MobileNavigation from "./MobileNavigation";

// Same number as the footer and the contact page
const CALL_HREF = "tel:+8801577697124";

const itemClass =
  "group relative flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl text-[10.5px] font-medium tracking-wide text-white/65 transition-colors duration-200 active:text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white";

const iconClass =
  "size-[1.3rem] transition-transform duration-200 group-active:scale-90";

/** The logo is the "lamp": it gets a quick rub, then the chat comes out of it. */
const handleLampClick = (event: MouseEvent<HTMLButtonElement>) => {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    event.currentTarget.firstElementChild?.animate(
      { rotate: ["0deg", "-14deg", "12deg", "-7deg", "0deg"], scale: ["1", "1.08", "1.08", "1.04", "1"] },
      { duration: 420, easing: "ease-in-out" },
    );
  }
  openChat();
};

/** Floating bottom menu for phones and tablets (hidden from lg up). */
export default function MobileBottomBar() {
  const isHome = usePathname() === "/";

  // Very weak phones get the short animations (html[data-lite] in globals.css).
  // Only Chrome reports memory, in GB.
  useEffect(() => {
    const { deviceMemory = 8 } = navigator as Navigator & { deviceMemory?: number };
    if (deviceMemory <= 2) document.documentElement.dataset.lite = "";
  }, []);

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
              href="/"
              aria-current={isHome ? "page" : undefined}
              className={cn(
                itemClass,
                isHome &&
                  "text-white after:absolute after:top-0 after:h-0.5 after:w-6 after:rounded-full after:bg-[var(--ai-blue)] after:shadow-[0_0_10px_1px_var(--ai-blue)]",
              )}
            >
              <House className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              Home
            </Link>
            <a href={CALL_HREF} className={itemClass}>
              <Phone className={iconClass} strokeWidth={1.75} aria-hidden="true" />
              Call
            </a>
          </div>

          <div className="relative w-26 shrink-0">
            <button
              type="button"
              onClick={handleLampClick}
              aria-haspopup="dialog"
              aria-label="Chat with the DotSkills assistant"
              className="absolute left-1/2 top-[-1.5rem] logo-orbit size-14 -translate-x-1/2 rounded-full p-[3px] transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ai-blue)]"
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
              {/* Shows that the logo opens the chat */}
              <span
                aria-hidden="true"
                className="absolute -right-1 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-secondary text-white ring-2 ring-[#151a44]"
              >
                <BotMessageSquare className="size-3" strokeWidth={2.25} />
              </span>
            </button>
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
