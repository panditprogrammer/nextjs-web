import Link from "next/link";


export default function Footer() {

    return (
        <>
            <footer className="bg-gray-900 text-gray-400">
                <div className="container mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">QsInfinity</h3>
                        <p className="text-gray-400">
                            AI-powered integrated platform for the end-to-end management
                            of the education ecosystem.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                            <li><Link href="/about-us" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/features" className="hover:text-white transition">features</Link></li>
                            <li><Link href="/solutions" className="hover:text-white transition">Solutions</Link></li>
                            <li><Link href="/contact-us" className="hover:text-white transition">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Our Solutions</h4>
                        <ul className="space-y-3">
                            <li><Link href="/solutions" className="hover:text-white transition">QsInfinity@School</Link></li>
                            <li><Link href="/features" className="hover:text-white transition">QsInfinity Busfleet</Link></li>
                            <li><Link href="/features" className="hover:text-white transition">QsInfinity Proctor</Link></li>
                            <li><Link href="/features" className="hover:text-white transition">QsInfinity Liveclass</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Get In Touch</h4>
                        <ul className="space-y-3">
                            {/* Phone */}
                            <li className="flex items-start">
                                <span className="mt-1 mr-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.49 1.49c-1.97-1.106-3.657-2.793-4.763-4.763l1.49-1.49a.75.75 0 0 0 .417-1.173L6.837 3.602a.75.75 0 0 0-1.09-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                                    </svg>
                                </span>
                                +91 83404 60297
                            </li>

                            {/* Email */}
                            <li className="flex items-start">
                                <span className="mt-1 mr-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                    </svg>
                                </span>
                                panditprogrammer@gmail.com
                            </li>

                            {/* Location */}
                            <li className="flex items-start">
                                <span className="mt-1 mr-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                    </svg>
                                </span>
                                Ara, Bihar, India
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="bg-gray-950">
                    <div className="container mx-auto px-6 py-4 text-center text-gray-500">
                        <p>© 2025 QsInfinity. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
