"use client";

import { useState } from "react";
import { doctors, bookings } from "@/data/mockData";

interface BookingVeiwProps {
  onClose: () => void;
  specialty?: string;
  location?: string;
  doctorId: string;
}

function BookingVeiw({ onClose, doctorId }: BookingVeiwProps) {
  const doctor = doctors.find((d) => d.id === doctorId);
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedDay || !selectedTime) {
      onClose();
      return;
    }

    const formData = new FormData(e.currentTarget);

    bookings.push({
      id: Date.now().toString(),
      doctorId: doctorId,
      doctorName: doctor?.name || "",
      clinicAddress: doctor?.clinicAddress || "",
      patientName: String(formData.get("patientName") || ""),
      phone: String(formData.get("phone") || ""),
      day: selectedDay,
      time: selectedTime,
    });

    console.log("All bookings so far:", bookings);

    setIsConfirmed(true);
    setTimeout(() => {
      onClose();
    }, 6000);
  };

  return (
    <div
    // onClick={onClose}
    className="fixed inset-0 bg-stone-950/50 backdrop-blur-[2px] flex items-center justify-center p-4 z-50">
      <div className="relative w-full max-w-lg bg-[#FDFBF7] border border-stone-200/90 p-6 sm:p-7 rounded-3xl shadow-2xl text-stone-800 transition-all">
        {/* زر الإغلاق */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200/80 text-stone-500 hover:text-stone-800 flex items-center justify-center text-base font-semibold transition-colors cursor-pointer"
        >
          ✕
        </button>

        {/* عنوان المودال */}
        <div className="text-center mb-6 pr-6 pl-6">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-teal-800 bg-teal-600/10 px-3 py-1 rounded-full mb-2">
            Appointment Request
          </span>
          <h2 className="text-stone-900 text-2xl sm:text-3xl font-bold tracking-tight">
            Book here
          </h2>
          {doctor && (
            <p className="text-sm text-stone-500 mt-1">
              with <span className="font-semibold text-stone-700">{doctor.name}</span>
              {doctor.clinicAddress ? ` • ${doctor.clinicAddress}` : ""}
            </p>
          )}
        </div>

        {isConfirmed ? (
          <div className="py-8 px-4 text-center space-y-3 bg-white/80 border border-stone-200/70 rounded-2xl">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-600/15 text-teal-700 flex items-center justify-center text-xl font-bold">
              ✓
            </div>
            <p className="text-lg font-bold text-stone-900">
              Booking Confirmed!
            </p>
            <p className="text-sm text-stone-600 leading-relaxed max-w-sm mx-auto">
              Your appointment with{" "}
              <span className="font-semibold text-stone-800">{doctor?.name}</span>{" "}
              on <span className="font-semibold text-stone-800">{selectedDay}</span>{" "}
              at <span className="font-semibold text-stone-800">{selectedTime}</span>{" "}
              has been recorded.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* اسم المريض */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-stone-600 mb-1.5">
                Full Name
              </label>
              <input
                name="patientName"
                type="text"
                placeholder="Enter your name"
                className="w-full bg-white border border-stone-300/90 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all"
              />
            </div>

            {/* رقم الهاتف */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-stone-600 mb-1.5">
                Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                placeholder="079XXXXXXX"
                className="w-full bg-white border border-stone-300/90 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition-all"
              />
            </div>

            {/* اختيار اليوم والوقت */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-stone-600 mb-1.5">
                  Select Day
                </label>
                <select
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                  className="w-full bg-white border border-stone-300/90 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-all cursor-pointer"
                >
                  <option value="">Choose a day</option>
                  {doctor?.availableDays?.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-stone-600 mb-1.5">
                  Select Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full bg-white border border-stone-300/90 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 outline-none transition-all cursor-pointer"
                >
                  <option value="">Choose a time</option>
                  {doctor?.availableHours?.map((hour) => (
                    <option key={hour} value={hour}>
                      {hour}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* زر التأكيد */}
            <button
              type="submit"
              className="w-full mt-2 bg-teal-700 hover:bg-teal-800 active:scale-[0.99] text-white font-semibold py-3 rounded-xl text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              Confirm Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default BookingVeiw;