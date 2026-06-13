"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { 
  Calendar as CalendarIcon, MapPin, Share2, 
  User, Check, Heart, HelpCircle, ArrowRight,
  Clock, AlertCircle, Sparkles
} from "lucide-react";

export default function EventDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { events, submitReview, currentUser } = useApp();
  const event = events.find((e) => e.id === params.id);

  // Sticky checkout selections state
  const [ticketQuantities, setTicketQuantities] = useState<Record<string, number>>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [liked, setLiked] = useState(false);

  // Review states
  const [ratingVal, setRatingVal] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewAuthor, setReviewAuthor] = useState("");

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    if (!event) return;

    const calculateTimeLeft = () => {
      const eventDate = new Date(`${event.date}T${event.time}`);
      const difference = eventDate.getTime() - new Date().getTime();
      
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60)
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, [event]);

  if (!event) {
    return (
      <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center p-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 mb-6">
            <AlertCircle size={32} />
          </div>
          <h1 className="text-2xl font-extrabold text-brand-charcoal">Event Not Found</h1>
          <p className="text-sm text-brand-gray-medium mt-2 max-w-sm text-center leading-relaxed">
            The event URL may be broken, or the event was removed by the organizer.
          </p>
          <Link
            href="/discovery"
            className="mt-6 rounded-xl bg-brand-charcoal text-white font-bold px-6 py-3 text-sm transition-all hover:bg-brand-charcoal/90"
          >
            Return to Browse
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Quantities handlers
  const updateQuantity = (ticketName: string, change: number, maxCapacity: number, currentSold: number) => {
    const current = ticketQuantities[ticketName] || 0;
    const available = maxCapacity - currentSold;
    const next = Math.max(0, Math.min(available, current + change));
    setTicketQuantities({
      ...ticketQuantities,
      [ticketName]: next
    });
  };

  // Check if any tickets selected
  const hasSelection = Object.values(ticketQuantities).some((qty) => qty > 0);

  // Subtotal calculation
  const subtotal = event.tickets.reduce((acc, t) => {
    const qty = ticketQuantities[t.name] || 0;
    return acc + qty * t.price;
  }, 0);

  // Share link handler
  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Review Submit
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText || !reviewAuthor) return;
    submitReview(event.id, {
      rating: ratingVal,
      review: reviewText,
      author: reviewAuthor
    });
    setReviewText("");
    setReviewAuthor("");
    alert("Review submitted successfully!");
  };

  // Checkout redirect
  const handleCheckoutRedirect = () => {
    if (!hasSelection) return;
    
    // Store selected ticket tickets in sessionStorage to carry to checkout
    const selections = Object.entries(ticketQuantities)
      .filter(([_, qty]) => qty > 0)
      .map(([name, qty]) => {
        const tkt = event.tickets.find((t) => t.name === name);
        return {
          ticketName: name,
          quantity: qty,
          price: tkt?.price || 0
        };
      });

    if (typeof window !== "undefined") {
      sessionStorage.setItem(`checkout_selections_${event.id}`, JSON.stringify(selections));
      router.push(`/checkout/${event.id}`);
    }
  };

  const isSoldOut = event.tickets.every((t) => t.sold >= t.capacity);

  return (
    <div className="min-h-screen bg-white text-brand-charcoal flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow">
        
        {/* Cover Banner Header */}
        <section className="relative h-[320px] md:h-[400px] w-full bg-brand-charcoal overflow-hidden border-b border-brand-gray-border">
          <img 
            src={event.bannerImage} 
            alt={event.title} 
            className="w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-10 flex flex-col text-left gap-4">
            <span className="bg-brand-orange text-white text-xs font-bold px-3.5 py-1 rounded-full w-fit uppercase tracking-widest">
              {event.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight uppercase max-w-4xl">
              {event.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
              <span className="flex items-center gap-1.5 font-medium">
                <CalendarIcon size={16} className="text-brand-orange" />
                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Clock size={16} className="text-brand-orange" />
                {event.time} onwards
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin size={16} className="text-brand-orange" />
                {event.location.split(',')[0]}
              </span>
            </div>
          </div>
        </section>

        {/* Layout Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Content Area (8 Cols) */}
            <div className="lg:col-span-8 text-left space-y-10">
              
              {/* Event Description */}
              <div>
                <h2 className="text-xl font-extrabold text-brand-charcoal mb-4 uppercase tracking-tight">About this Event</h2>
                <p className="text-brand-gray-medium text-sm leading-relaxed whitespace-pre-line">
                  {event.description}
                </p>
              </div>

              {/* Countdown timer */}
              {timeLeft.days > 0 || timeLeft.hours > 0 || timeLeft.minutes > 0 ? (
                <div className="bg-brand-cream/30 border border-brand-gray-border/60 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <p className="text-xs font-bold text-brand-gray-medium uppercase tracking-wider">Upcoming event countdown</p>
                    <p className="text-sm font-extrabold text-brand-charcoal mt-1">Get ready! The event is starting in:</p>
                  </div>
                  <div className="flex items-center gap-4 text-center">
                    <div>
                      <div className="h-14 w-14 rounded-xl bg-brand-charcoal text-white font-extrabold text-xl flex items-center justify-center">{timeLeft.days}</div>
                      <span className="text-[10px] text-brand-gray-medium font-bold uppercase mt-1 block">Days</span>
                    </div>
                    <span className="font-extrabold text-2xl text-brand-charcoal">:</span>
                    <div>
                      <div className="h-14 w-14 rounded-xl bg-brand-charcoal text-white font-extrabold text-xl flex items-center justify-center">{timeLeft.hours}</div>
                      <span className="text-[10px] text-brand-gray-medium font-bold uppercase mt-1 block">Hours</span>
                    </div>
                    <span className="font-extrabold text-2xl text-brand-charcoal">:</span>
                    <div>
                      <div className="h-14 w-14 rounded-xl bg-brand-charcoal text-white font-extrabold text-xl flex items-center justify-center">{timeLeft.minutes}</div>
                      <span className="text-[10px] text-brand-gray-medium font-bold uppercase mt-1 block">Mins</span>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Event Agenda Schedule */}
              {event.agenda.length > 0 && (
                <div className="border-t border-brand-gray-light pt-8">
                  <h2 className="text-xl font-extrabold text-brand-charcoal mb-6 uppercase tracking-tight">Agenda / Schedule</h2>
                  <div className="space-y-4">
                    {event.agenda.map((ag) => (
                      <div key={ag.id} className="flex gap-6 p-5 rounded-2xl border border-brand-gray-border/60 hover:shadow-md transition-shadow">
                        <div className="w-24 flex-shrink-0 text-left">
                          <span className="text-xs font-extrabold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-full">
                            {ag.time}
                          </span>
                        </div>
                        <div className="text-left flex-grow">
                          <h4 className="font-extrabold text-brand-charcoal text-base">{ag.title}</h4>
                          <p className="text-xs text-brand-gray-medium mt-1 leading-relaxed">{ag.description}</p>
                          {ag.speakers.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {ag.speakers.map((spName) => (
                                <span key={spName} className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-charcoal bg-brand-gray-light px-2.5 py-1 rounded-full">
                                  <User size={10} />
                                  {spName}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Speakers Grid */}
              {event.speakers.length > 0 && (
                <div className="border-t border-brand-gray-light pt-8">
                  <h2 className="text-xl font-extrabold text-brand-charcoal mb-6 uppercase tracking-tight font-sans">
                    Featured Speakers
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {event.speakers.map((sp) => (
                      <div key={sp.id} className="flex gap-4 p-5 rounded-2xl border border-brand-gray-border bg-brand-gray-light/20 items-start">
                        <img 
                          src={sp.photoUrl} 
                          alt={sp.name} 
                          className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
                        />
                        <div className="text-left">
                          <h4 className="font-extrabold text-brand-charcoal text-base leading-tight">{sp.name}</h4>
                          <p className="text-xs text-brand-orange font-bold mt-1">{sp.role}</p>
                          <p className="text-xs text-brand-gray-medium mt-2 leading-relaxed line-clamp-3">
                            {sp.bio}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Location & Map Mock */}
              <div className="border-t border-brand-gray-light pt-8">
                <h2 className="text-xl font-extrabold text-brand-charcoal mb-4 uppercase tracking-tight">Location Venue</h2>
                <p className="text-sm font-semibold text-brand-gray-dark mb-4">📍 {event.location}</p>
                
                {/* SVG MAP MOCK */}
                <div className="aspect-[21/9] rounded-2xl bg-[#EAECEF] border border-brand-gray-border/60 relative overflow-hidden flex items-center justify-center shadow-xs">
                  {/* Mock map roads */}
                  <div className="absolute inset-0 bg-[#F4F5F7]">
                    <div className="absolute h-full w-4 bg-white left-1/3 rotate-12"></div>
                    <div className="absolute h-full w-4 bg-white left-2/3 -rotate-12"></div>
                    <div className="absolute w-full h-4 bg-white top-1/2"></div>
                    {/* Rivers */}
                    <div className="absolute w-full h-8 bg-blue-200 top-1/4 -rotate-6"></div>
                    {/* Park */}
                    <div className="absolute w-32 h-20 bg-green-100 rounded-full left-10 top-12"></div>
                  </div>
                  {/* Pin */}
                  <div className="relative z-10 flex flex-col items-center gap-1.5 animate-bounce">
                    <div className="h-10 w-10 rounded-full bg-brand-charcoal flex items-center justify-center text-white border-2 border-white shadow-lg">
                      📍
                    </div>
                    <span className="text-[9px] font-black uppercase text-white bg-brand-charcoal px-2 py-0.5 rounded shadow-sm tracking-wider">
                      Event Location
                    </span>
                  </div>
                </div>
              </div>

              {/* FAQ Accordions */}
              {event.faqs.length > 0 && (
                <div className="border-t border-brand-gray-light pt-8">
                  <h2 className="text-xl font-extrabold text-brand-charcoal mb-6 uppercase tracking-tight">Curation FAQs</h2>
                  <div className="space-y-3">
                    {event.faqs.map((faq, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-brand-gray-border/60 bg-white">
                        <p className="font-extrabold text-brand-charcoal text-sm flex items-center gap-2">
                          <HelpCircle size={16} className="text-brand-orange" />
                          {faq.question}
                        </p>
                        <p className="text-xs text-brand-gray-medium mt-2 leading-relaxed pl-6 border-l border-brand-gray-light">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews & Ratings */}
              <div className="border-t border-brand-gray-light pt-8">
                <h2 className="text-xl font-extrabold text-brand-charcoal mb-6 uppercase tracking-tight">Attendee Reviews & Ratings</h2>
                
                {event.ratings.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {event.ratings.map((rt, idx) => (
                      <div key={idx} className="p-5 rounded-2xl border border-brand-gray-border/60 bg-white shadow-xs text-left">
                        <div className="flex items-center gap-1.5 mb-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span 
                              key={i} 
                              className={`text-base ${i < rt.rating ? "text-yellow-400" : "text-gray-300"}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-brand-gray-dark leading-relaxed italic">&quot;{rt.review}&quot;</p>
                        <p className="text-[10px] text-brand-gray-medium font-bold uppercase mt-3 tracking-wider">— {rt.author}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-brand-gray-medium mb-8">No reviews yet. Be the first to leave one after checking in!</p>
                )}

                {/* Simulated review form */}
                <form onSubmit={handleReviewSubmit} className="bg-brand-gray-light/40 border border-brand-gray-border/60 rounded-2xl p-6 text-left space-y-4">
                  <h3 className="font-bold text-sm text-brand-charcoal">Leave a Review (Simulated)</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1">Your Name</label>
                      <input
                        type="text"
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-brand-gray-border outline-none focus:border-brand-orange bg-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1">Rating</label>
                      <select
                        value={ratingVal}
                        onChange={(e) => setRatingVal(parseInt(e.target.value))}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-brand-gray-border outline-none focus:border-brand-orange bg-white font-semibold"
                      >
                        <option value="5">5 Stars (Excellent)</option>
                        <option value="4">4 Stars (Very Good)</option>
                        <option value="3">3 Stars (Good)</option>
                        <option value="2">2 Stars (Average)</option>
                        <option value="1">1 Star (Poor)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1">Your Feedback</label>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Loved the session configurations and visual arrangements..."
                      rows={3}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-brand-gray-border outline-none focus:border-brand-orange bg-white"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="rounded-xl bg-brand-charcoal text-white font-bold py-2.5 px-4 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    Submit Feedback
                  </button>
                </form>
              </div>

            </div>

            {/* Right Side Column: Checkout Ticket Widget (4 Cols) */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 bg-white rounded-3xl border-2 border-brand-charcoal shadow-xl p-6 text-left space-y-6">
                
                {/* Header widget */}
                <div className="flex items-center justify-between border-b border-brand-gray-light pb-4">
                  <h3 className="font-extrabold text-brand-charcoal text-lg">Select Tickets</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={handleShare}
                      className={`h-8 w-8 rounded-full border border-brand-gray-border flex items-center justify-center text-brand-gray-medium hover:bg-brand-gray-light transition-all ${
                        copiedLink ? "bg-emerald-50 text-emerald-600 border-emerald-200" : ""
                      }`}
                      title="Copy sharing link"
                    >
                      {copiedLink ? <Check size={14} /> : <Share2 size={14} />}
                    </button>
                    <button 
                      onClick={() => setLiked(!liked)}
                      className={`h-8 w-8 rounded-full border border-brand-gray-border flex items-center justify-center text-brand-gray-medium hover:bg-brand-gray-light transition-all ${
                        liked ? "bg-red-50 text-red-500 border-red-200" : ""
                      }`}
                      title="Add to wishlist"
                    >
                      <Heart size={14} className={liked ? "fill-red-500" : ""} />
                    </button>
                  </div>
                </div>

                {/* Ticket Tiers Selector List */}
                {!isSoldOut ? (
                  <div className="space-y-4">
                    {event.tickets.map((t) => {
                      const qty = ticketQuantities[t.name] || 0;
                      const soldOut = t.sold >= t.capacity;
                      const available = t.capacity - t.sold;
                      
                      return (
                        <div key={t.id} className="p-4 rounded-xl border border-brand-gray-border bg-brand-gray-light/30 flex flex-col justify-between gap-3">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="font-extrabold text-brand-charcoal text-sm leading-snug">{t.name}</h4>
                              <span className="font-extrabold text-brand-orange text-sm">
                                {t.price === 0 ? "Free" : `₹${t.price}`}
                              </span>
                            </div>
                            <p className="text-[10px] text-brand-gray-medium mt-1 leading-snug">{t.description}</p>
                            <span className="text-[9px] font-bold uppercase mt-2 inline-block tracking-wider text-brand-gray-medium bg-white px-2 py-0.5 rounded border border-brand-gray-border/50">
                              {soldOut ? "Sold Out" : `${available} Available`}
                            </span>
                          </div>

                          {/* Plus / Minus Counter */}
                          {!soldOut ? (
                            <div className="flex items-center justify-between border-t border-brand-gray-border/40 pt-2 mt-1">
                              <span className="text-[10px] font-bold text-brand-gray-medium uppercase">Quantity</span>
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(t.name, -1, t.capacity, t.sold)}
                                  className="h-7 w-7 rounded-full border border-brand-gray-border bg-white font-bold text-brand-charcoal flex items-center justify-center hover:bg-brand-gray-light transition-all disabled:opacity-50"
                                  disabled={qty === 0}
                                >
                                  -
                                </button>
                                <span className="text-xs font-extrabold w-4 text-center">{qty}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(t.name, 1, t.capacity, t.sold)}
                                  className="h-7 w-7 rounded-full border border-brand-gray-border bg-white font-bold text-brand-charcoal flex items-center justify-center hover:bg-brand-gray-light transition-all disabled:opacity-50"
                                  disabled={qty >= available}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="text-xs font-bold text-red-500 text-center py-1 bg-red-50 rounded">
                              Tier Sold Out
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-8 border border-red-200 bg-red-50 rounded-2xl text-center space-y-3">
                    <p className="font-extrabold text-red-600 text-base">This Event is Sold Out</p>
                    <p className="text-xs text-brand-gray-medium leading-relaxed">
                      We&apos;ve hit maximum capacity. You can register interest to receive waitlist notifications.
                    </p>
                    <button
                      onClick={() => {
                        const email = prompt("Enter your email to join the waitlist:");
                        if (email) alert(`Added ${email} to the event waitlist.`);
                      }}
                      className="rounded-xl bg-brand-charcoal text-white font-bold py-2 w-full text-xs"
                    >
                      Join Waitlist
                    </button>
                  </div>
                )}

                {/* Subtotal & Checkout button */}
                {!isSoldOut && (
                  <div className="border-t border-brand-gray-light pt-4 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-brand-gray-medium font-bold uppercase">Subtotal</span>
                      <span className="font-extrabold text-brand-charcoal text-base">₹{subtotal}</span>
                    </div>

                    <button
                      onClick={handleCheckoutRedirect}
                      disabled={!hasSelection}
                      className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-brand-orange py-4 text-sm font-bold text-white shadow-lg shadow-brand-orange/20 hover:bg-brand-orange-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                    >
                      <span>Checkout Now</span>
                      <ArrowRight size={16} />
                    </button>

                    <p className="text-[10px] text-brand-gray-medium text-center leading-relaxed">
                      Secure payment processed via Pinnacle Sandbox. PCI-DSS compliant checkout.
                    </p>
                  </div>
                )}

              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
