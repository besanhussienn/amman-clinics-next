"use client";

import { doctors } from "@/data/mockData";
import { useEffect } from "react";
interface DoctorInfoProps {
doctorId: string;
onClose: () => void;
}

function DoctorInfo({ doctorId, onClose }: DoctorInfoProps) {
const doctor = doctors.find((d) => d.id === doctorId);

if (!doctor) {
return null;
}
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, [onClose]);
return (
<div
onClick={onClose}
className="fixed inset-0 bg-stone-950/50 backdrop-blur-[2px] flex items-center justify-center p-4 z-50">
<div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FDFBF7] border border-stone-200/90 p-6 sm:p-8 rounded-3xl shadow-2xl text-stone-800">
<button
    type="button"
    onClick={onClose}
    aria-label="Close doctor profile"
    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200/80 text-stone-500 hover:text-stone-800 flex items-center justify-center text-base font-semibold transition-colors cursor-pointer"
>
    ✕
</button>

<div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pb-6 border-b border-stone-200/80">
    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-stone-200/70 shrink-0 border border-stone-200 flex items-center justify-center">
    {doctor.image ? (
        <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-full object-cover"
        />
    ) : (
        <span className="text-2xl font-bold text-stone-500">
        {doctor.name.charAt(0)}
        </span>
    )}
    </div>

    <div className="space-y-1.5 pr-6">
    {doctor.status && (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 bg-teal-600/10 px-3 py-1 rounded-full">
        <span className="w-2 h-2 rounded-full bg-teal-600" />
        {doctor.status}
        </span>
    )}
    <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
        {doctor.name}
    </h2>
    <p className="text-sm font-medium text-stone-600">
        {doctor.specialtyName} • {doctor.locationName}
    </p>
    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 pt-0.5">
        <span className="font-semibold text-stone-800">
        ★ {doctor.rating}{" "}
        <span className="font-normal text-stone-500">
            ({doctor.reviewsCount} reviews)
        </span>
        </span>
        <span>•</span>
        <span>{doctor.experienceYears}</span>
        <span>•</span>
        <span className="font-semibold text-teal-800">
        {doctor.price} JOD
        </span>
    </div>
    </div>
</div>

<div className="py-5 space-y-5">
    <div>
    <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
        About Doctor
    </h3>
    <p className="text-sm text-stone-700 leading-relaxed bg-white/80 border border-stone-200/70 rounded-2xl p-4">
        {doctor.bio || "Specialist profile details are being updated."}
    </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="bg-white/80 border border-stone-200/70 rounded-2xl p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
        Clinic Address
        </h3>
        <p className="text-sm font-medium text-stone-800">
        {doctor.clinicAddress}
        </p>
    </div>

    <div className="bg-white/80 border border-stone-200/70 rounded-2xl p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
        Consultation Fee
        </h3>
        <p className="text-sm font-semibold text-stone-900">
        {doctor.price} JOD
        </p>
    </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="bg-white/80 border border-stone-200/70 rounded-2xl p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
        Available Days
        </h3>
        <div className="flex flex-wrap gap-1.5">
        {doctor.availableDays.map((day) => (
            <span
            key={day}
            className="text-xs font-medium bg-stone-100 text-stone-700 px-2.5 py-1 rounded-lg"
            >
            {day}
            </span>
        ))}
        </div>
    </div>

    <div className="bg-white/80 border border-stone-200/70 rounded-2xl p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2.5">
        Available Hours
        </h3>
        <div className="flex flex-wrap gap-1.5">
        {doctor.availableHours.map((hour) => (
            <span
            key={hour}
            className="text-xs font-medium bg-teal-600/10 text-teal-900 px-2.5 py-1 rounded-lg"
            >
            {hour}
            </span>
        ))}
        </div>
    </div>
    </div>
</div>

<div className="pt-4 border-t border-stone-200/80 flex justify-end">
    <button
    type="button"
    onClick={onClose}
    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 text-sm font-semibold transition-colors cursor-pointer"
    >
    Back to Results
    </button>
</div>
</div>
</div>
);
}

export default DoctorInfo;