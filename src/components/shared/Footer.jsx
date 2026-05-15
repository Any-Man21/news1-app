"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Archives", href: "/archives" },
    { name: "Intelligence", href: "/intelligence" },
    { name: "Redacted Files", href: "/redacted" },
    { name: "Protocol", href: "/protocol" },
  ];

  return (
    <footer className="relative mt-20 border-t border-current/20 bg-transparent font-serif overflow-hidden">
      {/* Subtle Scanning Line Animation */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 400 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 w-full h-[1px] bg-[#b51212]/20 z-0 pointer-events-none"
      />

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand & Status Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tighter text-[#b51212]">
              The Dragon News
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-60 max-w-xs leading-relaxed">
              Global Surveillance & Information Warfare Division. All data
              transmitted is encrypted under Protocol 826.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-tighter opacity-40">
                Server Status: Uplink Active
              </span>
            </div>
          </div>

          {/* Navigation Dossier */}
          <div className="grid grid-cols-2 gap-8 md:justify-items-center">
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#b51212]">
                Navigation
              </h3>
              <ul className="space-y-2">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-mono text-[10px] uppercase opacity-60 hover:opacity-100 hover:text-[#b51212] transition-colors"
                    >
                      {`> ${link.name}`}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Clearance */}
          <div className="md:text-right space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest">
              Secure Terminal
            </h3>
            <p className="font-mono text-[10px] uppercase opacity-60">
              Encrypted Dispatch:
              <br />
              <span className="text-[#b51212] font-bold">
                HQ@DRAGON-NEWS.NET
              </span>
            </p>
            <button className="text-[10px] font-mono border border-current/20 px-4 py-2 hover:bg-[#b51212] hover:text-white transition-all uppercase tracking-widest">
              Emergency Signal
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-current/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[8px] uppercase tracking-widest opacity-30">
            © {currentYear} Dragon News Corp. All rights redacted.
          </p>
          <div className="flex gap-6 opacity-30 font-mono text-[8px] uppercase tracking-tighter">
            <span>Lat: 23.8103° N</span>
            <span>Lon: 90.4125° E</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
