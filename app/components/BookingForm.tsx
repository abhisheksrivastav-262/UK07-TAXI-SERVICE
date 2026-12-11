"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  variant?: "hero" | "card" | "full";
  title?: string;
};

const VEHICLES = {
  InnovaCrysta: {
    name: "Toyota Innova Crysta",
    category: "SUV • 6-7 Seater",
    sub: "6-7 Passengers • 4-5 Bags • AC • High Ground Clearance",
    ideal: "Dehradun steep hills, Mussoorie scenic circuits & Uttarakhand jungle safaris",
    image: "/cars/innova-crysta.png",
  },
  Traveller: {
    name: "Luxury Tempo Traveller",
    category: "Minibus • 12-16 Seater",
    sub: "12-16 Passengers • Reclining Pushback Seats • Extra Luggage Bay",
    ideal: "Extended family tours, corporate offsites, college groups & Uttarakhand tour",
    image: "/cars/traveller.jpg",
  },
  ErtigaTourM: {
    name: "Maruti Suzuki Ertiga Tour M",
    category: "MPV • 6 Seater",
    sub: "6 Passengers • 3-4 Bags • Dual AC • Comfortable Suspension",
    ideal: "Family sightseeing, Dehradun Railway Station & Jolly Grant airport transfers",
    image: "/cars/ertiga-tour-m.png",
  },
  Fortuner: {
    name: "Toyota Fortuner",
    category: "Premium SUV • 7 Seater",
    sub: "Up to 7 Passengers • AC • Spacious SUV",
    ideal: "Premium outstation trips and comfortable hill journeys",
    image: "/cars/toyota-fortuner.png",
  },
  ScorpioN: {
    name: "Mahindra Scorpio-N",
    category: "SUV • 7 Seater",
    sub: "Up to 7 Passengers • AC • Spacious SUV",
    ideal: "Family tours, wedding guest transfers and outstation journeys",
    image: "/cars/scorpio-n.png",
  },
  ScorpioClassic: {
    name: "Mahindra Scorpio Classic",
    category: "SUV • 7 Seater",
    sub: "Up to 7 Passengers • AC • Spacious SUV",
    ideal: "Family tours, wedding guest transfers and outstation journeys",
    image: "/cars/scorpio-classic.png",
  },
  Sedan: {
    name: "Swift Dzire",
    category: "Sedan • 4 Seater",
    sub: "4 Passengers • 2 Bags • Chilled AC • Smooth Ride",
    ideal: "Couples, small families, Dehradun city & airport transfers",
    image: "/cars/dzire.jpg",
  },
} as const;

export default function BookingForm({ variant = "hero", title }: Props) {
  const [form, setForm] = useState({
    pickup: "",
    drop: "",
    date: "",
    returnDate: "",
    time: "",
    rideType: "",
    passengers: "2",
    vehicle: "InnovaCrysta" as keyof typeof VEHICLES,
    km: "",
    name: "",
    phone: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const requestedName = new URLSearchParams(window.location.search).get("vehicle")?.trim().toLowerCase();
    if (!requestedName) return;

    const match = Object.entries(VEHICLES).find(
      ([key, vehicle]) => key.toLowerCase() === requestedName || vehicle.name.toLowerCase() === requestedName,
    );
    if (match) setForm((current) => ({ ...current, vehicle: match[0] as keyof typeof VEHICLES }));
  }, []);

  const selected = VEHICLES[form.vehicle] || VEHICLES.InnovaCrysta;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.pickup) e.pickup = "Required";
    if (!form.drop) e.drop = "Required";
    if (!form.date) e.date = "Required";
    if (!form.name.trim()) e.name = "Required";
    if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid 10-digit phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const message = [
      "Namaste UK07 Taxi Service!",
      "New cab and Uttarakhand tour enquiry:",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Pickup: ${form.pickup.trim()}`,
      `Destination: ${form.drop.trim()}`,
      `Travel date: ${form.date}`,
      `Return date: ${form.returnDate || "Not specified"}`,
      `Pickup time: ${form.time || "Not specified"}`,
      `Tour/service: ${form.rideType}`,
      `Vehicle: ${selected.name}`,
      `Travellers: ${form.passengers}`,
      `Additional details: ${form.notes.trim() || "None"}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/919758156365?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  };

  const inputBase =
    "w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[16px] sm:text-sm focus:outline-none focus:border-[#F5B800] focus:bg-white transition placeholder:text-zinc-400 min-h-[46px]";

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={onSubmit}
      className={`w-full min-w-0 bg-white rounded-[20px] sm:rounded-[24px] shadow-premium border border-zinc-100 ${isHero ? "p-3.5 sm:p-6" : "p-4 sm:p-8"}`}
    >
      {title && <h3 className="font-display text-xl font-bold mb-4">{title}</h3>}

      <div className="grid min-w-0 grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
        {/* Pickup / Origin */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">
            PICKUP LOCATION
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">◎</span>
            <input
              value={form.pickup}
              onChange={(e) => setForm({ ...form, pickup: e.target.value })}
              placeholder="e.g. Dehradun / Jolly Grant Airport / Dehradun Railway Station"
              className={`${inputBase} pl-9 ${errors.pickup ? "border-red-400 bg-red-50" : ""}`}
            />
          </div>
          {errors.pickup && <span className="text-xs text-red-500 mt-1 block">{errors.pickup}</span>}
        </div>

        {/* Drop / Destination */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">
            DROP / TOUR DESTINATION
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">◉</span>
            <input
              value={form.drop}
              onChange={(e) => setForm({ ...form, drop: e.target.value })}
              placeholder="e.g. Mussoorie / Rishikesh / Nainital"
              className={`${inputBase} pl-9 ${errors.drop ? "border-red-400 bg-red-50" : ""}`}
            />
          </div>
          {errors.drop && <span className="text-xs text-red-500 mt-1 block">{errors.drop}</span>}
        </div>

        {/* Dates */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">
            TRAVEL DATE
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className={`${inputBase} ${errors.date ? "border-red-400" : ""}`}
          />
          {errors.date && <span className="text-xs text-red-500 mt-1 block">{errors.date}</span>}
        </div>

        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">
            RETURN DATE (OPTIONAL)
          </label>
          <input
            type="date"
            value={form.returnDate}
            onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
            className={inputBase}
          />
        </div>

        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">PICKUP TIME (OPTIONAL)</label>
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className={inputBase}
          />
        </div>

        {/* Tour / Ride Type */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">TOUR / SERVICE TYPE</label>
          <select
            required
            value={form.rideType}
            onChange={(e) => setForm({ ...form, rideType: e.target.value })}
            className={inputBase}
          >
            <option value="" disabled>Select a route or service</option>
            <option>Dehradun to Delhi</option>
            <option>Delhi to Dehradun</option>
            <option>Haridwar to Delhi</option>
            <option>Delhi to Haridwar</option>
            <option>Rishikesh to Delhi</option>
            <option>Delhi to Rishikesh</option>
            <option>Mussoorie to Delhi</option>
            <option>Delhi to Mussoorie</option>
            <option>Chandigarh to Dehradun</option>
            <option>Dehradun to Chandigarh</option>
            <option disabled>──────────</option>
            <option>Dehradun Sightseeing (Robber’s Cave &amp; Loop)</option>
            <option>Mussoorie Scenic Tour</option>
            <option>Uttarakhand Jungle Safari (Rajaji National Park / Jim Corbett National Park)</option>
            <option>Wedding Cab &amp; Guest Transfer Service</option>
            <option>Jolly Grant Airport (DED) Transfer</option>
            <option>Dehradun Railway Station Transfer</option>
            <option>Uttarakhand Outstation / Round Trip</option>
          </select>
        </div>

        {/* Vehicle Selection */}
        <div className="sm:col-span-2 min-w-0">
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-700 mb-2 block">CHOOSE VEHICLE</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Object.entries(VEHICLES).map(([key, vehicle]) => {
              const active = form.vehicle === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setForm({ ...form, vehicle: key as keyof typeof VEHICLES })}
                  className={`min-w-0 overflow-hidden rounded-xl border-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800] ${active ? "border-[#D4A000] bg-amber-50 shadow-sm" : "border-zinc-200 bg-white hover:border-zinc-400"}`}
                >
                  <span className="relative block h-20 w-full bg-zinc-100 sm:h-24">
                    <Image src={vehicle.image} alt={vehicle.name} fill sizes="(max-width: 640px) 45vw, 180px" className="object-contain p-1" />
                  </span>
                  <span className="block min-h-10 px-2 py-2 text-xs font-bold leading-tight text-zinc-900 sm:text-sm">{vehicle.name}</span>
                  <span className="block px-2 pb-2 text-[10px] leading-tight text-zinc-500 sm:text-xs">{vehicle.category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pax / Guests */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">TOTAL TRAVELLERS</label>
          <select value={form.passengers} onChange={(e) => setForm({ ...form, passengers: e.target.value })} className={inputBase}>
            <option value="1">1 Person</option>
            <option value="2">2 Persons (Couple)</option>
            <option value="4">3-4 Persons (Small Family)</option>
            <option value="6">5-7 Persons (Full Family / SUV)</option>
            <option value="10">8-16 Persons (Group Tour / Traveller)</option>
          </select>
        </div>

        {/* Contact details */}
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">YOUR NAME</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className={`${inputBase} ${errors.name ? "border-red-400" : ""}`}
          />
          {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>}
        </div>
        <div>
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">PHONE NUMBER</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Your 10-digit mobile number"
            className={`${inputBase} ${errors.phone ? "border-red-400" : ""}`}
          />
          {errors.phone && <span className="text-xs text-red-500 mt-1 block">{errors.phone}</span>}
        </div>

        <div className="sm:col-span-2">
          <label className="text-[11px] font-bold tracking-[0.12em] text-zinc-500 mb-1 block">ADDITIONAL DETAILS</label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Anything else we should know about your trip?"
            rows={3}
            className={inputBase}
          />
        </div>
      </div>

      {/* Vehicle information */}
      <div className="mt-3.5 w-full bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3 sm:p-3.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.1em] text-emerald-900 uppercase">
              {selected.name}
            </span>
            <span className="text-xs bg-white border border-emerald-300 px-2.5 py-0.5 rounded-full font-bold text-emerald-800 shrink-0">
              {selected.category}
            </span>
          </div>
          <p className="text-[11px] text-zinc-600">{selected.sub}</p>
          <p className="text-[10px] text-emerald-800 font-medium">✓ Ideal for: {selected.ideal}</p>
          <div className="bg-white rounded-xl py-2 px-3 border border-emerald-100 flex items-center justify-between mt-0.5">
            <span className="text-xs font-semibold text-zinc-700">Tour and travel rates:</span>
            <span className="text-xs font-bold text-emerald-900">Get a quote on enquiry</span>
          </div>
        </div>

      <button
        type="submit"
        className="mt-4 w-full bg-[#F5B800] hover:bg-[#E6AC00] text-black font-extrabold tracking-wide py-3.5 sm:py-4 rounded-full shadow-gold transition flex items-center justify-center gap-2 text-sm min-h-[48px]"
      >
        SEND FULL DETAILS ON WHATSAPP →
      </button>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <a
          href="tel:+919758156365"
          className="text-center bg-zinc-900 text-white py-3 rounded-full text-xs font-bold hover:bg-black transition min-h-[44px] flex items-center justify-center"
        >
          CALL +91 97581 56365
        </a>
        <a
          href="https://wa.me/919758156365?text=Namaste%20UK07%20Travels%2C%20I%20would%20like%20to%20plan%20a%20Uttarakhand%20trip"
          target="_blank"
          className="text-center bg-[#25D366] text-white py-3 rounded-full text-xs font-bold hover:bg-[#20b858] transition min-h-[44px] flex items-center justify-center gap-1"
        >
          <span>✆</span> WhatsApp Us
        </a>
      </div>

      <p className="text-[11px] text-center text-zinc-400 mt-2.5">
        UK07 Taxi Service • Serving Dehradun • Mussoorie • Rishikesh • Haridwar • Nainital
      </p>
    </form>
  );
}
