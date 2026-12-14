"use client";

import Image from "next/image";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";

import { CONTACT } from "@/components/sections/home/home.content";
import { cn } from "@/lib/utils";

import ChatMessageText from "./ChatMessageText";
import GenieSmoke from "./GenieSmoke";
import { OPEN_CHAT_EVENT } from "./open-chat";

type Message = { role: "user" | "assistant"; text: string; failed?: boolean };

const WELCOME =
  "Hi! I can answer questions about DotSkills: our services, process and how to reach us. Ask in English or বাংলা.";

const SUGGESTIONS = [
  "What services do you offer?",
  "How long does a website take?",
  "How do I book a free call?",
];

const ERRORS = {
  limited: "That was a lot of questions in a short time. Please wait a little, or message us on WhatsApp.",
  unavailable: "I can't answer right now. Please message us on WhatsApp and our team will help you.",
};

const HISTORY = 8;

// Matches the closing animation of .genie in globals.css
const CLOSE_MS = 600;

const WINDOW_BOX =
  "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto h-[min(36rem,calc(100dvh-5.5rem))] max-w-sm lg:right-6 lg:bottom-6 lg:left-auto lg:w-[24rem]";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  // Stays true a moment after closing, so the panel can shrink back. The window
  // is always in the page (invisible but already laid out), so it opens fast.
  const [visible, setVisible] = useState(false);
  const [light, setLight] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const show = () => {
    clearTimeout(closeTimer.current);
    // Only Chrome reports memory (in GB); other browsers get the full effect
    const { deviceMemory = 8 } = navigator as Navigator & { deviceMemory?: number };
    setLight(deviceMemory <= 4);
    setVisible(true);
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setVisible(false), CLOSE_MS);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // The mobile bottom bar has its own chat button, which sends this event
  useEffect(() => {
    const onOpen = () => {
      openerRef.current = document.activeElement as HTMLElement | null;
      show();
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (messages.length > 0) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, loading]);

  // Focus the input on open, but not on touch screens (it opens the keyboard)
  useEffect(() => {
    if (open && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  const close = () => {
    hide();
    requestAnimationFrame(() => {
      (openerRef.current ?? launcherRef.current)?.focus({ preventScroll: true });
      openerRef.current = null;
    });
  };

  // On phones the panel covers the page, so close it when a link is followed
  const handleNavigate = () => {
    if (window.matchMedia("(max-width: 639px)").matches) hide();
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;
    const question: Message = { role: "user", text };

    // Skip failed turns, then start the history on a visitor message
    const answered = messages.filter(
      (m, i) => !m.failed && !(m.role === "user" && messages[i + 1]?.failed),
    );
    const history = [...answered.slice(-HISTORY), question];
    while (history[0]?.role === "assistant") history.shift();

    setMessages((prev) => [...prev, question]);
    setInput("");
    setLoading(true);
    let answer: Message = { role: "assistant", text: ERRORS.unavailable, failed: true };
    try {
      const res = await fetch("/api/v1/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, text }) => ({ role, text })) }),
      });
      const data = (await res.json()) as { reply?: string };
      if (res.ok && data.reply) answer = { role: "assistant", text: data.reply };
      else if (res.status === 429) answer.text = ERRORS.limited;
    } catch {
      // Keep the default "unavailable" message
    }
    setMessages((prev) => [...prev, answer]);
    setLoading(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const botBubble =
    "max-w-[88%] rounded-2xl rounded-tl-md border border-border bg-background px-3.5 py-2.5 text-foreground";

  return (
    <>
      {!visible && (
        <button
          ref={launcherRef}
          type="button"
          onClick={show}
          aria-label="Open chat with the DotSkills assistant"
          className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-linear-to-br from-[var(--ai-blue)] to-secondary text-white shadow-[0_12px_28px_-8px] shadow-secondary/60 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary lg:flex"
        >
          <MessageCircle className="size-6" strokeWidth={1.9} aria-hidden="true" />
        </button>
      )}

      <div className={visible ? "contents" : "invisible contents"}>
        <div
          aria-hidden="true"
          onClick={close}
          data-open={open ? "" : undefined}
          className={cn("chat-tint fixed inset-0 z-50 lg:hidden", !open && "pointer-events-none")}
        />

        <div
          aria-hidden="true"
          data-open={open ? "" : undefined}
          data-closed={visible && !open ? "" : undefined}
          className={cn(WINDOW_BOX, "genie pointer-events-none")}
        >
          <GenieSmoke light={light} />
        </div>

        <section
          role="dialog"
          aria-label="DotSkills assistant"
          data-open={open ? "" : undefined}
          data-closed={visible && !open ? "" : undefined}
          inert={!open}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
          className={cn(
            WINDOW_BOX,
            "genie genie-window flex flex-col rounded-3xl text-sm lg:border lg:border-border lg:shadow-[0_30px_80px_-20px_rgb(8_10_35/0.45)]",
          )}
        >
          <header className="genie-item flex items-center gap-3 bg-linear-to-b from-[#20265a] to-[#0c0f2b] px-4 py-3 text-white">
            <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-white">
              <Image src="/logo.png" alt="" fill sizes="36px" className="object-contain p-1" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-5">DotSkills Assistant</p>
              <p className="text-xs text-white/65">AI chat about our services</p>
            </div>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with our team on WhatsApp"
              className="flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="-mr-1.5 flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            className="genie-item flex-1 space-y-3 overflow-y-auto overscroll-contain [--i:2] bg-muted/50 p-4 leading-6"
          >
            <div className={botBubble}>{WELCOME}</div>

            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {SUGGESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void send(question)}
                    className="rounded-full border border-secondary/25 bg-background px-3.5 py-2 text-left text-[13px] font-medium leading-5 text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {messages.map((message, i) =>
              message.role === "user" ? (
                <div
                  key={i}
                  className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-secondary px-3.5 py-2.5 whitespace-pre-wrap text-secondary-foreground [overflow-wrap:anywhere]"
                >
                  {message.text}
                </div>
              ) : (
                <div key={i} className={cn(botBubble, "w-fit [overflow-wrap:anywhere]")}>
                  <ChatMessageText text={message.text} onNavigate={handleNavigate} />
                  {message.failed && (
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-2 text-[13px] font-semibold text-secondary-foreground"
                    >
                      <FaWhatsapp className="size-4" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                  )}
                </div>
              ),
            )}

            {loading && (
              <div className={cn(botBubble, "flex w-fit items-center gap-1.5 py-4")}>
                <span className="sr-only">Writing a reply</span>
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    aria-hidden="true"
                    className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="genie-item border-t border-border bg-background p-3 pb-2 [--i:4]">
            <div className="flex items-center gap-2 rounded-full border border-border bg-muted/40 py-1 pr-1 pl-4 focus-within:border-secondary/50">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={500}
                aria-label="Your question"
                placeholder="Ask about DotSkills"
                autoComplete="off"
                enterKeyHint="send"
                className="h-10 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground transition-opacity disabled:opacity-40"
              >
                <SendHorizontal className="size-4.5" aria-hidden="true" />
              </button>
            </div>
            <p className="px-2 pt-2 text-center text-[11px] leading-4 text-muted-foreground">
              AI replies can be wrong. Chats are processed by Google, so please don&apos;t share personal details.
            </p>
          </form>
        </section>
      </div>
    </>
  );
}
