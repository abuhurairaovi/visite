// app/doctors/[id]/page.js
import doctors from "../../data/doctorsData";
import BookingSection from "../../components/BookingSection";
import { notFound } from "next/navigation";

export default function DoctorDetailPage({ params }) {
    const doctor = doctors.find((d) => d.id === params.id);

    if (!doctor) return notFound();

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">

            {/* Doctor Profile */}
            <div className="bg-white rounded-2xl shadow p-6 flex gap-6 mb-8">
                <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-40 h-40 rounded-2xl object-cover"
                />
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
                    <p className="text-blue-500 font-medium mt-1">{doctor.specialty}</p>

                    <div className="flex flex-wrap gap-3 mt-4 text-sm">
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                            ⭐ {doctor.rating} Rating
                        </span>
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full">
                            🏥 {doctor.experience} Experience
                        </span>
                        <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
                            💰 ৳{doctor.fees} / Visit
                        </span>
                    </div>

                    <p className="text-gray-600 mt-4">{doctor.about}</p>

                    {/* Available Slots */}
                    <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                            Available Slots:
                        </p>
                        <div className="flex gap-2 flex-wrap">
                            {doctor.slots.map((slot) => (
                                <span
                                    key={slot}
                                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                                >
                                    🕐 {slot}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Form */}
            <BookingSection doctor={doctor} />

        </div>
    );
}