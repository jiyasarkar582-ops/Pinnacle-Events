"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { 
  CreditCard, ShieldCheck, Ticket, Calendar as CalendarIcon, 
  MapPin, CheckCircle, Percent, ArrowLeft, Download, Printer 
} from "lucide-react";

interface SelectedTicket {
  ticketName: string;
  quantity: number;
  price: number;
}

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { events, purchaseTickets } = useApp();
  const event = events.find((e) => e.id === params.id);

  // States
  const [selections, setSelections] = useState<SelectedTicket[]>([]);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  
  // Custom Registration Fields
  const [dietary, setDietary] = useState("None");
  const [tShirt, setTShirt] = useState("M");
  const [jobTitle, setJobTitle] = useState("");
  const [notes, setNotes] = useState("");

  // Promo code
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Payment simulated
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  // Load selected tickets from sessionStorage with try-catch for malformed data
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem(`checkout_selections_${params.id}`);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSelections(parsed);
          } else {
            router.push(`/event/${params.id}`);
          }
        } else {
          router.push(`/event/${params.id}`);
        }
      } catch {
        // Malformed JSON in sessionStorage — redirect to event page
        router.push(`/event/${params.id}`);
      }
    }
  }, [params.id]);

  if (!event || selections.length === 0) {
    return (
      <div className="min-h-screen bg-brand-gray-light flex flex-col justify-between items-center">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  // Cost calculations
  const subtotal = selections.reduce((acc, s) => acc + s.quantity * s.price, 0);
  
  // Tax calculations: 18% GST (9% CGST + 9% SGST)
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = parseFloat((taxableAmount * 0.18).toFixed(2));
  const totalAmount = parseFloat((taxableAmount + taxAmount).toFixed(2));

  // Promo code execution
  const handleApplyPromo = () => {
    if (!promoCodeInput) return;
    const match = event.promoCodes.find((p) => p.code.toUpperCase() === promoCodeInput.trim().toUpperCase());
    
    if (match) {
      let discount = 0;
      if (match.discountType === "percentage") {
        discount = subtotal * (match.value / 100);
      } else {
        discount = match.value;
      }
      setDiscountAmount(parseFloat(discount.toFixed(2)));
      setAppliedPromo(match.code.toUpperCase());
      alert(`Promo Code ${match.code} applied successfully!`);
    } else {
      alert("Invalid promo code. Please try again.");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setDiscountAmount(0);
    setPromoCodeInput("");
  };

  // Payment Handler
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerEmail) {
      alert("Please fill in contact details.");
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate transaction delay
    setTimeout(() => {
      // Build order attendees list
      const attendeesList = selections.flatMap((sel) => {
        return Array.from({ length: sel.quantity }).map((_, index) => ({
          id: `att-${Math.floor(100000 + Math.random() * 900000)}`,
          name: index === 0 ? buyerName : `${buyerName} Guest ${index}`,
          email: index === 0 ? buyerEmail : `guest${index}@example.com`,
          ticketName: sel.ticketName,
          status: "Registered" as const,
          formResponses: {
            dietaryPreferences: dietary,
            tShirtSize: tShirt,
            jobTitle: jobTitle,
            notes: notes
          }
        }));
      });

      const orderObj = purchaseTickets({
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        buyerName,
        buyerEmail,
        ticketsBought: selections,
        promoCodeUsed: appliedPromo || undefined,
        discountAmount,
        taxAmount,
        totalAmount,
        attendees: attendeesList
      });

      // Clear selections
      if (typeof window !== "undefined") {
        sessionStorage.removeItem(`checkout_selections_${event.id}`);
      }

      setIsProcessing(false);
      setCompletedOrder(orderObj);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Step 1: Active Form checkout */}
        {!completedOrder ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            
            {/* Left form inputs (7 columns) */}
            <form onSubmit={handlePaymentSubmit} className="lg:col-span-7 space-y-6">
              
              {/* Header */}
              <div className="flex items-center gap-2 mb-4">
                <Link href={`/event/${event.id}`} className="p-2 hover:bg-brand-gray-border/30 rounded-lg text-brand-gray-medium transition-colors">
                  <ArrowLeft size={16} />
                </Link>
                <div>
                  <h1 className="text-2xl font-black text-brand-charcoal uppercase leading-none">Checkout Sandbox</h1>
                  <p className="text-xs text-brand-gray-medium mt-1">Complete registration and mockup payment</p>
                </div>
              </div>

              {/* Box 1: Buyer Info */}
              <div className="bg-white rounded-2xl border border-brand-gray-border/60 shadow-sm p-6 space-y-4">
                <h2 className="text-base font-extrabold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-white text-[10px]">1</span>
                  Buyer Contact Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="e.g. Rahul Sen"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Email Address *</label>
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="e.g. rahul.sen@example.com"
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none bg-white"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Box 2: Custom Registration Form Fields */}
              <div className="bg-white rounded-2xl border border-brand-gray-border/60 shadow-sm p-6 space-y-4">
                <h2 className="text-base font-extrabold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-white text-[10px]">2</span>
                  Additional Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Conditionally show based on Event Category */}
                  {event.category === "Food & Drink" && (
                    <div>
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Dietary Requirements</label>
                      <select
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white font-semibold"
                      >
                        <option value="None">No restrictions</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Vegan">Vegan</option>
                        <option value="Gluten-Free">Gluten-Free</option>
                      </select>
                    </div>
                  )}

                  {event.category === "Corporate" && (
                    <div>
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Job Title / Company</label>
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g. Lead Architect, Pinnacle"
                        className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white"
                      />
                    </div>
                  )}

                  {event.category === "Music" && (
                    <div>
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">T-Shirt Size (Free Concert Merch)</label>
                      <select
                        value={tShirt}
                        onChange={(e) => setTShirt(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white font-semibold"
                      >
                        <option value="S">Small (S)</option>
                        <option value="M">Medium (M)</option>
                        <option value="L">Large (L)</option>
                        <option value="XL">Extra Large (XL)</option>
                      </select>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Special Notes or Requests</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. wheelchair access, seating preferences..."
                      rows={2}
                      className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Box 3: Payment Gateway Sandbox */}
              {totalAmount > 0 ? (
                <div className="bg-white rounded-2xl border-2 border-brand-orange shadow-sm p-6 space-y-4">
                  <h2 className="text-base font-extrabold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-white text-[10px]">3</span>
                    Mock Payment Gateway
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs text-brand-orange bg-brand-orange/10 p-3 rounded-xl border border-brand-orange/20">
                      <CreditCard size={16} />
                      <p className="font-semibold">Payment Sandbox: Enter dummy credentials to process transaction.</p>
                    </div>

                    <div className="text-left">
                      <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, "").substring(0, 16))}
                        placeholder="4111 2222 3333 4444"
                        className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white tracking-widest"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Expiry Date</label>
                        <input
                          type="text"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value.substring(0, 5))}
                          placeholder="MM/YY"
                          className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white text-center"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">CVV</label>
                        <input
                          type="password"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").substring(0, 3))}
                          placeholder="***"
                          className="w-full px-3 py-2.5 text-xs rounded-xl border border-brand-gray-border outline-none bg-white text-center"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6 text-center space-y-2">
                  <CheckCircle className="text-emerald-500 mx-auto" size={32} />
                  <p className="font-bold text-emerald-700 text-sm">Free Registration checkout</p>
                  <p className="text-xs text-emerald-600">No payment is required. Complete booking below.</p>
                </div>
              )}

              {/* Submit Buttons */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-orange py-4 text-base font-bold text-white shadow-lg shadow-brand-orange/20 hover:bg-brand-orange-dark disabled:opacity-60 transition-all active:scale-95"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Transaction...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={20} />
                    <span>{totalAmount === 0 ? "Confirm Free Ticket" : `Pay ₹${totalAmount} Now`}</span>
                  </>
                )}
              </button>

            </form>

            {/* Right Invoice & Summary column (5 columns) */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-brand-gray-border/60 shadow-sm p-6 text-left space-y-6">
              <h3 className="font-extrabold text-brand-charcoal text-base border-b border-brand-gray-light pb-3 uppercase tracking-tight">Order Summary</h3>

              {/* Event brief details */}
              <div className="flex gap-4 items-start pb-4 border-b border-brand-gray-light">
                <img src={event.bannerImage} alt={event.title} className="h-14 w-20 rounded-lg object-cover" />
                <div>
                  <h4 className="font-extrabold text-brand-charcoal text-sm leading-snug line-clamp-1">{event.title}</h4>
                  <p className="text-[10px] text-brand-orange font-bold uppercase mt-1">🗓️ {event.date} &bull; {event.time}</p>
                  <p className="text-[10px] text-brand-gray-medium truncate max-w-[180px] mt-0.5">📍 {event.location.split(',')[0]}</p>
                </div>
              </div>

              {/* Selections breakdown */}
              <div className="space-y-3 pb-4 border-b border-brand-gray-light">
                {selections.map((sel, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-brand-charcoal">{sel.ticketName}</p>
                      <p className="text-[10px] text-brand-gray-medium">Qty: {sel.quantity} &times; ₹{sel.price}</p>
                    </div>
                    <span className="font-bold text-brand-charcoal">₹{sel.quantity * sel.price}</span>
                  </div>
                ))}
              </div>

              {/* Promo input field */}
              <div className="pb-4 border-b border-brand-gray-light">
                <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Apply Promo Code</label>
                
                {!appliedPromo ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. WELCOME10"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      className="flex-grow px-3 py-2 text-xs rounded-lg border border-brand-gray-border outline-none focus:border-brand-orange bg-white uppercase font-bold"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 bg-brand-charcoal text-white text-xs font-bold rounded-lg hover:bg-brand-charcoal/90"
                    >
                      Apply
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-emerald-50 text-emerald-700 px-3 py-2 rounded-lg border border-emerald-200 text-xs font-bold">
                    <span className="flex items-center gap-1.5">
                      <Percent size={14} />
                      Code: {appliedPromo} Applied
                    </span>
                    <button 
                      type="button" 
                      onClick={handleRemovePromo}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Invoice lines */}
              <div className="space-y-2.5 text-xs text-brand-gray-dark border-b border-brand-gray-light pb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between text-brand-gray-medium text-[11px]">
                  <span>CGST (9%)</span>
                  <span>₹{(taxAmount / 2).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-gray-medium text-[11px]">
                  <span>SGST (9%)</span>
                  <span>₹{(taxAmount / 2).toFixed(2)}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-center">
                <span className="text-sm font-extrabold uppercase text-brand-charcoal">Grand Total</span>
                <span className="text-xl font-extrabold text-brand-orange">₹{totalAmount}</span>
              </div>

            </div>

          </div>
        ) : (
          /* STEP 2: ORDER COMPLETED SUCCESS & DELIVERABLE E-TICKET */
          <div className="bg-white rounded-3xl border border-brand-gray-border/60 shadow-xl p-6 sm:p-10 max-w-3xl mx-auto space-y-8 animate-fade-in-up">
            
            {/* Success Heading */}
            <div className="text-center space-y-3 border-b border-brand-gray-light pb-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-2">
                <CheckCircle size={28} />
              </div>
              <h1 className="text-2xl font-black text-brand-charcoal uppercase leading-none">Order Confirmed!</h1>
              <p className="text-sm text-brand-gray-medium">
                Thank you! Your ticket booking is confirmed. Your reference ID is: <span className="font-bold text-brand-charcoal">{completedOrder.id}</span>
              </p>
            </div>

            {/* Invoicing Receipt Table */}
            <div className="text-left space-y-4">
              <h3 className="font-extrabold text-brand-charcoal text-sm uppercase tracking-wider">Receipt Invoice</h3>
              
              <div className="rounded-xl border border-brand-gray-border overflow-hidden text-xs">
                <div className="grid grid-cols-3 bg-brand-gray-light px-4 py-2 border-b border-brand-gray-border font-bold text-brand-gray-medium uppercase">
                  <span>Item</span>
                  <span className="text-center">Quantity</span>
                  <span className="text-right">Price</span>
                </div>
                {completedOrder.ticketsBought.map((tk: any, i: number) => (
                  <div key={i} className="grid grid-cols-3 px-4 py-3 border-b border-brand-gray-light text-brand-charcoal font-medium">
                    <span>{tk.ticketName}</span>
                    <span className="text-center">{tk.quantity}</span>
                    <span className="text-right">₹{tk.price}</span>
                  </div>
                ))}
                
                <div className="p-4 space-y-1.5 text-brand-gray-dark bg-brand-gray-light/35 text-right flex flex-col items-end">
                  <div className="w-56 flex justify-between">
                    <span className="text-brand-gray-medium">Subtotal:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {completedOrder.discountAmount > 0 && (
                    <div className="w-56 flex justify-between text-emerald-600 font-semibold">
                      <span>Discount Used ({completedOrder.promoCodeUsed}):</span>
                      <span>-₹{completedOrder.discountAmount}</span>
                    </div>
                  )}
                  <div className="w-56 flex justify-between text-[11px] text-brand-gray-medium">
                    <span>GST Tax (18%):</span>
                    <span>₹{completedOrder.taxAmount}</span>
                  </div>
                  <div className="w-56 flex justify-between font-extrabold border-t border-brand-gray-border pt-1.5 mt-1 text-sm text-brand-charcoal">
                    <span>Total Charged:</span>
                    <span className="text-brand-orange">₹{completedOrder.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PDF E-Tickets Display Section */}
            <div className="text-left space-y-4 border-t border-brand-gray-light pt-8">
              <h3 className="font-extrabold text-brand-charcoal text-sm uppercase tracking-wider">Your E-Tickets</h3>

              <div className="space-y-4">
                {completedOrder.attendees.map((att: any) => (
                  <div 
                    key={att.id} 
                    className="border-2 border-dashed border-brand-gray-border rounded-2xl p-6 bg-brand-cream/10 flex flex-col md:flex-row items-center justify-between gap-6"
                  >
                    
                    {/* Ticket Details */}
                    <div className="text-left space-y-2.5">
                      <span className="bg-brand-orange/10 text-brand-orange text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {att.ticketName}
                      </span>
                      <h4 className="font-extrabold text-brand-charcoal text-base leading-snug">{event.title}</h4>
                      <p className="text-xs font-semibold text-brand-gray-medium">🗓️ {event.date} at {event.time}</p>
                      <p className="text-xs text-brand-gray-medium truncate max-w-[280px]">📍 {event.location}</p>
                      
                      <div className="border-t border-brand-gray-light pt-2 mt-2">
                        <p className="text-[10px] text-brand-gray-medium font-bold uppercase">Attendee Name</p>
                        <p className="text-xs font-bold text-brand-charcoal">{att.name}</p>
                        <p className="text-[10px] text-brand-gray-medium truncate mt-0.5">{att.email}</p>
                      </div>
                    </div>

                    {/* SVG Check-In QR code illustration */}
                    <div className="flex flex-col items-center gap-2 flex-shrink-0">
                      <div className="h-28 w-28 bg-white border border-brand-gray-border p-2 rounded-xl flex items-center justify-center shadow-xs">
                        <svg className="h-full w-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* QR Mock Shapes */}
                          <rect width="25" height="25" fill="#161719"/>
                          <rect x="5" y="5" width="15" height="15" fill="white"/>
                          <rect x="9" y="9" width="7" height="7" fill="#161719"/>
                          
                          <rect x="75" width="25" height="25" fill="#161719"/>
                          <rect x="80" y="5" width="15" height="15" fill="white"/>
                          <rect x="84" y="9" width="7" height="7" fill="#161719"/>

                          <rect y="75" width="25" height="25" fill="#161719"/>
                          <rect x="5" y="80" width="15" height="15" fill="white"/>
                          <rect x="9" y="84" width="7" height="7" fill="#161719"/>

                          {/* Random data lines */}
                          <rect x="35" y="10" width="15" height="4" fill="#161719"/>
                          <rect x="60" y="15" width="8" height="4" fill="#161719"/>
                          <rect x="40" y="25" width="25" height="4" fill="#161719"/>
                          <rect x="30" y="35" width="45" height="4" fill="#161719"/>
                          <rect x="15" y="45" width="15" height="4" fill="#161719"/>
                          <rect x="50" y="45" width="20" height="4" fill="#161719"/>
                          
                          <rect x="10" y="55" width="30" height="4" fill="#161719"/>
                          <rect x="45" y="55" width="15" height="4" fill="#161719"/>
                          <rect x="30" y="65" width="40" height="4" fill="#161719"/>
                          <rect x="75" y="65" width="15" height="4" fill="#161719"/>

                          <rect x="35" y="80" width="20" height="4" fill="#161719"/>
                          <rect x="65" y="80" width="8" height="4" fill="#161719"/>
                          <rect x="40" y="90" width="25" height="4" fill="#161719"/>
                        </svg>
                      </div>
                      <span className="text-[8px] font-black uppercase text-brand-orange tracking-widest">
                        {att.id}
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Quick Portal Redirect buttons */}
            <div className="border-t border-brand-gray-light pt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                onClick={() => window.print()}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl border border-brand-gray-border px-5 py-3 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light"
              >
                <Printer size={14} />
                Print Invoices & Tickets
              </button>
              
              <Link 
                href="/tickets" 
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl bg-brand-charcoal px-6 py-3 text-xs font-bold text-white hover:bg-brand-charcoal/90"
              >
                Go to My Tickets
              </Link>

              <Link 
                href="/discovery" 
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl bg-brand-orange px-6 py-3 text-xs font-bold text-white hover:bg-brand-orange-dark"
              >
                Browse More Events
              </Link>
            </div>

          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
