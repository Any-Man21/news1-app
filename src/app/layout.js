// import dns from "node:dns";
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "The Dragon News - Unleashing the Power of Truth",
  description: "The Dragon News - Unleashing the Power of Truth",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className={`${poppins.className} min-h-screen flex flex-col relative overflow-x-hidden touch-manipulation`}>
        
        {/* Background Texture - Fixed so it doesn't push content */}
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-0" />

        

        {/* THE FIX: 
            1. 'flex-grow' stretches this container to fill all empty space.
            2. Footer is OUTSIDE this main tag.
            3. No extra margins/paddings on the bottom.
        */}
        <main className="flex-grow flex flex-col items-center justify-center relative z-10 px-4 py-8">
          {children}
        </main>

        {/* Footer is now a direct sibling to <main>, pinning it to the absolute bottom */}
        <Footer />
        
      </body>
    </html>
  );
}