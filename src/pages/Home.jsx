import React, { useMemo } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const nav = useMemo(
    () => [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Menu", to: "/menu" },
      { label: "Contact", to: "/contact" },
    ],
    []
  );

  return (
    <div className="min-h-[100dvh] w-full bg-zinc-950 text-zinc-50">
      {/* =========================
          LANDING (FULL 100dvh)
      ========================== */}
      <section className="relative min-h-[100dvh] w-full overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/70 to-zinc-950" />

          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-amber-500/18 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full bg-rose-500/12 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/8 blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.085]"
            style={{
              backgroundImage:
                "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22 x=%220%22 y=%220%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.6%22/%3E%3C/svg%3E')",
            }}
          />

          {/* subtle “spotlight” */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        </div>

        {/* Nav */}
        <header className="relative z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                <span className="text-sm font-semibold tracking-wide">BZ</span>
              </div>
              <div className="leading-tight">
                <div className="font-semibold tracking-wide">Breezy</div>
                <div className="text-xs text-zinc-300">Restaurant • Bar</div>
              </div>
            </Link>

            <nav className="hidden items-center gap-2 md:flex">
              {nav.map((item) => (
                <NavItem key={item.to} to={item.to} label={item.label} />
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
              >
                View Menu
              </Link>
            </div>
          </div>
        </header>

        {/* Landing content */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-80px)] max-w-6xl items-center px-4 py-10">
          <div className="grid w-full gap-10 md:grid-cols-2 md:items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-zinc-200 ring-1 ring-white/10">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Food • Cocktails • Scenic view
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
                A{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-rose-300">
                  breezy
                </span>{" "}
                night out.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200 md:text-lg">
                Breezy blends comfort plates with a modern bar—crafted drinks,
                late-night bites, and a dining room that opens up to a scenic
                view.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
                >
                  Explore Food
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                >
                  Our story
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-200 hover:text-white transition"
                >
                  Plan a visit →
                </Link>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
                <InfoChip title="Happy Hour" value="5–7 PM" />
                <InfoChip title="Kitchen" value="Till 1 AM" />
                <InfoChip title="Vibe" value="Chill → lively" />
              </div>

              <div className="mt-6 text-xs text-zinc-400">
                Demo content — swap copy and details anytime.
              </div>
            </div>

            {/* Right “scene” card */}
            <div className="relative">
              <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">Tonight highlights</div>
                    <div className="mt-1 text-xs text-zinc-300">
                      A peek at what Breezy feels like.
                    </div>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
                    Live
                  </span>
                </div>

                <div className="mt-5 grid gap-4">
                  <FeatureLine
                    title="Scenic view seating"
                    desc="Golden-hour tables with city lights after dark."
                  />
                  <FeatureLine
                    title="Private lounge"
                    desc="Quieter corner for celebrations and late conversations."
                  />
                  <FeatureLine
                    title="Special experiences"
                    desc="Seasonal pairings, tasting nights, and curated playlists."
                  />
                </div>

                <div className="mt-6 rounded-2xl bg-zinc-950/40 p-4 ring-1 ring-white/10">
                  <div className="text-sm font-semibold">Popular picks</div>
                  <p className="mt-1 text-xs text-zinc-300">
                    Pair comfort plates with clean cocktails.
                  </p>

                  <div className="mt-4 space-y-3">
                    <MiniItem
                      title="Smoky Loaded Fries"
                      desc="House sauce, pickled onions"
                      price="₹279"
                    />
                    <MiniItem
                      title="Paneer Tikka Skewers"
                      desc="Charred, herb marinade"
                      price="₹329"
                    />
                    <MiniItem
                      title="Breezy Signature Sour"
                      desc="Citrus, bitters, foam (optional)"
                      price="₹449"
                    />
                  </div>

                  <Link
                    to="/menu"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-amber-300 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
                  >
                    See full menu
                  </Link>
                </div>
              </div>

              <div className="absolute -bottom-5 left-6 rounded-full bg-white/10 px-4 py-2 text-xs text-zinc-200 ring-1 ring-white/15 backdrop-blur">
                Rooftop breeze • City glow • Great pours
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs text-zinc-400">
          Scroll ↓
        </div>
      </section>

      {/* =========================
          ABOUT BLURB
      ========================== */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-zinc-200 ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Roots + modern bar
            </div>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight">
              From a family kitchen to a modern bar.
            </h2>

            <p className="mt-4 text-zinc-200 leading-relaxed">
              Breezy carries a simple lineage: warm hospitality, comfort-first
              recipes, and a kitchen that knows how to feed a crowd. The new
              chapter is our bar—clean classics, seasonal twists, and pours that
              match the plate.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
              >
                Read the full story
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-zinc-200 hover:text-white transition"
              >
                Ask about events →
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="grid gap-4 sm:grid-cols-2">
              <StatCard title="Hospitality" value="Fast hellos, warm tables" />
              <StatCard title="Kitchen" value="Comfort with craft" />
              <StatCard title="Bar" value="Balanced cocktails" />
              <StatCard title="Late nights" value="Bites till late" />
            </div>
            <div className="mt-5 rounded-2xl bg-zinc-950/40 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold">Best time to visit</div>
              <div className="mt-1 text-xs text-zinc-300">
                Sunset → city lights. Great for dates, groups, and slow dinners.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          BEST FOOD SECTION
      ========================== */}
      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Best food, no fuss.</h2>
              <p className="mt-2 max-w-2xl text-zinc-200">
                Small plates for the table, mains that comfort, and finishes that
                keep you hanging around for one more drink.
              </p>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
            >
              Browse the menu
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <FoodCard
              title="Small Plates"
              desc="Crispy, spicy, tangy — built for sharing."
              highlight="Perfect with cocktails"
            />
            <FoodCard
              title="Comfort Mains"
              desc="Hearty plates with clean flavors and a modern edge."
              highlight="Chef favorites"
            />
            <FoodCard
              title="Desserts"
              desc="Warm, rich, and just sweet enough."
              highlight="Late-night friendly"
            />
          </div>

          <div className="mt-10 rounded-3xl bg-zinc-950/40 p-6 ring-1 ring-white/10">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-semibold">A signature pairing</div>
                <p className="mt-2 text-sm text-zinc-200 leading-relaxed">
                  Comfort bites + citrus-forward cocktails. The kind of pairing that
                  keeps your table chatting long after the plates are cleared.
                </p>
              </div>
              <div className="space-y-3">
                <MiniItem
                  title="Smoky Loaded Fries"
                  desc="House sauce, pickled onions"
                  price="₹279"
                />
                <MiniItem
                  title="Breezy Signature Sour"
                  desc="Citrus, bitters, foam (optional)"
                  price="₹449"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          EXPERIENCE SECTION
      ========================== */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              The Breezy experience.
            </h2>
            <p className="mt-4 text-zinc-200 leading-relaxed">
              Breezy shifts with your night: easy dinners, golden-hour drinks,
              and a bar that feels brighter as the lights go down. Expect a
              curated soundtrack, thoughtful service, and spaces that fit both
              quiet talks and louder celebrations.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ExperienceCard
                title="Scenic view"
                desc="Sunset seating with a skyline glow after dark."
              />
              <ExperienceCard
                title="Private lounge"
                desc="A calmer corner for birthdays, proposals, and groups."
              />
              <ExperienceCard
                title="Special nights"
                desc="Seasonal tasting menus, pairing flights, and guest sets."
              />
              <ExperienceCard
                title="Service rhythm"
                desc="Attentive, not intrusive—built for long conversations."
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
              >
                Contact for groups / events
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
              >
                Why we built Breezy
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">Spaces</div>
                <div className="mt-1 text-xs text-zinc-300">
                  Designed for different moods.
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
                Seats fill fast
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <SpaceRow
                title="Main dining"
                desc="Comfort seating, warm lighting, easy flow."
                note="Best for dinner"
              />
              <SpaceRow
                title="View-facing tables"
                desc="Sunset first, city lights later."
                note="Best at 6–9 PM"
              />
              <SpaceRow
                title="Private lounge"
                desc="A quieter corner for celebrations."
                note="Groups welcome"
              />
              <SpaceRow
                title="Bar seats"
                desc="Front-row to the pours and the playlist."
                note="Great solo"
              />
            </div>

            <div className="mt-6 rounded-2xl bg-zinc-950/40 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold">Quick info</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <MiniStat title="Happy Hour" value="5–7 PM" />
                <MiniStat title="Kitchen" value="Till 1 AM" />
                <MiniStat title="Music" value="Weekend sets" />
                <MiniStat title="Dress" value="Come as you are" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          MORE THINGS (EXTRAS)
      ========================== */}
      <section className="border-t border-white/10 bg-white/5">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                More reasons to come back.
              </h2>
              <p className="mt-2 max-w-2xl text-zinc-200">
                Little details that turn a meal into a ritual.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
            >
              Talk to us
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <ReasonCard
              title="Seasonal pairings"
              desc="Limited-time plates + matching cocktails that rotate often."
            />
            <ReasonCard
              title="Late-night bites"
              desc="A lighter menu after hours — perfect with one more round."
            />
            <ReasonCard
              title="Curated sound"
              desc="A playlist that moves from dinner calm to bar energy."
            />
            <ReasonCard
              title="Group moments"
              desc="Birthdays, proposals, team dinners — easy planning."
            />
            <ReasonCard
              title="Photo-friendly corners"
              desc="Warm lighting and view seats made for memories."
            />
            <ReasonCard
              title="Friendly staff"
              desc="Recommendations, pacing, and vibes — handled."
            />
          </div>

          <div className="mt-10 rounded-3xl bg-zinc-950/40 p-8 ring-1 ring-white/10">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-xl font-semibold">
                  Planning something special?
                </div>
                <p className="mt-2 text-sm text-zinc-200 leading-relaxed">
                  Tell us what you’re celebrating and what kind of vibe you want.
                  We’ll suggest the best seating (including the scenic view and the
                  private lounge) and help you set the night up right.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
                >
                  Contact for groups
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                >
                  View menu
                </Link>
              </div>
            </div>
          </div>

          <footer className="mt-12 border-t border-white/10 pt-8 text-xs text-zinc-400">
            © {new Date().getFullYear()} Breezy. Demo site.
          </footer>
        </div>
      </section>
    </div>
  );
}

/* =========================
   Small components
========================== */

function NavItem({ to, label }) {
  return (
    <Link
      to={to}
      className="rounded-xl px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-white hover:bg-white/10 ring-1 ring-transparent hover:ring-white/10 transition"
    >
      {label}
    </Link>
  );
}

function InfoChip({ title, value }) {
  return (
    <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <div className="text-xs text-zinc-400">{title}</div>
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function FeatureLine({ title, desc }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-1 text-xs text-zinc-300 leading-relaxed">{desc}</div>
    </div>
  );
}

function MiniItem({ title, desc, price }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-1 text-xs text-zinc-300">{desc}</div>
      </div>
      <div className="text-sm font-semibold text-amber-200">{price}</div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-2xl bg-zinc-950/40 p-4 ring-1 ring-white/10">
      <div className="text-xs text-zinc-400">{title}</div>
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function FoodCard({ title, desc, highlight }) {
  return (
    <div className="rounded-3xl bg-zinc-950/40 p-6 ring-1 ring-white/10 hover:bg-zinc-950/55 transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-2 text-sm text-zinc-200 leading-relaxed">{desc}</div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
          {highlight}
        </span>
      </div>
      <div className="mt-5">
        <Link
          to="/menu"
          className="inline-flex items-center text-sm font-semibold text-amber-200 hover:text-amber-100"
        >
          See dishes →
        </Link>
      </div>
    </div>
  );
}

function ExperienceCard({ title, desc }) {
  return (
    <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-zinc-300 leading-relaxed">{desc}</div>
    </div>
  );
}

function SpaceRow({ title, desc, note }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-xs text-zinc-300 leading-relaxed">{desc}</div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-zinc-200 ring-1 ring-white/10">
          {note}
        </span>
      </div>
    </div>
  );
}

function MiniStat({ title, value }) {
  return (
    <div className="rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
      <div className="text-xs text-zinc-400">{title}</div>
      <div className="mt-1 text-sm font-semibold text-white whitespace-pre-line">
        {value}
      </div>
    </div>
  );
}

function ReasonCard({ title, desc }) {
  return (
    <div className="rounded-3xl bg-zinc-950/40 p-6 ring-1 ring-white/10 hover:bg-zinc-950/55 transition">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 text-sm text-zinc-300 leading-relaxed">{desc}</div>
      <div className="mt-4 h-px w-full bg-white/10" />
      <div className="mt-4 text-xs text-zinc-400">
        Ask about it via <Link className="text-zinc-200 hover:text-white" to="/contact">contact</Link>.
      </div>
    </div>
  );
}
