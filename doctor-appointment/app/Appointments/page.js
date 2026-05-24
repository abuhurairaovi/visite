"use client";
import { useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import Doctorcard from "../components/DoctorCard";
import { doctors } from "../data/doctorsData";

export default function AppointmentsPage() {
    const [selected, setSelected] = useState("All");

    const filteredDoctors =
        selected === "All"
            ? doctors
            : doctors.filter((d) => d.specialty === selected);

    return (
        <div className="px-6 py-10 max-w-7xl mx-auto w-full">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">All Doctors</h1>
                <p className="text-gray-500">Browse through our specialist doctors.</p>
            </div>

            <div className="flex gap-6 items-start">
                <FilterSidebar
                    selected={selected}
                    onSelect={(spec) => setSelected(spec)}
                />

                <div className="flex-1">
                    {filteredDoctors.length === 0 ? (
                        <div className="text-center text-gray-500 py-20">
                            <p className="text-lg">এই specialty তে কোনো ডাক্তার নেই।</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredDoctors.map((doctor) => (
                                <Doctorcard key={doctor.id} doctor={doctor} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
