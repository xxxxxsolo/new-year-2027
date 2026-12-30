import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

const WISHES = [
  "Пусть дом будет тёплым, а дни — спокойными и своими.",
  "Здоровья без оговорок и сил на то, что правда важно.",
  "Чтобы планы 2027 года догоняли вас сами.",
  "Людям рядом — ближе, а шуму вокруг — тише.",
  "Удаче хватит такта: приходить вовремя и без условий.",
  "Новых дорог, старых друзей и кофе, который удался.",
];

function Home() {
  const [open, setOpen] = useState(false);
  const [wish, setWish] = useState(0);
  const flakes = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        delay: (i * 0.37) % 8,
        duration: 8 + (i % 7),
        size: 2 + (i % 4),
        drift: `${((i % 5) - 2) * 18}px`,
        opacity: 0.35 + (i % 5) * 0.12,
      })),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => {
      setWish((w) => (w + 1) % WISHES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [open]);

  return (
    <main className="relative min-h-dvh overflow-hidden bg-bg text-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, color-mix(in oklab, var(--color-gold) 28%, transparent), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, color-mix(in oklab, var(--color-pine) 70%, transparent), transparent 70%)",
        }}
      />

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {flakes.map((f) => (
          <span
            key={f.id}
            className="snowflake absolute top-0 rounded-full bg-fg"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animation: `fall ${f.duration}s linear ${f.delay}s infinite`,
              ["--drift" as string]: f.drift,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col items-center justify-center px-5 py-10">
        <p className="mb-6 text-xs font-medium tracking-[0.28em] text-gold uppercase">
          31 декабря · 2027
        </p>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="group relative w-full max-w-md text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span className="sr-only">{open ? "Закрыть открытку" : "Открыть открытку"}</span>

          <div className="relative mx-auto h-[28rem] w-full max-w-[22rem] [perspective:1400px] sm:h-[32rem]">
            <div
              className="relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d]"
              style={{ transform: open ? "rotateY(180deg)" : "rotateY(0deg)" }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[var(--radius)] border border-gold/40 bg-surface px-8 shadow-[0_30px_80px_rgba(0,0,0,0.45)] [backface-visibility:hidden]">
                <div className="mb-6 h-px w-16 bg-gold" />
                <p className="font-display text-5xl leading-none text-gold sm:text-6xl">2027</p>
                <p className="mt-4 text-center font-display text-2xl text-fg italic">
                  С Новым годом
                </p>
                <p className="mt-8 text-center text-sm text-muted">Нажмите, чтобы открыть</p>
                <div className="mt-6 h-px w-16 bg-gold" />
              </div>

              <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[var(--radius)] border border-gold/50 bg-bg-deep px-7 py-8 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-gold/25" />
                {open && (
                  <div aria-hidden className="pointer-events-none absolute inset-0">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className="spark absolute size-2 rounded-full bg-gold"
                        style={{
                          left: `${18 + n * 16}%`,
                          top: `${12 + (n % 3) * 8}%`,
                          animation: `burst 1.6s ease-out ${n * 0.15}s both`,
                          boxShadow: "0 0 12px var(--color-gold)",
                        }}
                      />
                    ))}
                  </div>
                )}
                <div>
                  <p className="text-xs tracking-[0.22em] text-gold uppercase">Поздравление</p>
                  <h1 className="mt-3 font-display text-4xl leading-[1.05] text-fg sm:text-5xl">
                    Счастья
                    <br />
                    в 2027-м
                  </h1>
                </div>
                <p
                  key={wish}
                  className="wish-line relative z-10 min-h-24 font-display text-xl leading-snug text-fg italic"
                  style={{ animation: "wish-in 600ms ease both" }}
                >
                  {WISHES[wish]}
                </p>
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>
                    {wish + 1} / {WISHES.length}
                  </span>
                  <span>для тех, кто дорог</span>
                </div>
              </div>
            </div>
          </div>
        </button>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {WISHES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Пожелание ${i + 1}`}
              onClick={() => {
                setOpen(true);
                setWish(i);
              }}
              className={`h-2.5 rounded-full transition-all ${
                open && wish === i ? "w-8 bg-gold" : "w-2.5 bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}