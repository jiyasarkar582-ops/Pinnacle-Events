"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { 
  CheckCircle, ArrowRight, BarChart3, Ticket, 
  Smartphone, Users, Megaphone, ShieldCheck, 
  PlusCircle, Sparkles, ChevronLeft, ChevronRight,
  HelpCircle, Percent
} from "lucide-react";

// Testimonials Mock Data
const TESTIMONIALS = [
  {
    quote: "Ultimately what I need is for people to land on the event page. The more views I have, the more likely I am to sell out. Pinnacle's analytics and built-in audience discovery made that happen.",
    author: "The Riot Comedy Club",
    location: "Houston, TX",
    stat: "140% Ticket Sale Growth"
  },
  {
    quote: "Creating tickets and processing payments was a friction-filled process before we migrated to Pinnacle. Now, we publish and get paid directly to our account within days, effortlessly.",
    author: "Drunk Theatre Co.",
    location: "Los Angeles, CA",
    stat: "85% Administrative Time Saved"
  },
  {
    quote: "We hosted our annual food and wine festival for 500+ attendees. The QR scanning at the gate was fast, reliable, and our attendees loved the seamless checkout process.",
    author: "Gourmet Curation Group",
    location: "Kolkata, IN",
    stat: "500+ Attendees Checked-in Seamlessly"
  }
];

// FAQS Mock Data
const FAQS = [
  {
    question: "Is it free to list and publish events?",
    answer: "Yes! Listing and publishing free events on Pinnacle is completely free. We do not charge subscription fees for creating free tickets. For paid tickets, we apply a small, competitive fee per transaction which you can either absorb or pass on to your attendees."
  },
  {
    question: "How and when do I get paid for ticket sales?",
    answer: "Pinnacle supports direct bank deposits and Stripe integrations. Your ticket sales revenue is compiled and paid out on a weekly schedule, or you can request payout transfers directly from your dashboard after the event ends."
  },
  {
    question: "Can I create custom registration forms for attendees?",
    answer: "Absolutely! When setting up your event in our event creation wizard, you can add custom questions to collect attendee details like T-shirt sizes, dietary preferences, professional titles, or file uploads."
  },
  {
    question: "How do attendees check in at the venue?",
    answer: "Every ticket purchased delivers a high-fidelity PDF e-ticket with a unique QR code. As an organizer, you can open your organizer dashboard on any phone or device, click 'Check-In Mode', and scan codes using the device camera or manually toggle check-in status on the attendee table."
  }
];

export default function Home() {
  const { currentUser, events } = useApp();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white text-brand-charcoal flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-brand-cream/40 py-16 lg:py-24 border-b border-brand-gray-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Content */}
              <div className="lg:col-span-7 flex flex-col text-left gap-6 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-3.5 py-1 text-xs font-semibold text-brand-orange max-w-fit">
                  <Sparkles size={14} />
                  <span>The All-In-One Event Platform</span>
                </div>
                
                <h1 className="text-4xl font-extrabold tracking-tight text-brand-charcoal sm:text-5xl lg:text-6xl leading-[1.1] uppercase">
                  Where Event <br />
                  <span className="text-brand-orange">Organizers Grow</span>
                </h1>
                
                <p className="text-lg text-brand-gray-medium max-w-xl">
                  Organize standout events with our suite of ticketing, automated marketing tools, and real-time dashboard analytics. Built for creators who demand visual excellence and seamless execution.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  {currentUser?.role === "Organizer" ? (
                    <Link
                      href="/create"
                      className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 text-base font-bold text-white shadow-lg shadow-brand-orange/20 transition-all hover:bg-brand-orange-dark hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                    >
                      <PlusCircle size={20} />
                      Create Your Event
                    </Link>
                  ) : (
                    <Link
                      href="/discovery"
                      className="flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 text-base font-bold text-white shadow-lg shadow-brand-orange/20 transition-all hover:bg-brand-orange-dark hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                    >
                      Browse Upcoming Events
                    </Link>
                  )}
                  
                  <Link
                    href="/discovery"
                    className="flex items-center justify-center gap-2 rounded-xl border border-brand-gray-border bg-white px-6 py-4 text-base font-bold text-brand-charcoal transition-all hover:bg-brand-gray-light hover:border-brand-gray-medium"
                  >
                    <span>Find Inspiration</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Hero Stats */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-brand-gray-border/60 max-w-lg mt-4">
                  <div>
                    <p className="text-2xl lg:text-3xl font-extrabold text-brand-charcoal">99.9%</p>
                    <p className="text-xs text-brand-gray-medium font-medium mt-1 uppercase tracking-wider">Platform Uptime</p>
                  </div>
                  <div>
                    <p className="text-2xl lg:text-3xl font-extrabold text-brand-charcoal">10K+</p>
                    <p className="text-xs text-brand-gray-medium font-medium mt-1 uppercase tracking-wider">Creators Onboarded</p>
                  </div>
                  <div>
                    <p className="text-2xl lg:text-3xl font-extrabold text-brand-charcoal">&lt;2s</p>
                    <p className="text-xs text-brand-gray-medium font-medium mt-1 uppercase tracking-wider">Page Load Speed</p>
                  </div>
                </div>
              </div>

              {/* Right Illustration Image */}
              <div className="lg:col-span-5 relative flex justify-center">
                <div className="relative w-full max-w-md lg:max-w-none aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src="/images/organizer_hero.png" 
                    alt="Pinnacle Event Organizer Hero Banner" 
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 to-transparent"></div>
                  
                  {/* Overlay Floater */}
                  <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 backdrop-blur-md p-4 shadow-xl border border-white/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 text-white font-bold">
                        ✓
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-semibold text-brand-gray-medium">Next Event Scheduled</p>
                        <p className="text-sm font-extrabold text-brand-charcoal">Acoustic Nights</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold bg-brand-orange/10 text-brand-orange px-2.5 py-1 rounded-full">
                      Live
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 1: Event hosting made easy */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto mb-16 text-center">
              <h2 className="text-xs font-extrabold text-brand-orange uppercase tracking-widest">
                Seamless Curation
              </h2>
              <p className="mt-3 text-3xl font-extrabold text-brand-charcoal sm:text-4xl uppercase tracking-tight">
                Event Hosting Made Easy
              </p>
              <p className="mt-4 text-lg text-brand-gray-medium">
                Pinnacle provides all the tools you need to list events, handle high-concurrency ticket sales, and check in attendees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              
              {/* Feature 1 */}
              <div className="group rounded-2xl border border-brand-gray-border/60 bg-white p-8 text-left transition-all hover:shadow-xl hover:border-brand-orange/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange mb-6 transition-transform group-hover:scale-110">
                  <Ticket size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-3">Event Ticketing</h3>
                <p className="text-brand-gray-medium text-sm leading-relaxed">
                  Configure free, paid, or VIP ticket tiers in seconds. Offer targeted discounts, promo codes, and group bundles to drive conversions early.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group rounded-2xl border border-brand-gray-border/60 bg-white p-8 text-left transition-all hover:shadow-xl hover:border-brand-orange/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange mb-6 transition-transform group-hover:scale-110">
                  <BarChart3 size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-3">Reporting & Analytics</h3>
                <p className="text-brand-gray-medium text-sm leading-relaxed">
                  Track revenue trends, promotional code performance, traffic channels, and guest geographic demographics in real time with our live dashboards.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group rounded-2xl border border-brand-gray-border/60 bg-white p-8 text-left transition-all hover:shadow-xl hover:border-brand-orange/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange mb-6 transition-transform group-hover:scale-110">
                  <Smartphone size={24} className="stroke-[2]" />
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-3">Organizer Check-in Tools</h3>
                <p className="text-brand-gray-medium text-sm leading-relaxed">
                  Turn any smartphone or browser into a secure scanner. Scan e-ticket QR codes at the door or manually check in names with one-click toggles.
                </p>
              </div>

            </div>

            {/* Dashboard Mockup Display */}
            <div className="mt-12 rounded-3xl overflow-hidden border border-brand-gray-border/60 shadow-2xl max-w-4xl mx-auto">
              <div className="bg-brand-gray-light px-4 py-3 border-b border-brand-gray-border flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                <div className="h-6 bg-white border border-brand-gray-border/60 rounded-md px-3 text-[10px] text-brand-gray-medium flex items-center ml-4 w-72">
                  https://events.pinnaclelabs.com/dashboard/evt-02
                </div>
              </div>
              <div className="aspect-[16/10] bg-white">
                <img 
                  src="/images/dashboard_preview.png" 
                  alt="Reporting & Analytics Dashboard Preview" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </section>

        {/* Section 2: Reach the right people */}
        <section className="py-20 bg-brand-gray-light/60 border-y border-brand-gray-border/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Marketing text */}
              <div className="text-left flex flex-col gap-6">
                <span className="text-xs font-extrabold text-brand-orange uppercase tracking-widest">Growth Toolkit</span>
                <h2 className="text-3xl font-extrabold text-brand-charcoal sm:text-4xl uppercase tracking-tight leading-none">
                  Reach the Right People
                </h2>
                <p className="text-brand-gray-medium text-lg leading-relaxed">
                  Promoting your event shouldn&apos;t require five different subscriptions. Our integrated marketing hub provides creators with all the toolsets necessary to scale their community.
                </p>
                
                <div className="space-y-4 mt-2">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                      <Users size={14} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-charcoal text-base">Attendee Discovery Engine</h4>
                      <p className="text-sm text-brand-gray-medium">Automatically list your public events in our event directory, visible to thousands of local event-seekers.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                      <Megaphone size={14} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-charcoal text-base">Built-in Campaigns</h4>
                      <p className="text-sm text-brand-gray-medium">Send personalized ticket launch emails or early-bird promo updates directly from attendee mailing lists.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
                      <Percent size={14} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-charcoal text-base">Referral & Discount Links</h4>
                      <p className="text-sm text-brand-gray-medium">Generate custom discount parameters and tracking URLs to measure marketing campaigns across channels.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Marketing Visual Card Grid */}
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-md text-left flex flex-col justify-between aspect-square">
                    <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">Social Growth</span>
                    <p className="text-2xl font-black text-brand-charcoal mt-2">+124%</p>
                    <p className="text-xs text-brand-gray-medium leading-relaxed">Increase in monthly active community referrals</p>
                  </div>
                  <div className="bg-brand-charcoal text-white p-6 rounded-2xl shadow-md text-left flex flex-col justify-between aspect-square translate-y-6">
                    <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">Active Campaigns</span>
                    <p className="text-2xl font-black text-white mt-2">12,490</p>
                    <p className="text-xs text-brand-gray-medium leading-relaxed">Mails processed with a 45.2% click-through rate</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-md text-left flex flex-col justify-between aspect-square">
                    <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">Ad Retargeting</span>
                    <p className="text-2xl font-black text-brand-charcoal mt-2">1.8s</p>
                    <p className="text-xs text-brand-gray-medium leading-relaxed">Checkout pixel response under high network stress</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-md text-left flex flex-col justify-between aspect-square translate-y-6">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Payout Velocity</span>
                    <p className="text-2xl font-black text-brand-charcoal mt-2">Weekly</p>
                    <p className="text-xs text-brand-gray-medium leading-relaxed">Reliable automated payouts direct to your bank</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Creator Spotlight (Testimonial Carousel) */}
        <section className="py-20 bg-white overflow-hidden">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="text-xs font-extrabold text-brand-orange uppercase tracking-widest mb-3">
              CREATOR SPOTLIGHT
            </h2>
            <p className="text-3xl font-extrabold text-brand-charcoal mb-12 uppercase">
              Loved by Event Leaders
            </p>

            {/* Carousel Container */}
            <div className="relative bg-brand-gray-light rounded-3xl p-8 md:p-12 border border-brand-gray-border/60 min-h-[320px] flex flex-col justify-center items-center shadow-sm">
              
              {/* Slides */}
              <div className="w-full max-w-3xl transition-opacity duration-300">
                <p className="text-lg md:text-xl font-medium text-brand-gray-dark italic leading-relaxed text-center">
                  &quot;{TESTIMONIALS[activeTestimonial].quote}&quot;
                </p>
                <div className="mt-8 flex flex-col items-center">
                  <p className="font-extrabold text-brand-charcoal text-base">{TESTIMONIALS[activeTestimonial].author}</p>
                  <p className="text-xs text-brand-gray-medium mt-1">{TESTIMONIALS[activeTestimonial].location}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
                    {TESTIMONIALS[activeTestimonial].stat}
                  </span>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="absolute top-1/2 -translate-y-1/2 left-2 md:left-4">
                <button 
                  onClick={handlePrevTestimonial}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-brand-gray-border text-brand-charcoal shadow-sm transition-all hover:bg-brand-gray-light hover:scale-105 active:scale-95"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} />
                </button>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-2 md:right-4">
                <button 
                  onClick={handleNextTestimonial}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-brand-gray-border text-brand-charcoal shadow-sm transition-all hover:bg-brand-gray-light hover:scale-105 active:scale-95"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Dots indicator */}
              <div className="flex gap-2 mt-8 absolute bottom-4">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      idx === activeTestimonial ? "bg-brand-orange w-6" : "bg-brand-gray-border"
                    }`}
                  ></button>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Section 4: Get paid, earn more */}
        <section className="py-20 bg-brand-cream/20 border-t border-brand-gray-border/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xs font-extrabold text-brand-orange uppercase tracking-widest mb-3">
              FEE TRANSPARENCY
            </h2>
            <p className="text-3xl font-extrabold text-brand-charcoal sm:text-4xl uppercase mb-4">
              Get Paid, Earn More
            </p>
            <p className="text-brand-gray-medium max-w-2xl mx-auto mb-16">
              Listing free events is 100% free. For paid events, select a simple model that fits your transaction volume with secure payouts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
              
              {/* Free tickets */}
              <div className="bg-white p-8 rounded-2xl border border-brand-gray-border/60 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-brand-charcoal">Free Event Ticket</h3>
                  <p className="text-xs text-brand-gray-medium uppercase tracking-wider font-semibold mt-1">For meetups and non-profits</p>
                  <p className="text-4xl font-extrabold text-brand-charcoal mt-6">₹0</p>
                  <p className="text-xs text-brand-gray-medium mt-1">No setup costs, no transaction fees</p>
                  
                  <ul className="space-y-3 mt-8 text-sm text-brand-gray-dark">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      Unlimited free ticket sales
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      Custom registration questionnaires
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      E-tickets with scanning QR codes
                    </li>
                  </ul>
                </div>
                <Link 
                  href="/create" 
                  className="mt-8 block w-full text-center rounded-xl border border-brand-orange py-3 text-sm font-semibold text-brand-orange hover:bg-brand-orange/5 transition-all"
                >
                  Publish Free Event
                </Link>
              </div>

              {/* Paid tickets */}
              <div className="bg-white p-8 rounded-2xl border-2 border-brand-orange shadow-md flex flex-col justify-between relative">
                <span className="absolute top-0 right-6 -translate-y-1/2 bg-brand-orange text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  Popular
                </span>
                
                <div>
                  <h3 className="text-xl font-bold text-brand-charcoal">Paid Event Ticket</h3>
                  <p className="text-xs text-brand-orange uppercase tracking-wider font-semibold mt-1">For workshops and conferences</p>
                  <p className="text-4xl font-extrabold text-brand-charcoal mt-6">3.5% + ₹20</p>
                  <p className="text-xs text-brand-gray-medium mt-1">Per ticket sold (Can be passed to buyer)</p>
                  
                  <ul className="space-y-3 mt-8 text-sm text-brand-gray-dark">
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      Stripe / credit card payment gateway
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      Automated tax invoices
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
                      Refund execution controls
                    </li>
                  </ul>
                </div>
                
                <Link 
                  href="/create" 
                  className="mt-8 block w-full text-center rounded-xl bg-brand-orange py-3 text-sm font-semibold text-white hover:bg-brand-orange-dark shadow-sm transition-all"
                >
                  Create Paid Event
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* Section 5: Solutions for events of all kinds & sizes */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="text-left max-w-2xl">
                <h2 className="text-xs font-extrabold text-brand-orange uppercase tracking-widest">
                  Event Showcase
                </h2>
                <p className="mt-2 text-3xl font-extrabold text-brand-charcoal sm:text-4xl uppercase tracking-tight">
                  Solutions for Events of All Kinds
                </p>
                <p className="text-brand-gray-medium mt-2">
                  Browse through active listings on our platform to experience how Pinnacle formats and displays public event pages.
                </p>
              </div>

              <Link 
                href="/discovery" 
                className="mt-4 md:mt-0 flex items-center gap-1.5 font-bold text-brand-orange text-sm hover:text-brand-orange-dark transition-all"
              >
                <span>Browse All Active Events</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Event Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {events.slice(0, 4).map((evt) => {
                const lowestPrice = evt.tickets.reduce((min, t) => t.price < min ? t.price : min, evt.tickets[0]?.price || 0);
                return (
                  <Link 
                    key={evt.id} 
                    href={`/event/${evt.id}`}
                    className="group flex flex-col bg-white rounded-2xl border border-brand-gray-border/60 overflow-hidden shadow-sm transition-all hover:shadow-xl hover:border-brand-orange/30 hover:-translate-y-1 text-left"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-brand-gray-light relative">
                      <img 
                        src={evt.bannerImage} 
                        alt={evt.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-[10px] font-bold text-brand-charcoal px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/20">
                        {evt.category}
                      </span>
                    </div>

                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-brand-orange font-bold uppercase tracking-wider">
                          {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} &bull; {evt.time}
                        </p>
                        <h3 className="font-extrabold text-brand-charcoal text-base mt-2 group-hover:text-brand-orange transition-colors line-clamp-1">
                          {evt.title}
                        </h3>
                        <p className="text-xs text-brand-gray-medium mt-1.5 line-clamp-2 leading-relaxed">
                          {evt.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-brand-gray-light mt-4 flex items-center justify-between">
                        <span className="text-xs font-semibold text-brand-gray-medium truncate max-w-[120px]">
                          📍 {evt.location.split(',')[0]}
                        </span>
                        <span className="text-sm font-extrabold text-brand-charcoal">
                          {lowestPrice === 0 ? "Free" : `₹${lowestPrice}`}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

          </div>
        </section>

        {/* Section 6: FAQs (Accordion) */}
        <section className="py-20 bg-brand-gray-light/40 border-t border-brand-gray-border/50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-xs font-extrabold text-brand-orange uppercase tracking-widest mb-3">
              ANSWERS
            </h2>
            <p className="text-3xl font-extrabold text-brand-charcoal uppercase mb-12">
              Frequently Asked Questions
            </p>

            <div className="space-y-4 max-w-3xl mx-auto text-left">
              {FAQS.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl border border-brand-gray-border/60 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-bold text-brand-charcoal text-base focus:outline-none"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle size={18} className="text-brand-orange flex-shrink-0" />
                      {faq.question}
                    </span>
                    <span className={`text-brand-gray-medium transition-transform duration-200 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}>
                      ▼
                    </span>
                  </button>
                  
                  {openFaq === idx && (
                    <div className="px-6 pb-5 pt-1 text-sm text-brand-gray-medium border-t border-brand-gray-light leading-relaxed animate-fade-in-up">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="py-20 bg-brand-charcoal text-white text-center relative overflow-hidden">
          {/* Subtle colored background shapes */}
          <div className="absolute -left-1/4 -top-1/2 w-96 h-96 rounded-full bg-brand-orange/15 blur-3xl"></div>
          <div className="absolute -right-1/4 -bottom-1/2 w-96 h-96 rounded-full bg-brand-orange/10 blur-3xl"></div>

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl uppercase leading-none mb-6">
              Publish Your Events for Free. <br />
              <span className="text-brand-orange-light">Grow Eventfully.</span>
            </h2>
            
            <p className="text-brand-gray-medium max-w-xl mx-auto mb-8 text-base leading-relaxed">
              Join thousands of creators who host concerts, food tastings, professional workshops, and theatre shows on Pinnacle Events.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/create" 
                className="w-full sm:w-auto rounded-xl bg-brand-orange px-8 py-4 text-base font-bold text-white shadow-lg shadow-brand-orange/20 hover:bg-brand-orange-dark transition-all active:scale-95"
              >
                Create An Event
              </Link>
              <Link 
                href="/discovery" 
                className="w-full sm:w-auto rounded-xl border border-brand-gray-dark bg-white/5 px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all"
              >
                Find Event Inspiration
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
