import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-50">
      {/* Header / hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/75 to-zinc-950" />
          <div className="absolute -top-24 -left-28 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-rose-500/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22 x=%220%22 y=%220%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.6%22/%3E%3C/svg%3E')",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14">
          {/* Breadcrumb-ish */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
            <Link className="hover:text-white" to="/">
              Home
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200">About</span>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
            Old roots,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-300">
              new nights
            </span>
            .
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 md:text-lg">
            Breezy started as a small family kitchen with big hospitality—steady
            recipes, loud tables, and a belief that good food should feel like a
            welcome home. Today, we carry that lineage forward with a modern bar
            built for cocktails, conversation, and late-night plates.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
            >
              Back to Home
            </Link>
            <a
              href="#story"
              className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
            >
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-zinc-200 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Lineage • Kitchen craft • Hospitality
            </div>

            <h2 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">
              A kitchen passed down, a bar newly born
            </h2>

            <p className="mt-4 text-zinc-200 leading-relaxed">
              The story begins with a tiny neighborhood restaurant—handwritten
              menus, a chalkboard special, and a few signature plates that
              regulars still ask for by name. Over time, the space changed, the
              crowd grew, and the kitchen sharpened its voice.
            </p>

            <p className="mt-4 text-zinc-200 leading-relaxed">
              Breezy is our next chapter: the same comfort-first approach to
              food, with a modern bar program layered on top. Think familiar
              flavors with cleaner lines—char, citrus, smoke, and spice—built to
              match a drink in your hand.
            </p>

            <p className="mt-4 text-zinc-200 leading-relaxed">
              We keep the classics where they matter (warm service, honest
              portions, consistent quality) and evolve the rest (seasonal
              cocktails, late-night bites, and an atmosphere that moves from
              dinner to midnight).
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">What we stand for</div>
                <div className="mt-1 text-xs text-zinc-300">
                  Simple values. Strong execution.
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
                Breezy
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ValueCard
                title="Hospitality first"
                desc="Fast hellos, warm tables, and a team that cares."
              />
              <ValueCard
                title="Comfort + craft"
                desc="Approachable food, dialed-in technique, no fuss."
              />
              <ValueCard
                title="Modern bar"
                desc="Balanced cocktails, quality spirits, and seasonal twists."
              />
              <ValueCard
                title="Late-night energy"
                desc="A place that feels right from dinner into midnight."
              />
            </div>

            <div className="mt-6 rounded-2xl bg-zinc-950/40 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold">Signature vibes</div>
              <p className="mt-1 text-xs text-zinc-300">
                Warm lighting • Crisp sound • Friendly pace • Great pours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline-ish */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            A quick lineage
          </h2>
          <p className="mt-2 text-zinc-300">
            A lightweight timeline you can expand later with real dates, photos,
            and press.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <TimelineCard
              tag="Then"
              title="The family kitchen"
              desc="A small neighborhood restaurant built on comfort plates and regulars."
            />
            <TimelineCard
              tag="Now"
              title="Breezy Kitchen"
              desc="Same heart, sharper menu—small plates, mains, and late-night bites."
            />
            <TimelineCard
              tag="New"
              title="Breezy Bar"
              desc="A modern bar program with cocktails, classics, and seasonal features."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl bg-gradient-to-r from-white/10 to-white/5 ring-1 ring-white/10 p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-xl font-semibold">Come for dinner, stay for the bar</div>
            <p className="mt-2 text-zinc-200">
              Start with small plates, end with a signature cocktail — that’s the Breezy rhythm.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
            >
              Explore Home
            </Link>
            <a
              href="/#menu"
              className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
            >
              See Menu
            </a>
          </div>
        </div>
      </section>

      {/* Footer-ish */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Breezy. Demo site.
        </div>
      </footer>
    </div>
  );
}

function ValueCard({ title, desc }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-1 text-xs text-zinc-300 leading-relaxed">{desc}</div>
    </div>
  );
}

function TimelineCard({ tag, title, desc }) {
  return (
    <div className="rounded-2xl bg-zinc-950/40 p-5 ring-1 ring-white/10">
      <div className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
        {tag}
      </div>
      <div className="mt-3 text-sm font-semibold">{title}</div>
      <div className="mt-1 text-xs text-zinc-300 leading-relaxed">{desc}</div>
    </div>
  );
}
