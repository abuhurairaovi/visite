// app/page.js
import Link from "next/link";
import doctors from "./data/doctorsData";
import DoctorCard from "./components/DoctorCard";

export default function HomePage() {
  const featured = doctors.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-blue-400 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your Doctor Online
          </h1>
          <p className="text-lg mb-8 text-blue-100">
            Find trusted doctors near you and book appointments instantly
          </p>
          <Link
            href="/doctors"
            className="bg-white text-blue-600 font-semibold px-8 py-3 
                       rounded-full hover:bg-blue-50 transition text-lg"
          >
            Find Doctors
          </Link>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Doctors</h2>
        <p className="text-gray-500 mb-8">Our top-rated specialists</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/doctors"
            className="px-8 py-3 bg-blue-600 text-white rounded-full 
                       hover:bg-blue-700 transition font-semibold"
          >
            View All Doctors
          </Link>
        </div>
      </section>
    </div>
  );
}