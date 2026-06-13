"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp } from "@/context/AppContext";
import { 
  BarChart3, Users, DollarSign, CheckSquare, Search, 
  Trash2, RefreshCw, AlertCircle, ArrowUpRight, TrendingUp,
  FileSpreadsheet, ArrowLeft, Landmark, Settings 
} from "lucide-react";

export default function Dashboard() {
  const { events, orders, processRefund, checkInAttendee, currentUser } = useApp();

  // Filter events created by current user
  const organizerEvents = events.filter((e) => e.organizerEmail === currentUser?.email);
  
  // Active Event state
  const [selectedEventId, setSelectedEventId] = useState<string>(
    organizerEvents[0]?.id || events[0]?.id || ""
  );

  const activeEvent = events.find((e) => e.id === selectedEventId);

  // Search attendee state
  const [searchQuery, setSearchQuery] = useState("");

  if (!activeEvent) {
    return (
      <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center p-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange mb-6 animate-pulse">
            <AlertCircle size={32} />
          </div>
          <h1 className="text-xl font-extrabold text-brand-charcoal">No Events Yet</h1>
          <p className="text-sm text-brand-gray-medium mt-2 max-w-sm text-center">
            You haven&apos;t created any events under this account. Click below to publish your first page!
          </p>
          <Link
            href="/create"
            className="mt-6 rounded-xl bg-brand-orange text-white font-bold px-6 py-3 text-sm transition-all hover:bg-brand-orange-dark"
          >
            Create Event
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Get orders linked to active event
  const activeOrders = orders.filter((o) => o.eventId === activeEvent.id);

  // Compute metrics
  const totalTicketsSold = activeEvent.tickets.reduce((acc, t) => acc + t.sold, 0);
  const totalCapacity = activeEvent.tickets.reduce((acc, t) => acc + t.capacity, 0);
  
  // Total Revenue based on orders
  const grossRevenue = activeOrders
    .filter((o) => o.paymentStatus === "Paid")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  // Attendees list flat map
  const flatAttendees = activeOrders.flatMap((order) => {
    return order.attendees.map((att) => ({
      ...att,
      orderId: order.id,
      purchaseDate: order.purchaseDate,
      paymentStatus: order.paymentStatus
    }));
  });

  // Filtered Attendees by search query
  const filteredAttendees = flatAttendees.filter((att) => {
    return (
      att.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      att.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      att.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      att.ticketName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const checkedInCount = flatAttendees.filter((att) => att.status === "Checked-in").length;
  const refundCount = activeOrders.filter((o) => o.paymentStatus === "Refunded").length;

  const checkInRate = flatAttendees.length > 0 
    ? Math.round((checkedInCount / flatAttendees.filter((a) => a.status !== "Refunded").length) * 100)
    : 0;

  // Custom data arrays for local SVG charts representation
  const revenueTrendData = [40, 55, 48, 70, 62, 85, 100]; // Simulated trend percentage heights
  const ticketTiersSold = activeEvent.tickets.map((t) => ({
    name: t.name,
    sold: t.sold,
    percent: t.capacity > 0 ? Math.round((t.sold / t.capacity) * 100) : 0
  }));

  // CSV Export simulator
  const handleExportCSV = () => {
    alert("Attendees CSV export triggered. File 'attendees_report.csv' downloaded successfully (Simulated).");
  };

  return (
    <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dashboard Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 text-left animate-fade-in-up">
          <div>
            <h1 className="text-3xl font-extrabold text-brand-charcoal uppercase tracking-tight">Organizer Dashboard</h1>
            <p className="text-xs text-brand-gray-medium mt-1">Real-time ticket counts, transactions, and check-in audit tools.</p>
          </div>

          {/* Event Selector Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-brand-gray-medium uppercase tracking-wider">Select Event:</span>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="bg-white border border-brand-gray-border rounded-xl px-4 py-2.5 text-xs font-bold text-brand-charcoal outline-none shadow-sm cursor-pointer focus:border-brand-orange"
            >
              {organizerEvents.map((evt) => (
                <option key={evt.id} value={evt.id}>
                  {evt.title} ({evt.status})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in-up">
          
          {/* Card 1: Gross Sales */}
          <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-sm flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Gross Sales</span>
              <h3 className="text-2xl font-black text-brand-charcoal mt-1">₹{grossRevenue.toLocaleString()}</h3>
              <p className="text-[10px] text-brand-orange font-bold mt-1.5 flex items-center gap-0.5">
                <TrendingUp size={12} />
                +14.2% since yesterday
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              <DollarSign size={20} className="stroke-[2.5]" />
            </div>
          </div>

          {/* Card 2: Tickets Booked */}
          <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-sm flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Tickets Booked</span>
              <h3 className="text-2xl font-black text-brand-charcoal mt-1">
                {totalTicketsSold} <span className="text-xs text-brand-gray-medium font-medium">/ {totalCapacity}</span>
              </h3>
              <div className="w-32 bg-brand-gray-light h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div 
                  className="bg-brand-orange h-full rounded-full" 
                  style={{ width: `${(totalTicketsSold / totalCapacity) * 100 || 0}%` }}
                ></div>
              </div>
            </div>
            <div className="h-12 w-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              <BarChart3 size={20} className="stroke-[2.5]" />
            </div>
          </div>

          {/* Card 3: Check-in Ratio */}
          <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-sm flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Check-In Rate</span>
              <h3 className="text-2xl font-black text-brand-charcoal mt-1">{checkInRate}%</h3>
              <p className="text-[10px] text-brand-gray-medium mt-1.5">
                Checked-In: <span className="font-bold text-brand-charcoal">{checkedInCount}</span> attendees
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              <CheckSquare size={20} className="stroke-[2.5]" />
            </div>
          </div>

          {/* Card 4: Orders Refunded */}
          <div className="bg-white p-6 rounded-2xl border border-brand-gray-border/60 shadow-sm flex items-center justify-between">
            <div className="text-left">
              <span className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Refunds Processed</span>
              <h3 className="text-2xl font-black text-brand-charcoal mt-1">{refundCount}</h3>
              <p className="text-[10px] text-red-500 font-bold mt-1.5 flex items-center gap-0.5">
                Cancelled orders catalog
              </p>
            </div>
            <div className="h-12 w-12 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              <RefreshCw size={20} className="stroke-[2.5]" />
            </div>
          </div>

        </div>

        {/* Charts Section (Line Chart & Bar Chart mockup side-by-side) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 animate-fade-in-up">
          
          {/* Revenue Trend SVG Line Chart */}
          <div className="bg-white p-6 rounded-3xl border border-brand-gray-border/60 shadow-sm text-left">
            <div className="flex items-center justify-between border-b border-brand-gray-light pb-4 mb-6">
              <div>
                <h3 className="font-bold text-sm text-brand-charcoal">Revenue Velocity Trend</h3>
                <p className="text-[10px] text-brand-gray-medium mt-0.5">Daily income fluctuations over active sprints</p>
              </div>
              <span className="text-[10px] font-bold bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded">
                Live Sales
              </span>
            </div>
            
            {/* SVG Line representation */}
            <div className="h-56 w-full relative flex items-end">
              <svg className="w-full h-full" viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Horizontal gridlines */}
                <line x1="0" y1="50" x2="500" y2="50" stroke="#DBDAE3" strokeDasharray="3 3" strokeWidth="0.5" />
                <line x1="0" y1="100" x2="500" y2="100" stroke="#DBDAE3" strokeDasharray="3 3" strokeWidth="0.5" />
                <line x1="0" y1="150" x2="500" y2="150" stroke="#DBDAE3" strokeDasharray="3 3" strokeWidth="0.5" />
                
                {/* Area under curve */}
                <path 
                  d="M 10 180 Q 80 130 160 145 T 320 80 T 490 30 L 490 200 L 10 200 Z" 
                  fill="url(#gradient-area)" 
                />
                
                {/* Main trend line */}
                <path 
                  d="M 10 180 Q 80 130 160 145 T 320 80 T 490 30" 
                  stroke="#FF5010" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  fill="none" 
                />

                {/* Dots indicators */}
                <circle cx="10" cy="180" r="4" fill="#FF5010" />
                <circle cx="160" cy="145" r="4" fill="#FF5010" />
                <circle cx="320" cy="80" r="4" fill="#FF5010" />
                <circle cx="490" cy="30" r="4" fill="#FF5010" />

                <defs>
                  <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF5010" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#FF5010" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="flex justify-between items-center text-[10px] text-brand-gray-medium font-bold uppercase mt-4">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Ticket Tier Sales SVG Bar Chart */}
          <div className="bg-white p-6 rounded-3xl border border-brand-gray-border/60 shadow-sm text-left">
            <div className="flex items-center justify-between border-b border-brand-gray-light pb-4 mb-6">
              <div>
                <h3 className="font-bold text-sm text-brand-charcoal">Sales by Ticket Tier</h3>
                <p className="text-[10px] text-brand-gray-medium mt-0.5">Allocation percentages and transaction numbers</p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {ticketTiersSold.map((t, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-brand-gray-dark">
                    <span>{t.name}</span>
                    <span className="font-bold text-brand-charcoal">{t.sold} Sold ({t.percent}%)</span>
                  </div>
                  <div className="w-full bg-brand-gray-light h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-brand-orange h-full rounded-full transition-all duration-500" 
                      style={{ width: `${t.percent}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Attendee Management Table Section */}
        <div className="bg-white rounded-3xl border border-brand-gray-border/60 shadow-sm p-6 text-left animate-fade-in-up">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-gray-light pb-5 mb-6">
            <div>
              <h3 className="font-extrabold text-base text-brand-charcoal uppercase tracking-tight">Attendee Roster Management</h3>
              <p className="text-[10px] text-brand-gray-medium mt-0.5">Audit registrations, process manual entry scans, and execute customer refunds.</p>
            </div>

            {/* Export and Actions */}
            <button
              onClick={handleExportCSV}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-brand-gray-border bg-white px-4 py-2.5 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light transition-all"
            >
              <FileSpreadsheet size={14} />
              Export Roster
            </button>
          </div>

          {/* Search bar inside table */}
          <div className="relative mb-5 max-w-sm">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-brand-gray-medium" />
            <input
              type="text"
              placeholder="Search by name, email, or order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none text-xs"
            />
          </div>

          {/* Attendee Matrix Table */}
          {filteredAttendees.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-brand-gray-border/60">
              <table className="min-w-full divide-y divide-brand-gray-light text-xs">
                <thead className="bg-brand-gray-light text-brand-gray-medium font-bold uppercase text-left">
                  <tr>
                    <th scope="col" className="px-6 py-3">Order ID / Date</th>
                    <th scope="col" className="px-6 py-3">Attendee details</th>
                    <th scope="col" className="px-6 py-3">Ticket Type</th>
                    <th scope="col" className="px-6 py-3">Status</th>
                    <th scope="col" className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-gray-light bg-white text-brand-gray-dark font-medium">
                  {filteredAttendees.map((att) => {
                    const isRefunded = att.paymentStatus === "Refunded";
                    
                    return (
                      <tr key={att.id} className={isRefunded ? "opacity-55 bg-brand-gray-light/20" : "hover:bg-brand-gray-light/10"}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="font-bold text-brand-charcoal">{att.orderId}</p>
                          <p className="text-[10px] text-brand-gray-medium mt-0.5">{att.purchaseDate}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="font-bold text-brand-charcoal">{att.name}</p>
                          <p className="text-[10px] text-brand-gray-medium mt-0.5">{att.email}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="bg-brand-orange/10 text-brand-orange px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                            {att.ticketName}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            att.status === "Checked-in"
                              ? "bg-emerald-100 text-emerald-700"
                              : att.status === "Refunded"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                          }`}>
                            {att.status}
                          </span>
                          {att.checkInTime && (
                            <p className="text-[9px] text-brand-gray-medium mt-1">At: {att.checkInTime}</p>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex justify-end gap-2">
                            {/* Check-In toggle button */}
                            {!isRefunded && (
                              <button
                                onClick={() => checkInAttendee(att.orderId, att.id)}
                                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg border transition-all ${
                                  att.status === "Checked-in"
                                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    : "bg-white text-brand-charcoal border-brand-gray-border hover:bg-brand-gray-light"
                                }`}
                              >
                                {att.status === "Checked-in" ? "Undo Check-In" : "Check-In"}
                              </button>
                            )}

                            {/* Refund order button */}
                            {!isRefunded ? (
                              <button
                                onClick={() => {
                                  if (confirm("Are you sure you want to refund this order? This will cancel all tickets under this order ID.")) {
                                    processRefund(att.orderId);
                                  }
                                }}
                                className="p-1.5 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 border border-transparent hover:border-red-100"
                                title="Refund order & cancel tickets"
                              >
                                <Trash2 size={14} />
                              </button>
                            ) : (
                              <span className="text-[10px] font-bold text-brand-gray-medium italic mr-3">
                                Refunded
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-8 text-center text-brand-gray-medium text-xs font-semibold">
              No attendees found matching the query.
            </div>
          )}

        </div>

        {/* Payout & Settings Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up text-left">
          
          <div className="md:col-span-2 bg-white rounded-3xl border border-brand-gray-border/60 p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-brand-charcoal flex items-center gap-2 mb-2 uppercase">
                <Landmark className="text-brand-orange" size={18} />
                Payout Configurations
              </h3>
              <p className="text-xs text-brand-gray-medium leading-relaxed">
                Configure your payouts scheduling. Pinnacle payouts are compiled automatically every Monday and deposited to your linked banking channels.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-brand-gray-light/40 border border-brand-gray-border/60 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Linked Account</p>
                  <p className="text-sm font-bold text-brand-charcoal mt-1">HDFC Bank ****2901</p>
                  <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">✓ Account Verified</p>
                </div>
                <div className="bg-brand-gray-light/40 border border-brand-gray-border/60 p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider">Next Payout</p>
                  <p className="text-sm font-bold text-brand-charcoal mt-1">₹{grossRevenue.toLocaleString()}</p>
                  <p className="text-[10px] text-brand-gray-medium mt-0.5">Est. Transfer Date: June 15, 2026</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert("Banking configurations opened in Sandbox (Simulated).")}
              className="mt-6 w-fit rounded-xl border border-brand-gray-border bg-white px-4 py-2.5 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light"
            >
              Configure Banking Channels
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-brand-gray-border/60 p-6 space-y-4">
            <h3 className="font-extrabold text-sm text-brand-charcoal flex items-center gap-2 uppercase">
              <Settings className="text-brand-orange" size={18} />
              Quick Controls
            </h3>
            <p className="text-xs text-brand-gray-medium leading-relaxed">
              Administrative parameters for this event details configuration.
            </p>
            
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => alert("Waitlist automatic promotions triggered. Notifications sent (Simulated).")}
                className="w-full text-center rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs hover:bg-brand-charcoal/90"
              >
                Promote Waitlist
              </button>
              <button
                onClick={() => alert("Notification broadcast popup opened (Simulated).")}
                className="w-full text-center rounded-xl border border-brand-gray-border bg-white px-4 py-2.5 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light"
              >
                Email Broadcast Attendees
              </button>
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
