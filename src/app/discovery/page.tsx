"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { Search, MapPin, Calendar as CalendarIcon, SlidersHorizontal, Info, Inbox } from "lucide-react";

function DiscoveryContent() {
  const { events } = useApp();
  const searchParams = useSearchParams();

  // State filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [priceType, setPriceType] = useState("All"); // All, Free, Paid

  // Pre-fill category from URL query parameters if present
  useEffect(() => {
    if (searchParams) {
      const cat = searchParams.get("category");
      if (cat) {
        setSelectedCategory(decodeURIComponent(cat));
      } else {
        setSelectedCategory("All");
      }
    }
  }, [searchParams]);

  // Unique categories
  const categories = ["All", "Music", "Corporate", "Food & Drink", "Performing Arts", "Charity & Meetups"];

  // Filtered Events logic
  const filteredEvents = events.filter((evt) => {
    // 1. Text Search
    const matchesSearch = 
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Category Filter
    const matchesCategory = selectedCategory === "All" || evt.category === selectedCategory;

    // 3. Type Filter
    const matchesType = selectedType === "All" || evt.type === selectedType;

    // 4. Ticket Price Filter
    const hasFree = evt.tickets.some((t) => t.price === 0);
    const hasPaid = evt.tickets.some((t) => t.price > 0);
    
    let matchesPrice = true;
    if (priceType === "Free") {
      matchesPrice = hasFree;
    } else if (priceType === "Paid") {
      matchesPrice = hasPaid;
    }

    // Only show published events in discovery
    const isPublished = evt.status === "Published";

    return matchesSearch && matchesCategory && matchesType && matchesPrice && isPublished;
  });

  return (
    <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Top Header */}
        <div className="text-left mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-extrabold text-brand-charcoal uppercase tracking-tight sm:text-4xl">
            Explore Events
          </h1>
          <p className="text-brand-gray-medium mt-1">
            Discover outstanding concerts, culinary meetups, and conferences hosted in your city or virtually.
          </p>
        </div>

        {/* Search and Filters Hub */}
        <div className="bg-white rounded-2xl border border-brand-gray-border/60 p-5 shadow-sm mb-10 flex flex-col gap-6 animate-fade-in-up">
          
          {/* Row 1: Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-brand-gray-medium" />
            <input
              type="text"
              placeholder="Search by event title, keywords, location, or organizers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none transition-all text-sm"
            />
          </div>

          {/* Row 2: Badges & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-gray-light pt-4">
            
            {/* Category Badges */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                    selectedCategory === cat
                      ? "bg-brand-charcoal border-brand-charcoal text-white shadow-sm"
                      : "bg-white border-brand-gray-border text-brand-gray-medium hover:text-brand-charcoal hover:bg-brand-gray-light"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Select Dropdowns */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Event Type Filter */}
              <div className="flex items-center gap-1.5 bg-brand-gray-light/60 px-3 py-1.5 rounded-xl border border-brand-gray-border/40">
                <span className="text-[10px] uppercase font-bold text-brand-gray-medium tracking-wider">Type:</span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-transparent text-xs font-bold text-brand-charcoal outline-none cursor-pointer"
                >
                  <option value="All">All formats</option>
                  <option value="In-person">In-person</option>
                  <option value="Virtual">Virtual</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="flex items-center gap-1.5 bg-brand-gray-light/60 px-3 py-1.5 rounded-xl border border-brand-gray-border/40">
                <span className="text-[10px] uppercase font-bold text-brand-gray-medium tracking-wider">Ticket:</span>
                <select
                  value={priceType}
                  onChange={(e) => setPriceType(e.target.value)}
                  className="bg-transparent text-xs font-bold text-brand-charcoal outline-none cursor-pointer"
                >
                  <option value="All">All prices</option>
                  <option value="Free">Has Free Tier</option>
                  <option value="Paid">Has Paid Tier</option>
                </select>
              </div>

            </div>

          </div>

        </div>

        {/* Search Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-bold text-brand-gray-medium uppercase tracking-wider">
            Showing {filteredEvents.length} {filteredEvents.length === 1 ? "Event" : "Events"}
          </p>
        </div>

        {/* Results List */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => {
              const lowestPrice = evt.tickets.reduce((min, t) => t.price < min ? t.price : min, evt.tickets[0]?.price || 0);
              const isSoldOut = evt.tickets.every((t) => t.sold >= t.capacity);
              
              return (
                <Link
                  key={evt.id}
                  href={`/event/${evt.id}`}
                  className="group flex flex-col bg-white rounded-2xl border border-brand-gray-border/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-orange/30 hover:-translate-y-1 transition-all text-left"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-brand-gray-light relative">
                    <img
                      src={evt.bannerImage}
                      alt={evt.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Category Label */}
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[10px] font-bold text-brand-charcoal px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/20">
                      {evt.category}
                    </span>

                    {/* Sold out stamp */}
                    {isSoldOut && (
                      <div className="absolute inset-0 bg-brand-charcoal/40 backdrop-blur-xs flex items-center justify-center">
                        <span className="bg-brand-charcoal text-white font-extrabold tracking-widest text-xs uppercase px-4 py-2 rounded-xl border border-white/25 shadow-lg">
                          Sold Out
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Date / Time */}
                      <p className="text-xs text-brand-orange font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <CalendarIcon size={12} />
                        {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })} &bull; {evt.time}
                      </p>

                      {/* Title */}
                      <h3 className="font-extrabold text-brand-charcoal text-base mt-2.5 group-hover:text-brand-orange transition-colors line-clamp-1 leading-snug">
                        {evt.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-brand-gray-medium mt-2 line-clamp-2 leading-relaxed">
                        {evt.description}
                      </p>
                    </div>

                    {/* Meta info footer */}
                    <div className="pt-4 border-t border-brand-gray-light mt-5 flex items-center justify-between text-xs">
                      <span className="text-brand-gray-medium truncate max-w-[140px] flex items-center gap-1">
                        <MapPin size={12} className="flex-shrink-0 text-brand-gray-medium/80" />
                        {evt.location.split(',')[0]}
                      </span>
                      <span className="font-extrabold text-brand-charcoal text-sm">
                        {lowestPrice === 0 ? "Free" : `₹${lowestPrice}`}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-brand-gray-border/60 p-16 text-center shadow-sm max-w-xl mx-auto flex flex-col items-center justify-center animate-fade-in-up">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange mb-6">
              <Inbox size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-charcoal">No Events Found</h3>
            <p className="text-sm text-brand-gray-medium max-w-sm mt-2 leading-relaxed">
              We couldn&apos;t find any active listings matching &quot;{searchQuery}&quot; and filters. Try adjusting your query or category preferences.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedType("All");
                setPriceType("All");
              }}
              className="mt-6 rounded-xl border border-brand-gray-border bg-white px-5 py-2.5 text-sm font-semibold text-brand-charcoal transition-all hover:bg-brand-gray-light"
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}

export default function DiscoveryPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen bg-brand-gray-light">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
          <p className="text-brand-gray-medium font-medium">Loading Discovery...</p>
        </div>
      </div>
    }>
      <DiscoveryContent />
    </Suspense>
  );
}
