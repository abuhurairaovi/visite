
"use client";
import { doctors } from "../data/doctorsData";

export default function FilterSidebar({ selected, onSelect }) {
    const specialties = ["All", ...doctors.map((d) => d.specialty)];

    return (
        <aside className="bg-white rounded-2xl shadow p-5 h-fit sticky top-20">
            <h3 className="text-gray-800 font-semibold text-lg mb-4">
                Filter by Hospital
            </h3>
            <ul className="space-y-2">
                {specialties.map((spec) => (
                    <li key={spec}>
                        <button
                            onClick={() => onSelect(spec)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition
                ${selected === spec
                                    ? "bg-blue-600 text-white font-medium"
                                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                                }`}
                        >
                            {spec}
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}













