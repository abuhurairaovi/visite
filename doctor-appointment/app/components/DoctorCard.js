import Link from "next/link";


export default function Doctorcard({ doctor }) {

    return (


        <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col gap-3">

            <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-48 object-cover rounded-xl"
            />

            <div>
                <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
                <p className="text-blue-500 text-sm font-medium">{doctor.specialty}</p>
                <p className="text-gray-500 text-sm">🏥 {doctor.specialty}</p>
            </div>


            <div className="flex items-center justify-between text-sm text-gray-600">
                <span>⭐ {doctor.rating}</span>
                <span>🕐 {doctor.experience}</span>
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    Available
                </span>
            </div>

            <div className="text-sm text-gray-700 font-medium">
                💰 ৳{doctor.fees} / Visit
            </div>


            <div className="flex gap-2 mt-auto">
                <Link
                    href={`/doctors/${doctor.id}`}
                    className="flex-1 text-center border border-blue-500 text-blue-500 
                     rounded-lg py-2 text-sm hover:bg-blue-50 transition"
                >
                    View Profile
                </Link>
                <Link
                    href={`/doctors/${doctor.id}#booking`}
                    className="flex-1 text-center bg-blue-600 text-white 
                     rounded-lg py-2 text-sm hover:bg-blue-700 transition"
                >
                    Book Now
                </Link>
            </div>















        </div>










    );







}