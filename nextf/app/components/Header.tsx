"use client";

import Link from "next/link";
import { useState } from "react";


export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div>
                    <Link onClick={() => setMobileOpen(false)} href="/" className="text-3xl font-bold text-blue-600">QsInfinity</Link>
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    <Link onClick={() => setMobileOpen(false)} href="/" className="text-blue-600 font-semibold">Home</Link>
                    <Link onClick={() => setMobileOpen(false)} href="/about-us" className="text-gray-600 hover:text-blue-600 transition duration-300">About Us</Link>
                    <Link onClick={() => setMobileOpen(false)} href="/features" className="text-gray-600 hover:text-blue-600 transition duration-300">Modules</Link>
                    <Link onClick={() => setMobileOpen(false)} href="/solutions" className="text-gray-600 hover:text-blue-600 transition duration-300">Solutions</Link>
                    <Link onClick={() => setMobileOpen(false)} href="/contact-us"
                        className="bg-blue-600 text-white font-medium py-2 px-5 rounded-lg hover:bg-blue-700 transition duration-300">Get
                        a Demo</Link>
                </div>

                <div className="md:hidden">
                    <button id="mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} className="text-gray-700 focus:outline-none">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                </div>
            </nav>

            <div className={`md:hidden bg-white shadow-xl transition-all duration-300 overflow-hidden ${mobileOpen ? "max-h-96" : "max-h-0"
                }`} >
                <Link onClick={() => setMobileOpen(false)} href="/" className="block px-6 py-3 text-blue-600 font-semibold">Home</Link>
                <Link onClick={() => setMobileOpen(false)} href="/about-us" className="block px-6 py-3 text-gray-600 hover:text-blue-600">About Us</Link>
                <Link onClick={() => setMobileOpen(false)} href="/features" className="block px-6 py-3 text-gray-600 hover:text-blue-600">Modules</Link>
                <Link onClick={() => setMobileOpen(false)} href="/solutions" className="block px-6 py-3 text-gray-600 hover:text-blue-600">Solutions</Link>
                <Link onClick={() => setMobileOpen(false)} href="/contact-us" className="block px-6 py-3 text-gray-600 hover:text-blue-600">Get a Demo</Link>
            </div>
        </header>
    );
}