// app/components/BookingSection.js
"use client";
import { useState } from "react";

export default function BookingSection({ doctor }) {
    const [form, setForm] = useState({
        name: "", phone: "", date: "", time: "", message: ""
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.phone || !form.date || !form.time) {
            alert("সব required field পূরণ করো।");
            return;
        }
        setLoading(true);
        await new Promise((res) => setTimeout(res, 1000));
        setLoading(false);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h3 className="text-xl font-semibold text-green-700 mb-2">
                    Appointment Booked!
                </h3>
                <p className="text-gray-600">
                    ধন্যবাদ <strong>{form.name}</strong>!{" "}
                    <strong>{doctor.name}</strong> এর সাথে{" "}
                    <strong>{form.date}</strong> তারিখে{" "}
                    <strong>{form.time}</strong> এ appointment confirm হয়েছে।
                </p>
                <p className="text-gray-500 text-sm mt-2">
                    Fees: ৳{doctor.fees}
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="mt-5 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    আবার Book করো
                </button>
            </div>
        );
    }

    return (
        <div id="booking" className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {doctor.name} এর সাথে Appointment Book করো
            </h2>
            <p className="text-gray-500 text-sm mb-6">
                🏥 {doctor.specialty} &nbsp;|&nbsp; 💰 ৳{doctor.fees} / Visit
            </p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        পুরো নাম *
                    </label>
                    <input
                        type="text" name="name" value={form.name}
                        onChange={handleChange} placeholder="তোমার নাম"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                    </label>
                    <input
                        type="tel" name="phone" value={form.phone}
                        onChange={handleChange} placeholder="+880 1700-000000"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        তারিখ *
                    </label>
                    <input
                        type="date" name="date" value={form.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* doctor.slots থেকে time আসছে */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        সময় *
                    </label>
                    <select
                        name="time" value={form.time}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="">সময় বেছে নাও</option>
                        {doctor.slots.map((slot) => (
                            <option key={slot} value={slot}>
                                {slot}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        বার্তা (optional)
                    </label>
                    <textarea
                        name="message" value={form.message}
                        onChange={handleChange} rows={3}
                        placeholder="সমস্যা সংক্ষেপে লেখো..."
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    />
                </div>

                <div className="md:col-span-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white rounded-lg py-3 font-semibold 
                       hover:bg-blue-700 transition disabled:opacity-60"
                    >
                        {loading ? "Booking..." : "Appointment Confirm করো"}
                    </button>
                </div>

            </form>
        </div>
    );
}