import Image from "next/image";
import Particles from "../components/Particles";
import Confetti from "../components/Confetti";
import Countdown from "../components/Countdown";
import ScrollReveal from "../components/ScrollReveal";
import PhotoStrip from "../components/PhotoStrip";
import GuestCarousel from "../components/GuestCarousel";
import PotluckMenu from "../components/PotluckMenu";
import { FallingPattern } from "@/components/ui/falling-pattern";

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 z-0">
        <FallingPattern
          color="#2563eb"
          backgroundColor="#000000"
          className="h-full w-full [mask-image:radial-gradient(ellipse_at_center,transparent,var(--background))]"
        />
      </div>
      <Particles />
      <Confetti />

      {/* ==================== HERO ==================== */}
      <section className="relative z-1 min-h-dvh flex flex-col items-center justify-center text-center px-5 py-10">
        {/* Photo */}
        <div
          className="relative w-44 h-44 mb-8"
          style={{ animation: "heroFloat 4s ease-in-out infinite" }}
        >
          <div
            className="absolute -inset-2 rounded-full border border-[var(--color-blue-light)]/30"
            style={{ animation: "ringPulse 3s ease-in-out infinite" }}
          />
          <Image
            src="/edafe/ac73f946-f7fb-4192-b07d-43d68e78605f.jpg"
            alt="Dafe"
            width={176}
            height={176}
            priority
            className="w-full h-full rounded-full object-cover border-[3px] border-[var(--color-blue)] shadow-[0_0_40px_rgba(37,99,235,0.4),0_0_80px_rgba(37,99,235,0.15)]"
          />
        </div>

        <div className="font-[family-name:var(--font-hand)] text-xl text-[var(--color-blue-light)] mb-3 animate-[fadeSlideUp_0.8s_ease-out_0.2s_both]">
          you are cordially (chaotically) invited to
        </div>

        <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,9vw,4.2rem)] font-extrabold leading-[1.02] tracking-tight mb-4 animate-[fadeSlideUp_0.8s_ease-out_0.4s_both]">
          Dafe&apos;s
          <br />
          <span className="bg-gradient-to-br from-[var(--color-blue-light)] to-[var(--color-blue)] bg-clip-text text-transparent">
            Birthday
          </span>
          <br />
          Potluck
        </h1>

        <p className="text-base text-[var(--color-gray)] font-light max-w-[340px] leading-relaxed mb-7 animate-[fadeSlideUp_0.8s_ease-out_0.6s_both]">
          A house party nobody asked for, but everyone deserves. Dafe did not
          plan this. He is but a guest at his own celebration.
        </p>

        <div className="inline-block font-[family-name:var(--font-hand)] text-lg text-[var(--color-amber-light)] bg-[var(--color-amber)]/[0.06] border border-[var(--color-amber)]/15 rounded-xl px-5 py-2.5 -rotate-1 animate-[fadeSlideUp_0.8s_ease-out_0.8s_both]">
          &ldquo;I did not plan this. I do not know what is happening. I was
          simply told to show up.&rdquo; &mdash; Dafe, probably
        </div>

        <Countdown />

        {/* Scroll arrow */}
        <div
          className="absolute bottom-6 left-1/2"
          style={{ animation: "bounce 2s ease-in-out infinite" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* ==================== PHOTO STRIP ==================== */}
      <PhotoStrip />

      {/* ==================== DETAILS ==================== */}
      <section className="relative z-1 py-20 px-5 bg-gradient-to-b from-transparent via-[var(--color-blue)]/[0.03] to-transparent">
        <div className="max-w-[480px] mx-auto md:max-w-[640px]">
          <ScrollReveal>
            <div className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-blue)] mb-3">
              The Details
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,6vw,2.5rem)] font-extrabold leading-tight mb-10">
              Everything you need
              <br />
              to know
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            {[
              {
                icon: "\u{1F4C5}",
                title: "Saturday, 11th April 2026",
                desc: "Mark your calendar. Clear your schedule. Cancel those other plans you didn\u2019t have anyway.",
                variant: "left" as const,
              },
              {
                icon: "\u23F0",
                title: "Anytime after 2PM",
                desc: 'There is no "fashionably late" when the party has no official start time. Show up when you show up. The vibes will be waiting.',
                variant: "up" as const,
              },
              {
                icon: "\u{1F3E0}",
                title: "A Shortlet Apartment, Lekki",
                desc: "Exact location will be shared closer to the date. Just know it\u2019s in Lekki and there will be air conditioning. Probably.",
                variant: "left" as const,
              },
              {
                icon: "\u{1F389}",
                title: "It\u2019s a Potluck!",
                desc: "Everyone brings something. Nobody goes hungry. That\u2019s the deal. Scroll down to claim your contribution.",
                variant: "scale" as const,
              },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 100} variant={card.variant}>
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 transition-all duration-300 hover:border-[var(--color-amber)]/25 hover:bg-[var(--color-amber)]/[0.03]">
                  <span className="text-2xl block mb-3">{card.icon}</span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--color-gray)] leading-relaxed font-light">
                    {card.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DRESS CODE ==================== */}
      <section className="relative z-1 py-20 px-5 text-center overflow-hidden">
        <div className="max-w-[480px] mx-auto md:max-w-[640px]">
          <ScrollReveal>
            <div className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-blue)] mb-3">
              Dress Code
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,16vw,8rem)] font-extrabold leading-[0.92] tracking-tighter bg-gradient-to-b from-white to-[var(--color-blue)] bg-clip-text text-transparent mb-7">
              UN&shy;HINGED
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="text-lg text-[var(--color-gray)] leading-relaxed max-w-[380px] mx-auto mb-6 font-light">
              That outfit you look at and wonder{" "}
              <strong className="text-white font-medium">
                &ldquo;what was I thinking when I bought this?&rdquo;
              </strong>{" "}
              The most unexpected, most chaotic, most conversation-starting
              outfit you can pull up with. Shock us.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="font-[family-name:var(--font-hand)] text-2xl text-[var(--color-blue-light)] -rotate-2 inline-block mb-5">
              P.S. &mdash; Dafe is wearing an agbada. So... yeah. The bar is
              high.
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="text-sm text-[var(--color-gray-dark)] italic max-w-[300px] mx-auto leading-relaxed">
              &ldquo;It is very important for everyone to stick to the dress
              code!&rdquo; is what I would say if I was crazy. Good thing I am
              not. But seriously... do it.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== GUEST LIST ==================== */}
      <section className="relative z-1 py-20 px-5 text-center">
        <div className="max-w-[480px] mx-auto md:max-w-[640px]">
          <ScrollReveal>
            <div className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-blue)] mb-3">
              The Guest List
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,6vw,2.5rem)] font-extrabold leading-tight mb-2">
              The chosen few
            </h2>
            <p className="text-[var(--color-gray)] font-light text-sm">
              If your face is here, you&apos;re expected. No excuses.
            </p>
          </ScrollReveal>
        </div>
        <GuestCarousel />
      </section>

      {/* ==================== POTLUCK MENU ==================== */}
      <section
        id="potluck"
        className="relative z-1 py-20 px-5 bg-gradient-to-b from-transparent via-[var(--color-amber)]/[0.02] to-transparent"
        style={{ cursor: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Ctext y='22' font-size='22'%3E🍽%3C/text%3E%3C/svg%3E") 14 14, auto` }}
      >
        <div className="max-w-[480px] mx-auto md:max-w-[640px]">
          <ScrollReveal>
            <div className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-blue)] mb-3">
              Potluck Menu
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,6vw,2.5rem)] font-extrabold leading-tight mb-2">
              Claim your
              <br />
              <span className="text-[var(--color-amber)]">
                contribution
              </span>
            </h2>
            <p className="text-[0.95rem] text-[var(--color-gray)] leading-relaxed mb-8 font-light">
              It&apos;s{" "}
              <strong className="text-[var(--color-amber)] font-medium">mandatory</strong> for
              every guest to pick an item off this menu and come with enough for
              at least{" "}
              <strong className="text-[var(--color-amber)] font-medium">10 people</strong>. No
              half measures. No &ldquo;I&apos;ll bring napkins.&rdquo; Pick
              something real.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <PotluckMenu />
          </ScrollReveal>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="relative z-1 pt-10 pb-6 overflow-hidden">
        <ScrollReveal variant="scale">
          <div className="text-center mb-8 px-5">
            <div className="font-[family-name:var(--font-hand)] text-3xl text-[var(--color-amber-light)] mb-1">
              See you on the 11th.
            </div>
            <div className="font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-[0.15em] text-[var(--color-coral)]">
              Don&apos;t be boring.
            </div>
          </div>
        </ScrollReveal>

        {/* Marquee strip */}
        <div className="relative border-t border-b border-white/[0.04] py-2.5 -rotate-1">
          <div
            className="flex gap-8 w-max whitespace-nowrap"
            style={{ animation: "marquee 18s linear infinite" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-white/[0.08]"
              >
                potluck &middot; vibes &middot; chaos &middot; cake &middot; agbada &middot; lekki &middot; april 11
              </span>
            ))}
          </div>
        </div>

        <p className="text-center text-[0.65rem] text-[var(--color-gray-dark)] font-light mt-5 px-5">
          Built with chaos and a little bit of love.
        </p>
      </footer>
    </>
  );
}
