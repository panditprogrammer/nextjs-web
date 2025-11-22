import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import Script from "next/script";
import Footer from "./components/Footer";
import "./styles/globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "First Next App",
  description: "my first next app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>

      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>


      <body className="font-inter">

        <Header />
        {children}
        <Footer />

        {/* jQuery – if you need it */}
        <Script src="https://code.jquery.com/jquery-3.7.1.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
