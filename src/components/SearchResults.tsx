        "use client";

        import React, { useState } from "react";
        import { useRouter } from "next/navigation";
        import Image from "next/image";
        import { doctors } from "../data/mockData";
        import BookingVeiw from "./BookingVeiw";
        import DoctorInfo from "./DoctorInfo";

        interface SearchResultsProps {
        doctorId?: string;
        specialty: string;
        location: string;
        }

        function SearchResults({ specialty, location }: SearchResultsProps) {
        const router = useRouter();
        const [selectedInfoDoctorId, setSelectedInfoDoctorId] = useState<string | null>(null);
        const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);

        const filteredDoctors = doctors.filter((doctor) => {
            const matchSpecialty =
            specialty === "" ||
            specialty.toLowerCase() === "all" ||
            doctor.specialtyId.toLowerCase() === specialty.toLowerCase() ||
            doctor.specialtyName.toLowerCase().includes(specialty.toLowerCase());

            const matchLocation =
            location === "" ||
            location.toLowerCase() === "all" ||
            doctor.locationId.toLowerCase() === location.toLowerCase() ||
            doctor.locationName.toLowerCase().includes(location.toLowerCase());

            return matchSpecialty && matchLocation;
        });

        return (
            <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-stone-800">Available Clinics</h1>
                <button
                type="button"
                onClick={() => router.push("/")}
                className="text-sm font-medium text-stone-600 hover:text-stone-900 underline cursor-pointer"
                >
                ← Back to Home
                </button>
            </div>

            {filteredDoctors.length === 0 ? (
                <div className="bg-white p-8 rounded-xl text-center shadow-sm border border-stone-200">
                <p className="text-stone-600 mb-4">
                    No doctors found matching your selection.
                </p>
                <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="px-4 py-2 bg-stone-900 text-white rounded-lg text-sm font-medium cursor-pointer"
                >
                    Change Search
                </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                    <div
                    key={doctor.id}
                    className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200 flex flex-col justify-between"
                    >
                    <div className="flex items-center gap-3.5">
                        {doctor.image ? (
                        <Image
                            src={doctor.image}
                            alt={doctor.name}
                            width={56}
                            height={56}
                            onClick={() => setSelectedInfoDoctorId(doctor.id)}
                            className="w-14 h-14 rounded-full object-cover border border-stone-200 shrink-0 cursor-pointer hover:opacity-90 transition"
                        />
                        ) : (
                        <div
                            onClick={() => setSelectedInfoDoctorId(doctor.id)}
                            className="w-14 h-14 rounded-full bg-stone-100 text-stone-700 font-bold flex items-center justify-center border border-stone-200 shrink-0 cursor-pointer hover:bg-stone-200/70 transition"
                        >
                            {doctor.name.charAt(0)}
                        </div>
                        )}

                        <div
                        onClick={() => setSelectedInfoDoctorId(doctor.id)}
                        className="cursor-pointer group"
                        >
                        <h3 className="text-lg font-bold text-stone-900 group-hover:text-teal-700 leading-tight transition-colors">
                            {doctor.name}
                        </h3>
                        <p className="text-sm text-stone-500 mt-0.5">
                            {doctor.specialtyName} • {doctor.locationName}
                        </p>
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between items-center">
                        <span className="text-sm font-semibold text-stone-900">
                        {doctor.price} JOD
                        </span>
                        <button
                        type="button"
                        onClick={() => setSelectedDoctorId(doctor.id)}
                        className="px-4 py-2 bg-stone-900 text-white text-xs font-medium rounded-lg hover:bg-stone-800 transition cursor-pointer"
                        >
                        Book Now
                        </button>
                    </div>
                    </div>
                ))}
                </div>
            )}

            {selectedDoctorId && (
                <BookingVeiw
                doctorId={selectedDoctorId}
                onClose={() => setSelectedDoctorId(null)}
                />
            )}

            {selectedInfoDoctorId && (
                <DoctorInfo
                doctorId={selectedInfoDoctorId}
                onClose={() => setSelectedInfoDoctorId(null)}
                />
            )}
            </div>
        );
        }

        export default SearchResults;