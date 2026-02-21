import "./globals.css";
import { Inter } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",           // better font loading experience
  weight: ["400","300", "400", "500", "600", "700"], // add weights you need
});

export const metadata = {
  title: {
    default: "Baitul Hikmah",              // fallback / home
    template: "%s - Baitul Hikmah",        // child pages will use this pattern
  },
  description: "A research-oriented platform fostering knowledge and wisdom",
  // You can add more shared metadata here (icons, openGraph, twitter, etc.)
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
