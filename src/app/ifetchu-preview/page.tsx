
"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  {
    icon: "✈",
    title: "Airport Transfers",
    description:
      "Comfortable transportation to and from Savannah/Hilton Head International Airport.",
  },
  {
    icon: "🚘",
    title: "Private Transportation",
    description:
      "Personalized transportation throughout Hilton Head, Bluffton, Hardeeville and Savannah.",
  },
  {
    icon: "📍",
    title: "Long-Distance Travel",
    description:
      "Going a little farther? Enjoy a comfortable ride tailored to your journey.",
  },
];

export default function IFetchUPage() {
  const [modal, setModal] = useState<
    "ride" | "gift" | "login" | null
  >(null);

  const [service, setService] = useState("");

  function requestRide(selectedService = "") {
    setService(selectedService);
    setModal("ride");
  }

  const inputClass =
    "w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-base text-black outline-none focus:border-[#B71929]";

  return (
    <main className="min-h-screen bg-[#F8F6F0] text-[#171717]">

      {/* HEADER */}
      <header className="border-b border-black/10 bg-[#F8F6F0]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">

          <Image
            src="/ifetchu-logo.png"
            alt="iFetchU Private Transportation"
            width={240}
            height={85}
            priority
            className="h-auto w-[150px] sm:w-[220px]"
          />

          <button
            onClick={() => setModal("login")}
            className="shrink-0 rounded-md border border-black/20 px-3 py-2 text-xs font-medium transition hover:bg-black hover:text-white sm:px-5 sm:text-sm"
          >
            Employee Login
          </button>

        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#151515] text-white">

        <div className="absolute inset-0 bg-gradient-to-br from-[#302821] via-[#151515] to-black" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24 lg:py-28">

          <div className="max-w-3xl">

            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4BC91] sm:text-sm">
              Private Transportation
            </p>

            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Getting there should be the best part of your journey.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Comfortable, convenient and personalized
              transportation throughout the Lowcountry.
            </p>

            <button
              onClick={() => requestRide()}
              className="mt-8 w-full rounded-lg bg-[#B71929] px-8 py-4 text-lg font-semibold text-white transition hover:bg-[#961421] sm:w-auto"
            >
              Request a Ride
            </button>

            <p className="mt-4 text-sm text-white/50">
              Personal service. Up to four passengers.
            </p>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">

        <div className="mb-8 text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B71929]">
            Our Services
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Transportation, elevated.
          </h2>

        </div>

        <div className="grid gap-4 md:grid-cols-3">

          {services.map((item) => (
            <button
              key={item.title}
              onClick={() => requestRide(item.title)}
              className="group flex items-start gap-4 rounded-xl border border-black/10 bg-white p-5 text-left shadow-sm transition hover:border-[#B71929] hover:shadow-md md:flex-col md:p-7"
            >

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F8F6F0] text-2xl text-[#B71929]">
                {item.icon}
              </span>

              <div className="flex-1">

                <h3 className="text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-black/60">
                  {item.description}
                </p>

                <p className="mt-4 text-sm font-semibold text-[#B71929]">
                  Request a Ride →
                </p>

              </div>

            </button>
          ))}

        </div>
      </section>

      {/* GIFT CERTIFICATES */}
      <section className="border-y border-black/10 bg-[#EFE9DE]">

        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-8 md:py-16">

          <div className="overflow-hidden rounded-xl shadow-lg">

            <Image
              src="/gift-certificate.png"
              alt="iFetchU Gift Certificate"
              width={1536}
              height={1024}
              className="h-auto w-full"
            />

          </div>

          <div>

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B71929]">
              A Thoughtful Gift
            </p>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Give the Gift of a Visit.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-black/65">
              Bring friends and family closer, one comfortable
              ride at a time.
            </p>

            <p className="mt-3 text-base leading-relaxed text-black/65">
              iFetchU gift certificates are a thoughtful way to
              give someone convenient transportation and more
              time with the people they love.
            </p>

            <button
              onClick={() => setModal("gift")}
              className="mt-6 w-full rounded-lg bg-[#B71929] px-6 py-4 font-semibold text-white transition hover:bg-[#961421] sm:w-auto"
            >
              Gift Certificate Inquiries
            </button>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#151515] px-6 py-14 text-center text-white sm:py-20">

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4BC91]">
          Let's Get Moving
        </p>

        <h2 className="text-3xl font-semibold sm:text-4xl">
          Where can we take you?
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
          Serving Hilton Head, Bluffton, Hardeeville, Savannah
          and the surrounding Lowcountry.
        </p>

        <a
          href="tel:+14192153062"
          className="mt-6 block text-3xl font-semibold text-[#D4BC91] sm:text-4xl"
        >
          419-215-3062
        </a>

        <p className="mt-2 text-sm text-white/60">
          Bob Steiger
        </p>

        <div className="mx-auto mt-7 flex max-w-sm gap-3">

          <a
            href="tel:+14192153062"
            className="flex-1 rounded-lg bg-[#B71929] px-4 py-3 font-semibold text-white"
          >
            Call Us
          </a>

          <a
            href="sms:+14192153062"
            className="flex-1 rounded-lg border border-white/30 px-4 py-3 font-semibold text-white"
          >
            Text Us
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black px-5 py-6 text-center text-xs text-white/45">

        <p>
          © {new Date().getFullYear()} iFetchU Private Transportation.
          All rights reserved.
        </p>

      </footer>

      {/* MODALS */}
      {modal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setModal(null)}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ifetchu-modal-title"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") setModal(null);
            }}
            className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#F8F6F0] p-6 text-[#171717] shadow-2xl sm:p-8"
          >

            <button
              autoFocus
              aria-label="Close dialog"
              onClick={() => setModal(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-xl hover:bg-black/10"
            >
              ×
            </button>

            {/* RIDE REQUEST */}
            {modal === "ride" && (
              <>

                <h2
                  id="ifetchu-modal-title"
                  className="pr-8 text-2xl font-semibold"
                >
                  Request a Ride
                </h2>

                <p className="mb-6 mt-2 text-sm text-black/60">
                  Tell us a little about your upcoming trip.
                </p>

                <form
                  className="space-y-4"
                  onSubmit={(event) => event.preventDefault()}
                >

                  <div className="grid gap-3 sm:grid-cols-2">

                    <input
                      className={inputClass}
                      aria-label="First name"
                      placeholder="First name"
                      autoComplete="given-name"
                      required
                    />

                    <input
                      className={inputClass}
                      aria-label="Last name"
                      placeholder="Last name"
                      autoComplete="family-name"
                      required
                    />

                  </div>

                  <input
                    className={inputClass}
                    type="email"
                    aria-label="Email address"
                    placeholder="Email address"
                    autoComplete="email"
                    required
                  />

                  <input
                    className={inputClass}
                    type="tel"
                    aria-label="Phone number"
                    placeholder="Phone number"
                    autoComplete="tel"
                    required
                  />

                  <select
                    className={inputClass}
                    aria-label="Transportation type"
                    value={service}
                    onChange={(event) =>
                      setService(event.target.value)
                    }
                    required
                  >

                    <option value="">
                      Select transportation type
                    </option>

                    {services.map((item) => (
                      <option
                        key={item.title}
                        value={item.title}
                      >
                        {item.title}
                      </option>
                    ))}

                  </select>

                  <input
                    className={inputClass}
                    aria-label="Pickup location"
                    placeholder="Pickup location"
                    required
                  />

                  <input
                    className={inputClass}
                    aria-label="Destination"
                    placeholder="Destination"
                    required
                  />

                  <div className="grid gap-3 sm:grid-cols-2">

                    <label className="text-sm font-medium">
                      Pickup Date
                      <input
                        className={`${inputClass} mt-1`}
                        type="date"
                        required
                      />
                    </label>

                    <label className="text-sm font-medium">
                      Pickup Time
                      <input
                        className={`${inputClass} mt-1`}
                        type="time"
                        required
                      />
                    </label>

                  </div>

                  <select
                    className={inputClass}
                    aria-label="Number of passengers"
                    defaultValue=""
                    required
                  >

                    <option value="">
                      Number of passengers
                    </option>

                    <option value="1">1 Passenger</option>
                    <option value="2">2 Passengers</option>
                    <option value="3">3 Passengers</option>
                    <option value="4">4 Passengers</option>

                  </select>

                  <textarea
                    className={inputClass}
                    aria-label="Additional details"
                    rows={4}
                    placeholder="Flight information, luggage, round-trip requests or additional details..."
                  />

                  <button
                    type="submit"
                    disabled
                    className="w-full cursor-not-allowed rounded-lg bg-[#B71929] px-5 py-4 font-semibold text-white opacity-60"
                  >
                    Submit Ride Request
                  </button>

                  <p className="text-center text-xs leading-relaxed text-black/50">
                    Preview only. Requests are not currently
                    being submitted or stored.
                  </p>

                </form>
              </>
            )}

            {/* GIFT CERTIFICATE INQUIRY */}
            {modal === "gift" && (
              <>

                <h2
                  id="ifetchu-modal-title"
                  className="pr-8 text-2xl font-semibold"
                >
                  Gift Certificate Inquiries
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-black/65">
                  Contact Bob directly to learn more about
                  purchasing an iFetchU gift certificate.
                </p>

                <Image
                  src="/gift-certificate.png"
                  alt="iFetchU Gift Certificate"
                  width={1536}
                  height={1024}
                  className="mt-6 h-auto w-full rounded-lg shadow-md"
                />

                <a
                  href="tel:+14192153062"
                  className="mt-6 block rounded-lg bg-[#B71929] px-5 py-4 text-center font-semibold text-white"
                >
                  Call 419-215-3062
                </a>

                <a
                  href="sms:+14192153062"
                  className="mt-3 block rounded-lg border border-black/20 px-5 py-4 text-center font-semibold"
                >
                  Text Bob
                </a>

              </>
            )}

            {/* EMPLOYEE LOGIN */}
            {modal === "login" && (
              <>

                <Image
                  src="/ifetchu-logo.png"
                  alt="iFetchU"
                  width={220}
                  height={80}
                  className="mx-auto mb-6 h-auto w-48"
                />

                <h2
                  id="ifetchu-modal-title"
                  className="text-center text-2xl font-semibold"
                >
                  Employee Login
                </h2>

                <p className="mb-6 mt-2 text-center text-sm text-black/60">
                  Access your iFetchU dashboard.
                </p>

                <form
                  className="space-y-4"
                  onSubmit={(event) => event.preventDefault()}
                >

                  <input
                    className={inputClass}
                    type="email"
                    aria-label="Employee email"
                    placeholder="Email address"
                    disabled
                  />

                  <input
                    className={inputClass}
                    type="password"
                    aria-label="Employee password"
                    placeholder="Password"
                    disabled
                  />

                  <button
                    type="submit"
                    disabled
                    className="w-full cursor-not-allowed rounded-lg bg-[#B71929] px-5 py-4 font-semibold text-white opacity-60"
                  >
                    Sign In
                  </button>

                  <p className="text-center text-xs text-black/50">
                    Employee portal preview.
                    Authentication is not connected.
                  </p>

                </form>
              </>
            )}

          </div>
        </div>
      )}

    </main>
  );
}
