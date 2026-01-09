import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function isValidPhone(phone) {
  const p = phone.replace(/\s+/g, "");
  return /^[+]?[\d]{8,15}$/.test(p);
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const errs = [];
    if (form.name.trim().length < 2) errs.push("Please enter your name.");
    if (!isValidPhone(form.phone)) errs.push("Please enter a valid phone number.");
    if (form.email.trim().length < 5 || !form.email.includes("@"))
      errs.push("Please enter a valid email.");
    if (form.message.trim().length < 10) errs.push("Message should be at least 10 characters.");
    return errs;
  }, [form]);

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (errors.length) return;
    setSubmitted(true);
  }

  function reset() {
    setForm({
      name: "",
      phone: "",
      email: "",
      subject: "General",
      message: "",
    });
    setSubmitted(false);
  }

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-50">
      {/* Top / header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-white/5">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/70 to-zinc-950" />
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="absolute -bottom-28 -right-24 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
            <Link className="hover:text-white" to="/">
              Home
            </Link>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-200">Contact</span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Contact <span className="text-amber-200">Breezy</span>
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-200">
            Questions, feedback, event ideas, or partnership requests — drop a message.
            (Demo form: doesn’t send anywhere.)
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Form */}
          <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
            {!submitted ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">Send a message</div>
                    <div className="mt-1 text-xs text-zinc-300">
                      We’ll get back soon (in real life you’d wire this to an API).
                    </div>
                  </div>

                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200 ring-1 ring-white/10">
                    Demo
                  </span>
                </div>

                {errors.length > 0 ? (
                  <div className="mt-4 rounded-2xl bg-rose-500/10 p-4 ring-1 ring-rose-500/20">
                    <div className="text-sm font-semibold text-rose-200">
                      Please fix:
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-rose-100/90">
                      {errors.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <form onSubmit={onSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-200">
                        Name
                      </label>
                      <input
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="mt-2 w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-200">
                        Phone
                      </label>
                      <input
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="mt-2 w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
                        placeholder="+91 9XXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-200">
                        Email
                      </label>
                      <input
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        className="mt-2 w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-200">
                        Subject
                      </label>
                      <select
                        value={form.subject}
                        onChange={(e) => update("subject", e.target.value)}
                        className="mt-2 w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
                      >
                        <option className="bg-zinc-900" value="General">
                          General
                        </option>
                        <option className="bg-zinc-900" value="Events">
                          Events
                        </option>
                        <option className="bg-zinc-900" value="Partnerships">
                          Partnerships
                        </option>
                        <option className="bg-zinc-900" value="Feedback">
                          Feedback
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-200">
                      Message
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className="mt-2 min-h-[140px] w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-amber-300/60"
                      placeholder="Tell us what you need..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-100 transition"
                  >
                    Send message
                  </button>

                  <div className="text-center text-xs text-zinc-400">
                    For urgent queries, call us directly (demo number below).
                  </div>
                </form>
              </>
            ) : (
              <div className="py-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200 ring-1 ring-emerald-500/20">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Message recorded (demo)
                </div>

                <h2 className="mt-4 text-xl font-semibold">Thanks, {form.name.split(" ")[0]}!</h2>
                <p className="mt-2 text-sm text-zinc-200">
                  This is a demo form, so nothing was actually sent — but here’s what you entered.
                </p>

                <div className="mt-5 rounded-2xl bg-zinc-950/40 p-5 ring-1 ring-white/10">
                  <div className="grid gap-3 text-sm">
                    <Line label="Name" value={form.name} />
                    <Line label="Phone" value={form.phone} />
                    <Line label="Email" value={form.email} />
                    <Line label="Subject" value={form.subject} />
                    <div>
                      <div className="text-xs text-zinc-400">Message</div>
                      <div className="mt-1 text-zinc-100">{form.message}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={reset}
                    className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                  >
                    Send another
                  </button>
                  <Link
                    to="/menu"
                    className="rounded-xl bg-amber-300 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 transition"
                  >
                    Browse menu
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            <InfoCard title="Address" value="Breezy, 2nd Floor, City Center, Main Road" />
            <InfoCard title="Phone" value="+91 90000 00000" />
            <InfoCard title="Email" value="hello@breezy.example" />
            <InfoCard title="Hours" value={"Mon–Thu: 12 PM – 12 AM\nFri–Sun: 12 PM – 2 AM"} />

            {/* Map placeholder */}
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">Find us</div>
                  <div className="mt-1 text-xs text-zinc-300">
                    Replace this with a real map embed later.
                  </div>
                </div>
                <a
                  href="#"
                  className="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15 hover:bg-white/15 transition"
                >
                  Get directions
                </a>
              </div>

              <div className="mt-5 grid h-48 place-items-center rounded-2xl bg-zinc-950/40 ring-1 ring-white/10">
                <div className="text-center">
                  <div className="text-sm font-semibold text-zinc-100">Map Placeholder</div>
                  <div className="mt-1 text-xs text-zinc-400">
                    City Center • Main Road
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="text-xs text-zinc-400">Nearest landmark</div>
                  <div className="mt-1 text-sm font-semibold">Metro / Mall</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="text-xs text-zinc-400">Parking</div>
                  <div className="mt-1 text-sm font-semibold">Available nearby</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Breezy. Demo site.
        </div>
      </footer>
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-2 whitespace-pre-line text-sm text-zinc-200">{value}</div>
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-xs text-zinc-400">{label}</div>
      <div className="text-zinc-100">{value}</div>
    </div>
  );
}
