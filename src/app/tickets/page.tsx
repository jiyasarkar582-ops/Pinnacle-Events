"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { Ticket, Calendar as CalendarIcon, MapPin, Printer, Inbox, ChevronRight } from "lucide-react";

export default function AttendeeTickets() {
  const { orders, events, currentUser } = useApp();

  // Filter orders purchased by current user email (normalize case/whitespace for reliable comparison)
  const normalizedUserEmail = currentUser?.email?.toLowerCase().trim() ?? "";
  const safeOrders = Array.isArray(orders) ? orders : [];
  const userOrders = safeOrders.filter((o) => o.buyerEmail?.toLowerCase().trim() === normalizedUserEmail);

  return (
    <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Title */}
        <div className="text-left mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-extrabold text-brand-charcoal uppercase tracking-tight">My Purchased Tickets</h1>
          <p className="text-xs text-brand-gray-medium mt-1">
            Access your active registrations, receipt invoices, and check-in QR codes.
          </p>
        </div>

        {/* Orders list */}
        {userOrders.length > 0 ? (
          <div className="space-y-6 animate-fade-in-up">
            {userOrders.map((ord) => {
              const linkedEvent = events.find((e) => e.id === ord.eventId);
              const eventBanner = linkedEvent?.bannerImage || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop";
              const isRefunded = ord.paymentStatus === "Refunded";

              return (
                <div 
                  key={ord.id} 
                  className={`bg-white rounded-3xl border border-brand-gray-border/60 shadow-sm overflow-hidden text-left ${
                    isRefunded ? "opacity-60 border-red-200" : ""
                  }`}
                >
                  
                  {/* Order Top Banner brief */}
                  <div className="bg-brand-gray-light/50 px-6 py-4 border-b border-brand-gray-border/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <p className="text-[10px] text-brand-gray-medium font-bold uppercase tracking-wider">Order Reference</p>
                      <p className="text-sm font-extrabold text-brand-charcoal">
                        {ord.id} &bull; <span className="font-semibold text-brand-gray-medium">{ord.purchaseDate}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        isRefunded 
                          ? "bg-red-100 text-red-700" 
                          : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {ord.paymentStatus}
                      </span>
                      <button 
                        onClick={() => window.print()}
                        className="p-2 border border-brand-gray-border bg-white rounded-lg hover:bg-brand-gray-light text-brand-charcoal"
                        title="Print this order"
                      >
                        <Printer size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Event Details Card Row */}
                  <div className="p-6 flex flex-col md:flex-row gap-6 items-start">
                    <img 
                      src={eventBanner} 
                      alt={ord.eventTitle} 
                      className="h-24 w-36 rounded-xl object-cover border border-brand-gray-border/50 flex-shrink-0"
                    />
                    
                    <div className="flex-grow space-y-2">
                      <h3 className="text-lg font-extrabold text-brand-charcoal hover:text-brand-orange transition-colors">
                        <Link href={`/event/${ord.eventId}`}>{ord.eventTitle}</Link>
                      </h3>
                      <p className="text-xs font-semibold text-brand-orange flex items-center gap-1">
                        <CalendarIcon size={12} />
                        {linkedEvent ? new Date(linkedEvent.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : ord.eventDate}
                        {linkedEvent && ` at ${linkedEvent.time}`}
                      </p>
                      <p className="text-xs text-brand-gray-medium flex items-center gap-1 truncate max-w-md">
                        <MapPin size={12} />
                        {linkedEvent?.location || "Virtual Zoom Link"}
                      </p>
                    </div>
                  </div>

                  {/* Individual Attendee Tickets list */}
                  <div className="px-6 pb-6 border-t border-brand-gray-light pt-6 space-y-4">
                    <h4 className="text-xs font-bold text-brand-gray-medium uppercase tracking-wider">Registered Attendees</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(Array.isArray(ord.attendees) ? ord.attendees : []).map((att) => (
                        <div 
                          key={att.id} 
                          className="border border-brand-gray-border/60 rounded-2xl p-4 bg-brand-gray-light/10 flex items-center justify-between gap-4"
                        >
                          <div>
                            <span className="bg-brand-charcoal text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {att.ticketName}
                            </span>
                            <p className="font-bold text-brand-charcoal text-sm mt-1.5">{att.name}</p>
                            <p className="text-[10px] text-brand-gray-medium truncate mt-0.5">{att.email}</p>
                            <span className={`inline-block mt-2 text-[9px] font-bold uppercase ${
                              att.status === "Checked-in" 
                                ? "text-emerald-600" 
                                : att.status === "Refunded"
                                  ? "text-red-500"
                                  : "text-blue-600"
                            }`}>
                              Status: {att.status}
                            </span>
                          </div>

                          {/* QR check-in display */}
                          {!isRefunded && (
                            <div className="flex-shrink-0 flex flex-col items-center gap-1">
                              <div className="h-20 w-20 bg-white border border-brand-gray-border p-1.5 rounded-lg flex items-center justify-center shadow-xs">
                                <svg className="h-full w-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <rect width="25" height="25" fill="#161719"/>
                                  <rect x="5" y="5" width="15" height="15" fill="white"/>
                                  <rect x="9" y="9" width="7" height="7" fill="#161719"/>
                                  
                                  <rect x="75" width="25" height="25" fill="#161719"/>
                                  <rect x="80" y="5" width="15" height="15" fill="white"/>
                                  <rect x="84" y="9" width="7" height="7" fill="#161719"/>

                                  <rect y="75" width="25" height="25" fill="#161719"/>
                                  <rect x="5" y="80" width="15" height="15" fill="white"/>
                                  <rect x="9" y="84" width="7" height="7" fill="#161719"/>

                                  {/* Random bits */}
                                  <rect x="35" y="10" width="15" height="4" fill="#161719"/>
                                  <rect x="60" y="15" width="8" height="4" fill="#161719"/>
                                  <rect x="40" y="25" width="25" height="4" fill="#161719"/>
                                  <rect x="30" y="35" width="45" height="4" fill="#161719"/>
                                  
                                  <rect x="10" y="55" width="30" height="4" fill="#161719"/>
                                  <rect x="45" y="55" width="15" height="4" fill="#161719"/>
                                  <rect x="30" y="65" width="40" height="4" fill="#161719"/>
                                  
                                  <rect x="35" y="80" width="20" height="4" fill="#161719"/>
                                  <circle cx="85" cy="85" r="4" fill="#161719" />
                                </svg>
                              </div>
                              <span className="text-[7px] font-bold text-brand-gray-medium">
                                {att.id}
                              </span>
                            </div>
                          )}

                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-brand-gray-border/60 p-16 text-center shadow-sm max-w-xl mx-auto flex flex-col items-center justify-center animate-fade-in-up">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange mb-6">
              <Inbox size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-charcoal">No Purchased Tickets</h3>
            <p className="text-sm text-brand-gray-medium max-w-sm mt-2 leading-relaxed">
              We couldn&apos;t find any purchased tickets linked to your current email ({currentUser?.email}). Toggle roles or explore our event listings!
            </p>
            <div className="flex gap-4 mt-8">
              <Link
                href="/discovery"
                className="rounded-xl bg-brand-orange px-5 py-3 text-xs font-bold text-white shadow-md transition-all hover:bg-brand-orange-dark"
              >
                Browse Public Events
              </Link>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
