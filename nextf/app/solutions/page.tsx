export default function SolutionsPage(){
    return (
        <main>
        <section className="bg-white pt-24 pb-16">
            <div className="container mx-auto px-6 text-center">
                <h1 className="text-5xl font-extrabold text-gray-900 mb-4 fade-in-up">Find the Right Fit</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in-up delay-100">Customizable, scalable, and
                    affordable solutions for every type of educational institution.</p>
            </div>
        </section>

        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-semibold uppercase">Enterprise Solutions</span>
                    <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4 fade-in-up">Tailored for Your Institution
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">We provide dedicated
                        solutions that are customized to your specific needs.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col fade-in-up delay-100">
                        <div className="p-8 flex-grow">
                            <span className="text-blue-600 font-semibold uppercase">For Schools</span>
                            <h3 className="text-3xl font-extrabold text-gray-900 my-3">QsInfinity@School</h3>
                            <p className="text-gray-600 text-lg mb-6">The all-in-one ERP solution for K-12 schools. Manages
                                admissions, academics, fees, transport, exams, and stakeholder communication.</p>
                        </div>
                        <div className="p-8 bg-gray-50">
                            <a href="contact.html"
                                className="block w-full text-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300">
                                Request a Demo
                            </a>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col fade-in-up delay-200">
                        <div className="p-8 flex-grow">
                            <span className="text-purple-600 font-semibold uppercase">For Universities</span>
                            <h3 className="text-3xl font-extrabold text-gray-900 my-3">QsInfinity@University</h3>
                            <p className="text-gray-600 text-lg mb-6">A comprehensive platform for higher education. Manages
                                complex academic structures, multiple campuses, and university administration.</p>
                        </div>
                        <div className="p-8 bg-gray-50">
                            <a href="contact.html"
                                className="block w-full text-center bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition duration-300">
                                Contact Sales
                            </a>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col fade-in-up delay-300">
                        <div className="p-8 flex-grow">
                            <span className="text-green-600 font-semibold uppercase">For Academies</span>
                            <h3 className="text-3xl font-extrabold text-gray-900 my-3">QsInfinity Open Learning</h3>
                            <p className="text-gray-600 text-lg mb-6">Flexible solutions for independent learners, coaching
                                centers, and academies. Includes live classes and proctoring tools.</p>
                        </div>
                        <div className="p-8 bg-gray-50">
                            <a href="contact.html"
                                className="block w-full text-center bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition duration-300">
                                Contact Sales
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-semibold uppercase">Flexible SaaS Pricing</span>
                    <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4 fade-in-up">Flexible Pricing Packages
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">Choose the perfect plan for
                        your institution. All plans include our core feature set.</p>
                </div>

                <div className="flex flex-col lg:flex-row justify-center gap-10">
                    <div
                        className="bg-white rounded-2xl shadow-2xl border-2 border-blue-600 w-full lg:w-1/3 overflow-hidden fade-in-up delay-100">
                        <div className="p-8">
                            <h3 className="text-2xl font-semibold text-gray-800 text-center mb-2">Prepaid Pro</h3>
                            <p className="text-center text-gray-500 mb-6">Fixed pricing for a set limit.</p>
                            <p className="text-center text-5xl font-bold text-blue-600 mb-6">$99.00</p>
                            <p className="text-center text-gray-600 mb-4">/ 30 Days</p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center">
                                    <svg className="w-5 h-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg"
                                        fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"><strong>99</strong> Staff Limit</span>
                                </li>
                                <li className="flex items-center">
                                    <svg className="w-5 h-5 text-green-500 mr-2" xmlns="http://www.w3.org/2000/svg"
                                        fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                    <span className="text-gray-700"><strong>2,999</strong> Student Limit</span>
                                </li>
                            </ul>
                            <a href="#"
                                className="block w-full text-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300">Get
                                Started</a>
                        </div>
                    </div>

                    <div className="lg:w-2/3 fade-in-up delay-200">
                        <h3 className="text-2xl font-semibold text-gray-800 text-center mb-6">Postpaid Plans (Pay Per User)
                        </h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gray-50 rounded-lg shadow-lg border border-gray-200 flex flex-col">
                                <div className="p-6 flex-grow">
                                    <h3 className="text-xl font-semibold text-gray-800 text-center mb-4">Basic</h3>
                                    <p className="text-center text-3xl font-bold text-gray-800">$0.02</p>
                                    <p className="text-center text-gray-500 mb-4">Per Student / 30 Days</p>
                                    <p className="text-center text-3xl font-bold text-gray-800">$0.02</p>
                                    <p className="text-center text-gray-500 mb-4">Per Staff / 30 Days</p>
                                </div>
                                <div className="p-6 bg-gray-100 border-t"><a href="#"
                                        className="block w-full text-center bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition duration-300">Get
                                        Started</a></div>
                            </div>
                            <div className="bg-gray-50 rounded-lg shadow-lg border border-gray-200 flex flex-col">
                                <div className="p-6 flex-grow">
                                    <h3 className="text-xl font-semibold text-gray-800 text-center mb-4">Standard</h3>
                                    <p className="text-center text-3xl font-bold text-gray-800">$1.00</p>
                                    <p className="text-center text-gray-500 mb-4">Per Student / 30 Days</p>
                                    <p className="text-center text-3xl font-bold text-gray-800">$4.00</p>
                                    <p className="text-center text-gray-500 mb-4">Per Staff / 30 Days</p>
                                </div>
                                <div className="p-6 bg-gray-100 border-t"><a href="#"
                                        className="block w-full text-center bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition duration-300">Get
                                        Started</a></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-24 bg-gray-50 p-12 rounded-2xl fade-in-up">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Need a Custom Package?</h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">Tailor your experience with our custom
                        package options. From personalized services to bespoke solutions, we offer flexibility to meet
                        your unique needs.</p>
                    <a href="contact.html"
                        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition duration-300 text-lg">Get
                        In Touch</a>
                </div>

                <div className="py-24">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-gray-900 mb-4 fade-in-up">All Plans Are Power-Packed
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">Every plan, from Prepaid
                            to Enterprise, includes our core feature suite:</p>
                    </div>
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div className="fade-in-up delay-100">
                                <p className="font-semibold text-lg text-gray-700">Student Management</p>
                            </div>
                            <div className="fade-in-up delay-100">
                                <p className="font-semibold text-lg text-gray-700">Academics & Timetables</p>
                            </div>
                            <div className="fade-in-up delay-100">
                                <p className="font-semibold text-lg text-gray-700">Fee Management</p>
                            </div>
                            <div className="fade-in-up delay-100">
                                <p className="font-semibold text-lg text-gray-700">Student/Parent App</p>
                            </div>
                            <div className="fade-in-up delay-200">
                                <p className="font-semibold text-lg text-gray-700">Teacher/Staff App
                                </p>
                            </div>
                            <div className="fade-in-up delay-200">
                                <p className="font-semibold text-lg text-gray-700">Communication Module</p>
                            </div>
                            <div className="fade-in-up delay-200">
                                <p className="font-semibold text-lg text-gray-700">Exam & Assignment Mgt.</p>
                            </div>
                            <div className="fade-in-up delay-200">
                                <p className="font-semibold text-lg text-gray-700">Attendance Mgt.</p>
                            </div>
                            <div className="fade-in-up delay-300">
                                <p className="font-semibold text-lg text-gray-700">ID Card Generation</p>
                            </div>
                            <div className="fade-in-up delay-300">
                                <p className="font-semibold text-lg text-gray-700">Staff & Leave Mgt.</p>
                            </div>
                            <div className="fade-in-up delay-300">
                                <p className="font-semibold text-lg text-gray-700">Basic Transportation</p>
                            </div>
                            <div className="fade-in-up delay-300">
                                <p className="font-semibold text-lg text-gray-700">24/7 Support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </main>
    );
}