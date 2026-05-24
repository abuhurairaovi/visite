import Link from "next/link";
import { Stethoscope } from "lucide-react";
export default function Nabvar() {
    return (

        <nav className="bg-white border-b border-gray-100 shadow-sm  sticky top-0 z-50">

            <div className="max-w-7xl max-auto px-4 sm:px6 lg:px-8">
                <div className="flex justify-between h-16 items-center">


                    {/*logo section */}

                    <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">

                        <Stethoscope className="h-6 w-6" />

                        <span>DocCure</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-gray-600">
                        <Link href="/" className="hover:text-blue-600 transition-colors">
                            home
                        </Link>


                        <Link href="/Appointments" className="hover:text-blue-600 transition-colors" >
                            Appointments
                        </Link>



                        <Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link>



                        <Link href="/doctors" className="hover:text-blue-600 transition-colors" >
                            Find Doctors
                        </Link>

                        <Link href="#contact" className="hover:text-blue-600 transition">Contact</Link>

                    </div>


                    {/* Action Button */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/signup"
                            className="hidden sm:block text-gray-600 hover:text-blue-600 font-medium transition-colors"
                        >
                            Sign up
                        </Link>

                        <Link
                            href="/signin"
                            className="hidden sm:block text-gray-600 hover:text-blue-600"
                        >
                            Sign In
                        </Link>



                        <Link
                            href="/doctors"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium shadow-md hover:shadow-lg transition-all text-sm"
                        >
                            Book Now
                        </Link>
                    </div>






                </div>








            </div>





        </nav>




    );


}