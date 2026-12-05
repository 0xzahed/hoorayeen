"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { formatPrice } from "@/lib/shop";
import { site } from "@/lib/site";
import {
  quickTopics,
  replyTo,
  topicReply,
  type BotReply,
  type Topic,
} from "./bot";
import { useChat } from "./chat-provider";

type Message = ({ from: "bot" } & BotReply) | { from: "user"; text: string };

const welcome: Message = {
  from: "bot",
  text: "Assalamu alaikum! I'm the Hoorayeen assistant. Ask me about delivery, sizes, payment or any piece, or pick a topic below.",
};

export function ChatWidget() {
  const { chatOpen, closeChat, toggleChat } = useChat();
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!chatOpen) return;
    // Only auto-focus where there is a real keyboard; on phones it would
    // pop the keyboard over the conversation.
    if (window.matchMedia("(hover: hover)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen, closeChat]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, chatOpen]);

  const respond = (userText: string, reply: BotReply) => {
    setMessages((m) => [...m, { from: "user", text: userText }]);
    setTyping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", ...reply }]);
    }, 650);
  };

  const askTopic = (topic: Topic, label: string) =>
    respond(label, topicReply(topic, site.messenger));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    respond(text, replyTo(text, site.messenger));
  };

  return (
    <>
      {/* Desktop launcher; on mobile the bottom bar's Contact opens the chat. */}
      <button
        type="button"
        onClick={toggleChat}
        aria-label={chatOpen ? "Close chat" : "Chat with us"}
        aria-expanded={chatOpen}
        aria-controls="shop-chat"
        className="fixed bottom-6 right-6 z-[66] hidden size-14 place-items-center rounded-full bg-wine text-ivory shadow-[0_18px_40px_-14px_rgba(110,31,42,0.7)] transition-transform hover:scale-105 lg:grid"
      >
        {chatOpen ? (
          <X className="size-6" />
        ) : (
          <MessageCircle className="size-6" />
        )}
      </button>

      <div
        aria-hidden="true"
        onClick={closeChat}
        className={`fixed inset-0 z-[65] bg-espresso/35 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          chatOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <section
        id="shop-chat"
        role="dialog"
        aria-label="Chat with Hoorayeen"
        aria-hidden={!chatOpen}
        inert={!chatOpen}
        className={`fixed inset-x-0 bottom-0 z-[66] flex h-[82dvh] flex-col overflow-hidden rounded-t-2xl bg-ivory shadow-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:inset-x-auto lg:bottom-24 lg:right-6 lg:h-[min(600px,calc(100dvh-8rem))] lg:w-[380px] lg:rounded-xl ${
          chatOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0 lg:translate-y-4"
        }`}
      >
        <header className="flex shrink-0 items-center gap-3 bg-wine px-4 py-3 text-ivory">
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-ivory">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={272}
              height={133}
              className="h-5 w-auto"
            />
            <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-wine" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.1rem] leading-tight">
              Hoorayeen assistant
            </p>
            <p className="text-[11px] text-ivory/70">
              Replies instantly · team on Messenger
            </p>
          </div>
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            className="grid size-9 place-items-center rounded-md text-ivory/80 transition-colors hover:bg-ivory/10 hover:text-ivory"
          >
            <X className="size-5" />
          </button>
        </header>

        <div
          ref={listRef}
          aria-live="polite"
          className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-cream/50 px-4 py-4"
        >
          {messages.map((m, i) =>
            m.from === "user" ? (
              <p
                key={i}
                className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-wine px-3.5 py-2 text-[14px] leading-snug text-ivory"
              >
                {m.text}
              </p>
            ) : (
              <div key={i} className="max-w-[88%] space-y-2">
                <p className="w-fit rounded-2xl rounded-bl-sm bg-ivory px-3.5 py-2.5 text-[14px] leading-relaxed text-ink ring-1 ring-ink/[0.06]">
                  {m.text}
                </p>
                {m.products && (
                  <ul className="space-y-1.5">
                    {m.products.map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/product/${p.id}`}
                          onClick={closeChat}
                          className="flex items-center gap-3 rounded-lg bg-ivory p-1.5 pr-3 ring-1 ring-ink/[0.06] transition-colors hover:ring-wine/40"
                        >
                          <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-sand">
                            <Image
                              src={p.colours[0].image}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover object-top"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-medium text-ink">
                              {p.name}
                            </span>
                            <span className="text-[12px] font-semibold text-wine">
                              {formatPrice(p.price)}
                            </span>
                            {p.compareAt && (
                              <span className="ml-1.5 text-[11px] text-muted line-through">
                                {formatPrice(p.compareAt)}
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {m.links && (
                  <div className="flex flex-wrap gap-1.5">
                    {m.links.map((l) =>
                      l.external ? (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-wine px-3 py-1.5 text-[12px] font-medium text-ivory transition-colors hover:bg-wine-deep"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          key={l.label}
                          href={l.href}
                          onClick={closeChat}
                          className="rounded-md border border-wine/30 bg-ivory px-3 py-1.5 text-[12px] font-medium text-wine transition-colors hover:bg-wine hover:text-ivory"
                        >
                          {l.label}
                        </Link>
                      ),
                    )}
                  </div>
                )}
              </div>
            ),
          )}
          {typing && (
            <p
              aria-label="Assistant is typing"
              className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-ivory px-3.5 py-3 ring-1 ring-ink/[0.06]"
            >
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  className="size-1.5 rounded-full bg-muted motion-safe:animate-bounce"
                  style={{ animationDelay: `${d}ms` }}
                />
              ))}
            </p>
          )}
        </div>

        <div className="shrink-0 border-t border-ink/10 bg-ivory pb-[env(safe-area-inset-bottom)]">
          <div className="flex gap-1.5 overflow-x-auto px-4 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {quickTopics.map((t) => (
              <button
                key={t.topic}
                type="button"
                onClick={() => askTopic(t.topic, t.label)}
                className="shrink-0 whitespace-nowrap rounded-full border border-wine/25 px-3 py-1.5 text-[12px] font-medium text-wine transition-colors hover:bg-wine hover:text-ivory"
              >
                {t.label}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 p-3">
            <label htmlFor="chat-input" className="sr-only">
              Type your message
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your question…"
              autoComplete="off"
              enterKeyHint="send"
              className="h-11 min-w-0 flex-1 rounded-md border border-ink/15 bg-cream/40 px-3.5 text-[16px] text-ink placeholder:text-ink/40 focus:border-wine focus:outline-none lg:text-[14px]"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!draft.trim()}
              className="grid size-11 shrink-0 place-items-center rounded-md bg-wine text-ivory transition-colors hover:bg-wine-deep disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
