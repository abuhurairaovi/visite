

import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <section className="bg-blue-600 text-white py-20 px-6 text-center">
                <h1 className="text-4xl font-bold mb-4">আমাদের সম্পর্কে</h1>
                <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                    DocCure — আপনার বিশ্বস্ত স্বাস্থ্যসেবা প্ল্যাটফর্ম।
                    আমরা রোগীদের সেরা ডাক্তারের সাথে সহজে সংযুক্ত করি।
                </p>
            </section>

            <section className="py-16 px-6 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">আমাদের লক্ষ্য</h2>
                        <p className="text-gray-600 text-base leading-relaxed mb-4">
                            DocCure এর লক্ষ্য হলো বাংলাদেশের প্রতিটি মানুষের কাছে
                            সহজলভ্য ও মানসম্পন্ন স্বাস্থ্যসেবা পৌঁছে দেওয়া।
                        </p>
                        <p className="text-gray-600 text-base leading-relaxed">
                            আমাদের প্ল্যাটফর্মে রয়েছে দেশের সেরা বিশেষজ্ঞ ডাক্তারগণ
                            যারা আপনার স্বাস্থ্য সমস্যা সমাধানে সদা প্রস্তুত।
                        </p>
                    </div>
                    <div className="bg-blue-50 rounded-2xl p-8 text-center">
                        <div className="text-6xl mb-4">🏥</div>
                        <h3 className="text-xl font-semibold text-blue-700 mb-2">DocCure Health Platform</h3>
                        <p className="text-gray-500 text-sm">আপনার স্বাস্থ্য, আমাদের দায়িত্ব</p>
                    </div>
                </div>
            </section>

            <section className="bg-white py-14 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <p className="text-4xl font-bold text-blue-600">৫০+</p>
                        <p className="text-gray-500 mt-2 text-sm">বিশেষজ্ঞ ডাক্তার</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold text-blue-600">১০০০+</p>
                        <p className="text-gray-500 mt-2 text-sm">সন্তুষ্ট রোগী</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold text-blue-600">২০+</p>
                        <p className="text-gray-500 mt-2 text-sm">বিশেষজ্ঞতা</p>
                    </div>
                    <div>
                        <p className="text-4xl font-bold text-blue-600">৫★</p>
                        <p className="text-gray-500 mt-2 text-sm">গড় রেটিং</p>
                    </div>
                </div>
            </section>

            <section className="py-16 px-6 max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
                    কেন DocCure বেছে নেবেন?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition">
                        <div className="text-4xl mb-4">👨‍⚕️</div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">অভিজ্ঞ ডাক্তার</h3>
                        <p className="text-gray-500 text-sm">আমাদের সকল ডাক্তার অত্যন্ত অভিজ্ঞ এবং সার্টিফাইড বিশেষজ্ঞ।</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition">
                        <div className="text-4xl mb-4">📅</div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">সহজ অ্যাপয়েন্টমেন্ট</h3>
                        <p className="text-gray-500 text-sm">মাত্র কয়েক ক্লিকে আপনার পছন্দের ডাক্তারের সাথে অ্যাপয়েন্টমেন্ট নিন।</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition">
                        <div className="text-4xl mb-4">🔒</div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">নিরাপদ ও বিশ্বস্ত</h3>
                        <p className="text-gray-500 text-sm">আপনার তথ্য সম্পূর্ণ নিরাপদ। আমরা গোপনীয়তাকে সর্বোচ্চ গুরুত্ব দিই।</p>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">আমাদের টিম</h2>
                    <p className="text-gray-500 mb-10">
                        আমরা একটি নিবেদিত দল যারা আপনার স্বাস্থ্যসেবা নিশ্চিত করতে প্রতিদিন কাজ করে যাচ্ছি।
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Dr. Imtiaz Ahmed", role: "প্রতিষ্ঠাতা ও CEO", emoji: "👨‍💼" },
                            { name: "Dr. Ovi", role: "Chief Medical Officer", emoji: "👨‍⚕️" },
                            { name: "Onik Ahmed", role: "Head of Operations", emoji: "👩‍💻" },
                        ].map((member) => (
                            <div key={member.name} className="bg-gray-50 rounded-2xl p-6">
                                <div className="text-5xl mb-3">{member.emoji}</div>
                                <h3 className="font-semibold text-gray-800">{member.name}</h3>
                                <p className="text-blue-600 text-sm mt-1">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-blue-600 text-white py-14 px-6 text-center">
                <h2 className="text-3xl font-bold mb-4">আজই শুরু করুন</h2>
                <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                    আপনার স্বাস্থ্য সমস্যার সমাধান খুঁজে পেতে এখনই আমাদের বিশেষজ্ঞ ডাক্তারদের সাথে যোগাযোগ করুন।
                </p>
                <Link
                    href="/Appointments"
                    className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-blue-50 transition"
                >
                    Find Doctors
                </Link>
            </section>
        </div>
    );
}
