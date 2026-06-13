"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-brand-gray-border bg-brand-charcoal text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md">
                <Calendar size={22} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg font-extrabold tracking-tight text-white leading-none">
                  PINNACLE
                </span>
                <span className="text-[10px] font-semibold text-brand-orange tracking-widest uppercase">
                  Events
                </span>
              </div>
            </Link>
            <p className="text-sm text-brand-gray-medium max-w-xs mt-2">
              The premier toolkit for event creators and managers to build, host, and grow their community.
            </p>
            <p className="text-xl font-bold italic text-brand-orange-light mt-2 tracking-wide font-sans">
              Grow Eventfully.
            </p>
          </div>

          {/* Column 2: Curation */}
          <div>
            <h3 className="text-xs font-semibold text-brand-gray-medium uppercase tracking-wider mb-4">
              Curation Tools
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/create" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Create Events
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Organizer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Ticketing & Checkout
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Seat Maps & RSVPs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Find Events */}
          <div>
            <h3 className="text-xs font-semibold text-brand-gray-medium uppercase tracking-wider mb-4">
              Find Events
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/discovery" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Browse Public Events
                </Link>
              </li>
              <li>
                <Link href="/discovery?category=Music" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Concerts & Music
                </Link>
              </li>
              <li>
                <Link href="/discovery?category=Corporate" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Tech Conferences
                </Link>
              </li>
              <li>
                <Link href="/discovery?category=Food%20%26%20Drink" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Food & Wine Tasting
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Help & Academy */}
          <div>
            <h3 className="text-xs font-semibold text-brand-gray-medium uppercase tracking-wider mb-4">
              Support & Resources
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Pinnacle Academy
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Help Center & FAQs
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Pricing & Payouts
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">
                  API & Webhooks
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-brand-gray-dark pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-brand-gray-medium">
            <span>&copy; {new Date().getFullYear()} Pinnacle Labs. All rights reserved.</span>
            <span className="hidden md:inline">|</span>
            <span className="flex items-center gap-1">
              Made with <Heart size={12} className="fill-brand-orange stroke-brand-orange animate-pulse" /> in Kolkata
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-brand-gray-medium">
            <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" className="hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

