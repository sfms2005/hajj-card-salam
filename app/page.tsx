"use client";

import { ChevronLeft, Gift, Landmark, Moon, Sun } from "lucide-react";
import Link from "next/link";

const destinations = [
  {
    href: "/mina",
    title: "منى",
    subtitle: "بطاقات أيام التشريق",
    Icon: Landmark,
  },
  {
    href: "/arafah",
    title: "عرفة",
    subtitle: "يوم الدعاء الأعظم",
    Icon: Sun,
  },
  {
    href: "/muzdalifah",
    title: "مزدلفة",
    subtitle: "سكينة وليلة خير",
    Icon: Moon,
  },
  {
    href: "/eid",
    title: "العيد",
    subtitle: "فرحة العيد وبهجته",
    Icon: Gift,
  },
] as const;

export default function Home() {
  return (
    <main
      dir="rtl"
      className="selection-gold relative min-h-screen text-[#1a1610]"
    >
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-5 pt-10 pb-16 sm:max-w-lg sm:px-6 sm:pt-14 sm:pb-20">
        <header className="animate-home-enter mb-10 flex flex-col items-center text-center sm:mb-12">
          <h1 className="text-[1.75rem] font-bold leading-snug text-[#2c2416] sm:text-[2rem]">
            بطاقات الحج والعيد
          </h1>
          <span
            className="salam-divider mt-4"
            aria-hidden
          />
          <p className="mx-auto mt-4 max-w-[20rem] text-sm leading-relaxed text-[#6b5c3d] sm:text-[0.9375rem]">
            للحج والعيد — اختر الوجهة، ثم صمّم بطاقتك وشاركها مع أحبابك
          </p>
        </header>

        <nav
          className="flex flex-col gap-4 sm:gap-5"
          aria-label="اختيار الوجهة"
        >
          {destinations.map(({ href, title, subtitle, Icon }, index) => (
            <Link
              key={href}
              href={href}
              className="animate-home-enter group relative flex items-start gap-5 overflow-hidden rounded-[1.35rem] border border-[rgba(184,136,30,0.28)] bg-[rgba(253,249,236,0.92)] px-5 py-5 shadow-[0_6px_28px_-10px_rgba(139,99,20,0.28)] backdrop-blur-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:border-[rgba(184,136,30,0.6)] hover:bg-[#fdfaf0] hover:shadow-[0_22px_48px_-16px_rgba(139,99,20,0.42)] active:scale-[0.99] sm:rounded-[1.5rem] sm:px-6 sm:py-6"
              style={{ animationDelay: `${100 + index * 70}ms` }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(184,136,30,0) 0%, rgba(227,179,74,0.65) 50%, rgba(184,136,30,0) 100%)",
                }}
              />
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-[#5e4309] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition duration-300 group-hover:text-[#fdf6df]"
                style={{
                  background:
                    "linear-gradient(140deg, #f8e8b4 0%, #f0d27d 55%, #e3b34a 100%)",
                }}
                aria-hidden
              >
                <Icon className="size-[22px]" strokeWidth={1.65} />
              </span>

              <span className="min-w-0 flex-1 pt-0.5 text-right">
                <span className="block text-lg font-semibold text-[#2c2416] transition group-hover:text-[#1a1610] sm:text-xl">
                  {title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[#6b5c3d]">
                  {subtitle}
                </span>
              </span>

              <span
                className="pointer-events-none absolute end-5 top-1/2 hidden h-9 w-9 -translate-y-1/2 rounded-full border border-[rgba(184,136,30,0.32)] bg-[#fdfaf0] opacity-0 shadow-sm transition duration-300 group-hover:opacity-100 sm:flex sm:items-center sm:justify-center"
                aria-hidden
              >
                <ChevronLeft className="size-4 text-[#8b6314]" strokeWidth={2} />
              </span>
            </Link>
          ))}
        </nav>

        <p
          className="mt-auto animate-home-enter pt-12 text-center text-xs text-[#9c8a66]"
          style={{ animationDelay: "480ms" }}
        >
          صُنع بحب ❤️ — ساره السبيعي
        </p>
      </div>
    </main>
  );
}
