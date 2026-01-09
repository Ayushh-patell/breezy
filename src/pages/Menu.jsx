import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const MENU = [
  {
    id: "small-plates",
    title: "Small Plates",
    subtitle: "Snacks made for sharing (or not).",
    items: [
      {
        name: "Smoky Loaded Fries",
        desc: "Crispy fries, house sauce, pickled onions",
        price: 279,
        tags: ["veg"],
      },
      {
        name: "Charred Corn & Lime",
        desc: "Butter, chilli dust, fresh lime",
        price: 199,
        tags: ["veg", "spicy"],
      },
      {
        name: "Crispy Chicken Bites",
        desc: "Pepper glaze, sesame, lime",
        price: 349,
        tags: ["spicy"],
      },
      {
        name: "Paneer Tikka Skewers",
        desc: "Charred paneer, herb marinade, onions",
        price: 329,
        tags: ["veg"],
      },
    ],
  },
  {
    id: "mains",
    title: "Mains",
    subtitle: "Comfort-forward plates with a modern edge.",
    items: [
      {
        name: "Butter Garlic Pasta",
        desc: "Roasted garlic, parmesan, herbs",
        price: 399,
        tags: ["veg"],
      },
      {
        name: "Breezy Burger",
        desc: "House patty, crisp lettuce, smoky mayo, fries",
        price: 449,
        tags: [],
      },
      {
        name: "Grilled Chicken Bowl",
        desc: "Herb chicken, rice, salad, tangy dressing",
        price: 459,
        tags: ["gluten-free"],
      },
      {
        name: "Spiced Fish & Chips",
        desc: "Crisp batter, tartar, lemon, slaw",
        price: 499,
        tags: [],
      },
    ],
  },
  {
    id: "dessert",
    title: "Dessert",
    subtitle: "Finish strong.",
    items: [
      {
        name: "Chocolate Lava Cake",
        desc: "Warm center, vanilla scoop",
        price: 249,
        tags: ["veg"],
      },
      {
        name: "Caramel Custard",
        desc: "Silky custard, light caramel",
        price: 199,
        tags: ["veg", "gluten-free"],
      },
    ],
  },
];

function formatINR(n) {
  return `₹ ${n.toLocaleString("en-IN")}`;
}

function tagStyles(tag) {
  const base =
    "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1";
  if (tag === "veg") return `${base} bg-emerald-500/10 text-emerald-200 ring-emerald-500/20`;
  if (tag === "spicy") return `${base} bg-rose-500/10 text-rose-200 ring-rose-500/20`;
  if (tag === "gluten-free")
    return `${base} bg-sky-500/10 text-sky-200 ring-sky-500/20`;
  return `${base} bg-white/10 text-zinc-200 ring-white/15`;
}

export default function Menu() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | veg | spicy | gluten-free
  const [cart, setCart] = useState([]); // {name, price, qty}
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU.map((section) => {
      const items = section.items.filter((it) => {
        const matchesQuery =
          !q ||
          it.name.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q);
        const matchesFilter =
          filter === "all" || (it.tags || []).includes(filter);
        return matchesQuery && matchesFilter;
      });
      return { ...section, items };
    }).filter((section) => section.items.length > 0);
  }, [query, filter]);

  const total = useMemo(() => {
    return cart.reduce((sum, line) => sum + line.price * line.qty, 0);
  }, [cart]);

  function addToCart(item) {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.name === item.name);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { name: item.name, price: item.price, qty: 1 }];
    });
    setDrawerOpen(true);
  }

  function inc(name) {
    setCart((prev) =>
      prev.map((x) => (x.name === name ? { ...x, qty: x.qty + 1 } : x))
    );
  }

  function dec(name) {
    setCart((prev) =>
      prev
        .map((x) => (x.name === name ? { ...x, qty: x.qty - 1 } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-50">
      {/* Header */}
      <div className="border-b border-white/10 bg-white/5">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
            <Link className="hover:text-white" to="/">
              Home
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200">Menu</span>
          </div>

          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
                Food Menu
              </h1>
              <p className="mt-3 max-w-2xl text-zinc-200">
                Restaurant-first plates built for pairing with the bar. (Demo
                menu items — replace with real dishes.)
              </p>
            </div>

            <Link
              to="/reservations"
              className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
            >
              Reserve a Table
            </Link>
          </div>

          {/* Controls */}
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
              placeholder="Search dishes (e.g., fries, burger, paneer)"
            />

            <div className="flex gap-2">
              <FilterButton
                active={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All
              </FilterButton>
              <FilterButton
                active={filter === "veg"}
                onClick={() => setFilter("veg")}
              >
                Veg
              </FilterButton>
              <FilterButton
                active={filter === "spicy"}
                onClick={() => setFilter("spicy")}
              >
                Spicy
              </FilterButton>
              <FilterButton
                active={filter === "gluten-free"}
                onClick={() => setFilter("gluten-free")}
              >
                Gluten-free
              </FilterButton>
            </div>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
            >
              <span>Order (demo)</span>
              <span className="text-zinc-200">
                {cart.length ? `${cart.length} items • ${formatINR(total)}` : "Empty"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Menu sections */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
            <div className="text-lg font-semibold">No matches</div>
            <p className="mt-2 text-sm text-zinc-300">
              Try a different search or filter.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((section) => (
              <section key={section.id}>
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <h2 className="text-2xl font-semibold">{section.title}</h2>
                    <p className="mt-1 text-sm text-zinc-300">
                      {section.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 hover:bg-white/10 transition"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold">{item.name}</div>
                          <div className="mt-1 text-xs text-zinc-300 leading-relaxed">
                            {item.desc}
                          </div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {(item.tags || []).map((t) => (
                              <span key={t} className={tagStyles(t)}>
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-sm font-semibold text-amber-200">
                            {formatINR(item.price)}
                          </div>
                          <button
                            onClick={() => addToCart(item)}
                            className="mt-3 inline-flex items-center justify-center rounded-xl bg-white px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 transition"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* Drawer */}
      <div
        className={[
          "fixed inset-0 z-50",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
      >
        {/* overlay */}
        <div
          onClick={() => setDrawerOpen(false)}
          className={[
            "absolute inset-0 bg-black/60 transition-opacity",
            drawerOpen ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />

        {/* panel */}
        <div
          className={[
            "absolute right-0 top-0 h-full w-full max-w-md transform bg-zinc-950 ring-1 ring-white/10 transition",
            drawerOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <div className="text-sm font-semibold">Order (Demo)</div>
              <div className="text-xs text-zinc-400">
                This doesn’t checkout — just UI for practice.
              </div>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold ring-1 ring-white/15 hover:bg-white/15"
            >
              Close
            </button>
          </div>

          <div className="px-5 py-4">
            {cart.length === 0 ? (
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <div className="text-sm font-semibold">Nothing here yet</div>
                <p className="mt-2 text-xs text-zinc-300">
                  Add a few dishes from the menu.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((line) => (
                    <div
                      key={line.name}
                      className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold">{line.name}</div>
                          <div className="mt-1 text-xs text-zinc-300">
                            {formatINR(line.price)} each
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => dec(line.name)}
                            className="h-9 w-9 rounded-xl bg-white/10 text-sm font-semibold ring-1 ring-white/15 hover:bg-white/15"
                          >
                            −
                          </button>
                          <div className="w-8 text-center text-sm font-semibold">
                            {line.qty}
                          </div>
                          <button
                            onClick={() => inc(line.name)}
                            className="h-9 w-9 rounded-xl bg-white/10 text-sm font-semibold ring-1 ring-white/15 hover:bg-white/15"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs text-zinc-300">
                        <span>Line total</span>
                        <span className="font-semibold text-zinc-100">
                          {formatINR(line.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-200">Total</span>
                    <span className="font-semibold text-amber-200">
                      {formatINR(total)}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2">
                    <Link
                      to="/reservations"
                      className="inline-flex items-center justify-center rounded-xl bg-amber-300 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
                      onClick={() => setDrawerOpen(false)}
                    >
                      Reserve a Table
                    </Link>
                    <button
                      onClick={clearCart}
                      className="inline-flex items-center justify-center rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Breezy. Demo menu.
        </div>
      </footer>
    </div>
  );
}

function FilterButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={[
        "flex-1 rounded-xl px-3 py-3 text-xs font-semibold ring-1 transition",
        active
          ? "bg-white text-zinc-950 ring-white"
          : "bg-white/10 text-white ring-white/15 hover:bg-white/15",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
