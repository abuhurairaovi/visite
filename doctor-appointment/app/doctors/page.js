// app/doctors/page.js
"use client";
import { useState } from "react";
import { doctors } from "../data/doctorsData";
import DoctorCard from "../components/DoctorCard";
import FilterSidebar from "../components/FilterSidebar";

export default function DoctorsPage() {
    const [selected, setSelected] = useState("All");

    const filtered =
        selected === "All"
            ? doctors
            : doctors.filter((d) => d.specialty === selected);

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">All Doctors</h1>
            <p className="text-gray-500 mb-8">Browse and book from our specialists</p>

            <div className="flex gap-8">
                {/* Sidebar */}
                <div className="w-64">
                    <FilterSidebar selected={selected} onSelect={setSelected} />
                </div>

                {/* Doctor Grid */}
                <div className="flex-1">
                    {filtered.length === 0 ? (
                        <p className="text-gray-500 mt-10 text-center">
                            এই specialty তে কোনো ডাক্তার নেই।
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((doc) => (
                                <DoctorCard key={doc.id} doctor={doc} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}