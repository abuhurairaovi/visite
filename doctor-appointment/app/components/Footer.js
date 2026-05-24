export default function Footer() {

    return (

        <footer className="bg-gray-900 text-gray-300 py-10 mt-16" id="contact">

            <div className="max-w-6xl max-auto px-4 grid grid-cols-3 gap-8">

                <div>


                    <h3 className="text-white text-xl font-bold mb-3" >DocBooks</h3>
                    <p className="text-sm text-gray-400">
                        Find the book trusted doctors near you.
                        your health is our priority.
                    </p>
                </div>



                <div>

                    <h4 className="text-white font-semibold mb-3">Quick links</h4>
                    <ul className="space-y-2 text-sm">

                        <li>
                            <a href="/" className="text-white transition">Home</a>
                        </li>

                        <li>
                            <a href="/doctors" className="text-white transition">all doctors</a>
                        </li>

                        <li>
                            <a href="#contact" className="text-white transition">contact</a>
                        </li>



                    </ul>
                </div>

                <div>

                    <h4 className="text-white font-semibold mb-3">contact us</h4>
                    <ul>
                        <li>📧 support@docbook.com</li>
                        <li>📞 +880 1700-000000</li>
                        <li>📍 Dhaka, Bangladesh</li>

                    </ul>


                </div>


            </div>

            {/* bottom bar  */}
            <div className="border-t border-gray-700  mt-8 pt-6 text-center text-sm text-gray-500">

                © {new Date().getFullYear()} DocBook. All rights reserved.

            </div>




        </footer>










    );







}