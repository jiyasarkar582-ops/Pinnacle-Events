"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useApp, TicketType, Speaker, AgendaItem, FAQItem, PromoCode } from "@/context/AppContext";
import { 
  Calendar as CalendarIcon, MapPin, AlignLeft, 
  Ticket, PlusCircle, Trash, Sparkles, CheckCircle, 
  Tag, FileText, ChevronRight, ChevronLeft, Image as ImageIcon 
} from "lucide-react";

// Default preselected banner images
const SAMPLE_BANNERS = [
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop", // Party
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop", // Conf
  "https://images.unsplash.com/photo-1485872299829-c673f5194813?q=80&w=600&auto=format&fit=crop", // Music
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop", // Food
];

export default function CreateEvent() {
  const router = useRouter();
  const { createEvent, currentUser } = useApp();
  const [step, setStep] = useState(1);

  // Form Fields State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Music");
  const [type, setType] = useState<"In-person" | "Virtual">("In-person");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [bannerImage, setBannerImage] = useState(SAMPLE_BANNERS[0]);
  const [customBanner, setCustomBanner] = useState("");
  const [capacity, setCapacity] = useState<number>(100);

  // Dynamic Lists State
  const [tickets, setTickets] = useState<TicketType[]>([
    { id: "t1", name: "General Admission", price: 0, capacity: 100, sold: 0, description: "Entry pass for the event." }
  ]);
  
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([
    { code: "WELCOME10", discountType: "percentage", value: 10, usageCount: 0 }
  ]);

  const [agenda, setAgenda] = useState<AgendaItem[]>([
    { id: "a1", time: "18:00 - 18:30", title: "Registration & Networking", description: "Doors open for attendees.", speakers: [] }
  ]);

  const [speakers, setSpeakers] = useState<Speaker[]>([
    { id: "s1", name: "Guest Speaker", role: "Keynote presenter", bio: "Industry expert and visionary.", photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&auto=format&fit=crop" }
  ]);

  const [faqs, setFaqs] = useState<FAQItem[]>([
    { question: "Is this event open to all?", answer: "Yes, this event is open to registered attendees of all experience levels." }
  ]);

  // Temporary item models for additions
  const [tempTicketName, setTempTicketName] = useState("");
  const [tempTicketPrice, setTempTicketPrice] = useState("");
  const [tempTicketCapacity, setTempTicketCapacity] = useState("");
  const [tempTicketDesc, setTempTicketDesc] = useState("");

  const [tempPromoCode, setTempPromoCode] = useState("");
  const [tempPromoType, setTempPromoType] = useState<"percentage" | "fixed">("percentage");
  const [tempPromoVal, setTempPromoVal] = useState("");

  const [tempAgendaTime, setTempAgendaTime] = useState("");
  const [tempAgendaTitle, setTempAgendaTitle] = useState("");
  const [tempAgendaDesc, setTempAgendaDesc] = useState("");
  const [tempAgendaSpeakers, setTempAgendaSpeakers] = useState<string[]>([]);

  const [tempSpeakerName, setTempSpeakerName] = useState("");
  const [tempSpeakerRole, setTempSpeakerRole] = useState("");
  const [tempSpeakerBio, setTempSpeakerBio] = useState("");

  const [tempFaqQ, setTempFaqQ] = useState("");
  const [tempFaqA, setTempFaqA] = useState("");

  // Handler additions
  const addTicket = () => {
    if (!tempTicketName || !tempTicketCapacity) return;
    const newTicket: TicketType = {
      id: `t-${Date.now()}`,
      name: tempTicketName,
      price: parseFloat(tempTicketPrice) || 0,
      capacity: parseInt(tempTicketCapacity) || 10,
      sold: 0,
      description: tempTicketDesc
    };
    setTickets([...tickets, newTicket]);
    setTempTicketName("");
    setTempTicketPrice("");
    setTempTicketCapacity("");
    setTempTicketDesc("");
  };

  const removeTicket = (id: string) => {
    setTickets(tickets.filter((t) => t.id !== id));
  };

  const addPromoCode = () => {
    if (!tempPromoCode || !tempPromoVal) return;
    const newPromo: PromoCode = {
      code: tempPromoCode.toUpperCase().replace(/\s+/g, ""),
      discountType: tempPromoType,
      value: parseFloat(tempPromoVal) || 0,
      usageCount: 0
    };
    setPromoCodes([...promoCodes, newPromo]);
    setTempPromoCode("");
    setTempPromoVal("");
  };

  const removePromoCode = (code: string) => {
    setPromoCodes(promoCodes.filter((p) => p.code !== code));
  };

  const addAgendaItem = () => {
    if (!tempAgendaTime || !tempAgendaTitle) return;
    const newItem: AgendaItem = {
      id: `a-${Date.now()}`,
      time: tempAgendaTime,
      title: tempAgendaTitle,
      description: tempAgendaDesc,
      speakers: tempAgendaSpeakers
    };
    setAgenda([...agenda, newItem]);
    setTempAgendaTime("");
    setTempAgendaTitle("");
    setTempAgendaDesc("");
    setTempAgendaSpeakers([]);
  };

  const removeAgendaItem = (id: string) => {
    setAgenda(agenda.filter((a) => a.id !== id));
  };

  const addSpeaker = () => {
    if (!tempSpeakerName || !tempSpeakerRole) return;
    const newSpeaker: Speaker = {
      id: `s-${Date.now()}`,
      name: tempSpeakerName,
      role: tempSpeakerRole,
      bio: tempSpeakerBio,
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop"
    };
    setSpeakers([...speakers, newSpeaker]);
    setTempSpeakerName("");
    setTempSpeakerRole("");
    setTempSpeakerBio("");
  };

  const removeSpeaker = (id: string) => {
    setSpeakers(speakers.filter((s) => s.id !== id));
  };

  const addFaq = () => {
    if (!tempFaqQ || !tempFaqA) return;
    setFaqs([...faqs, { question: tempFaqQ, answer: tempFaqA }]);
    setTempFaqQ("");
    setTempFaqA("");
  };

  const removeFaq = (index: number) => {
    setFaqs(faqs.filter((_, idx) => idx !== index));
  };

  // Submit Handler
  const handlePublish = (status: "Published" | "Draft") => {
    if (!title || !date || !time || !location) {
      alert("Please fill in all required fields (Title, Date, Time, Location) before publishing.");
      return;
    }

    const totalCapacity = tickets.reduce((acc, t) => acc + t.capacity, 0);

    const created = createEvent({
      title,
      description: description || "Join us for an exciting and engaging event setup on Pinnacle.",
      category,
      type,
      date,
      time,
      location,
      bannerImage: customBanner || bannerImage,
      capacity: totalCapacity || capacity,
      tickets,
      promoCodes,
      agenda,
      speakers,
      faqs,
      status
    });

    router.push(`/event/${created.id}`);
  };

  return (
    <div className="min-h-screen bg-brand-gray-light/40 flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Breadcrumb / Step Indicator */}
        <div className="mb-10 text-center animate-fade-in-up">
          <h1 className="text-3xl font-extrabold text-brand-charcoal uppercase tracking-tight">Create An Event</h1>
          <p className="text-brand-gray-medium mt-1">Set up tickets, schedules, and pages in 4 quick phases.</p>
          
          <div className="flex items-center justify-center gap-2 mt-8 max-w-md mx-auto">
            {[1, 2, 3, 4].map((s) => (
              <React.Fragment key={s}>
                <div 
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold border-2 transition-all ${
                    step === s
                      ? "bg-brand-orange border-brand-orange text-white"
                      : step > s
                        ? "bg-brand-charcoal border-brand-charcoal text-white"
                        : "bg-white border-brand-gray-border text-brand-gray-medium"
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div className={`h-1 w-12 rounded transition-all ${
                    step > s ? "bg-brand-charcoal" : "bg-brand-gray-border"
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl border border-brand-gray-border/60 shadow-md p-6 sm:p-10 animate-fade-in-up">
          
          {/* STEP 1: BASICS */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-3">
                <FileText className="text-brand-orange" size={20} />
                Step 1: Event Basics
              </h2>

              {/* Title */}
              <div className="text-left">
                <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Acoustic Nights: Indie Festival"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                  required
                />
              </div>

              {/* Description */}
              <div className="text-left">
                <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Summary / Description</label>
                <textarea
                  placeholder="Tell your audience about the event, what they can expect, food/beverage highlights, and details..."
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                />
              </div>

              {/* Category & Format */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="text-left">
                  <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                  >
                    <option value="Music">Music</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Food & Drink">Food & Drink</option>
                    <option value="Performing Arts">Performing Arts</option>
                  </select>
                </div>
                <div className="text-left">
                  <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Format</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setType("In-person")}
                      className={`flex-1 py-3 rounded-xl border font-bold text-sm transition-all ${
                        type === "In-person"
                          ? "border-brand-orange bg-brand-orange/5 text-brand-orange"
                          : "border-brand-gray-border bg-white text-brand-gray-medium hover:bg-brand-gray-light"
                      }`}
                    >
                      In-Person
                    </button>
                    <button
                      type="button"
                      onClick={() => setType("Virtual")}
                      className={`flex-1 py-3 rounded-xl border font-bold text-sm transition-all ${
                        type === "Virtual"
                          ? "border-brand-orange bg-brand-orange/5 text-brand-orange"
                          : "border-brand-gray-border bg-white text-brand-gray-medium hover:bg-brand-gray-light"
                      }`}
                    >
                      Virtual
                    </button>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="text-left">
                  <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Date *</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                    required
                  />
                </div>
                <div className="text-left">
                  <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Start Time *</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Location */}
              <div className="text-left">
                <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">
                  {type === "In-person" ? "Venue Location *" : "Virtual Meeting Stream URL *"}
                </label>
                <input
                  type="text"
                  placeholder={type === "In-person" ? "e.g. Pinnacle Hall, Sector V, Kolkata" : "e.g. https://zoom.us/j/1234567"}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                  required
                />
              </div>

              {/* Banner Images Selector */}
              <div className="text-left">
                <label className="block text-xs font-bold text-brand-gray-medium uppercase tracking-wider mb-2">Event Banner Cover Image</label>
                
                {/* Preselected templates */}
                <div className="grid grid-cols-4 gap-4 mb-4">
                  {SAMPLE_BANNERS.map((banner, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setBannerImage(banner);
                        setCustomBanner("");
                      }}
                      className={`relative aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                        bannerImage === banner && !customBanner
                          ? "border-brand-orange scale-95 shadow-md"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img src={banner} alt="Template cover option" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <ImageIcon className="absolute left-4 top-3.5 h-4 w-4 text-brand-gray-medium" />
                  <input
                    type="text"
                    placeholder="Or enter custom Image URL path (Unsplash, HTTPS link...)"
                    value={customBanner}
                    onChange={(e) => {
                      setCustomBanner(e.target.value);
                      setBannerImage("");
                    }}
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: AGENDA & SPEAKERS */}
          {step === 2 && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-3 text-left">
                <AlignLeft className="text-brand-orange" size={20} />
                Step 2: Agenda & Speaker Profiles
              </h2>

              {/* Section A: Speakers list */}
              <div className="text-left space-y-4">
                <h3 className="text-base font-bold text-brand-charcoal">Speaker Profiles</h3>
                
                {/* Active speakers list */}
                {speakers.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {speakers.map((sp) => (
                      <div key={sp.id} className="flex items-center justify-between p-4 rounded-xl border border-brand-gray-border bg-brand-gray-light/40">
                        <div className="flex items-center gap-3">
                          <img src={sp.photoUrl} alt={sp.name} className="h-10 w-10 rounded-full object-cover" />
                          <div>
                            <p className="text-sm font-bold text-brand-charcoal">{sp.name}</p>
                            <p className="text-xs text-brand-gray-medium">{sp.role}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeSpeaker(sp.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new speaker */}
                <div className="bg-brand-gray-light/40 rounded-2xl border border-brand-gray-border/50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Speaker Name"
                    value={tempSpeakerName}
                    onChange={(e) => setTempSpeakerName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <input
                    type="text"
                    placeholder="Title / Affiliation (e.g. LeadSommelier)"
                    value={tempSpeakerRole}
                    onChange={(e) => setTempSpeakerRole(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <input
                    type="text"
                    placeholder="Short Biography description..."
                    value={tempSpeakerBio}
                    onChange={(e) => setTempSpeakerBio(e.target.value)}
                    className="sm:col-span-2 w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <button
                    type="button"
                    onClick={addSpeaker}
                    className="sm:col-span-2 rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    + Add Speaker Profile
                  </button>
                </div>
              </div>

              {/* Section B: Agenda list */}
              <div className="text-left space-y-4 border-t border-brand-gray-light pt-6">
                <h3 className="text-base font-bold text-brand-charcoal">Event Agenda (Sessions)</h3>

                {agenda.length > 0 && (
                  <div className="space-y-3">
                    {agenda.map((ag) => (
                      <div key={ag.id} className="flex items-start justify-between p-4 rounded-xl border border-brand-gray-border/60">
                        <div>
                          <span className="text-xs font-bold text-brand-orange">{ag.time}</span>
                          <h4 className="font-bold text-brand-charcoal text-sm mt-1">{ag.title}</h4>
                          <p className="text-xs text-brand-gray-medium mt-1 leading-relaxed">{ag.description}</p>
                          {ag.speakers.length > 0 && (
                            <p className="text-[10px] font-semibold text-brand-gray-dark bg-brand-gray-light px-2 py-0.5 rounded-full inline-block mt-2">
                              Speakers: {ag.speakers.join(", ")}
                            </p>
                          )}
                        </div>
                        <button 
                          onClick={() => removeAgendaItem(ag.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new agenda item */}
                <div className="bg-brand-gray-light/40 rounded-2xl border border-brand-gray-border/50 p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="e.g. 19:30 - 20:00"
                      value={tempAgendaTime}
                      onChange={(e) => setTempAgendaTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                    />
                    <input
                      type="text"
                      placeholder="Session Title"
                      value={tempAgendaTitle}
                      onChange={(e) => setTempAgendaTitle(e.target.value)}
                      className="sm:col-span-2 w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Session Description..."
                    value={tempAgendaDesc}
                    onChange={(e) => setTempAgendaDesc(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  {speakers.length > 0 && (
                    <div className="text-xs">
                      <p className="font-bold text-brand-gray-medium mb-2">Link Speaker to this Session:</p>
                      <div className="flex flex-wrap gap-2">
                        {speakers.map((sp) => {
                          const isLinked = tempAgendaSpeakers.includes(sp.name);
                          return (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => {
                                if (isLinked) {
                                  setTempAgendaSpeakers(tempAgendaSpeakers.filter((name) => name !== sp.name));
                                } else {
                                  setTempAgendaSpeakers([...tempAgendaSpeakers, sp.name]);
                                }
                              }}
                              className={`px-3 py-1 rounded-full border text-[10px] font-semibold transition-all ${
                                isLinked 
                                  ? "bg-brand-orange border-brand-orange text-white" 
                                  : "bg-white border-brand-gray-border text-brand-gray-medium"
                              }`}
                            >
                              {sp.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={addAgendaItem}
                    className="w-full rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    + Add Agenda Session
                  </button>
                </div>
              </div>

              {/* Section C: FAQs list */}
              <div className="text-left space-y-4 border-t border-brand-gray-light pt-6">
                <h3 className="text-base font-bold text-brand-charcoal">FAQ Curation</h3>
                
                {faqs.length > 0 && (
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="flex items-start justify-between p-4 rounded-xl border border-brand-gray-border bg-white shadow-xs">
                        <div>
                          <p className="font-bold text-brand-charcoal text-xs">Q: {faq.question}</p>
                          <p className="text-xs text-brand-gray-medium mt-1">A: {faq.answer}</p>
                        </div>
                        <button 
                          onClick={() => removeFaq(idx)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 flex-shrink-0"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="bg-brand-gray-light/40 rounded-2xl border border-brand-gray-border/50 p-4 space-y-3">
                  <input
                    type="text"
                    placeholder="FAQ Question"
                    value={tempFaqQ}
                    onChange={(e) => setTempFaqQ(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <input
                    type="text"
                    placeholder="FAQ Answer"
                    value={tempFaqA}
                    onChange={(e) => setTempFaqA(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <button
                    type="button"
                    onClick={addFaq}
                    className="w-full rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    + Add FAQ
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TICKETS & CAPACITY */}
          {step === 3 && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-3 text-left">
                <Ticket className="text-brand-orange" size={20} />
                Step 3: Tickets & Discount Promos
              </h2>

              {/* Tickets Inventory */}
              <div className="text-left space-y-4">
                <h3 className="text-base font-bold text-brand-charcoal">Ticket Configurations</h3>
                
                {tickets.length > 0 && (
                  <div className="space-y-3">
                    {tickets.map((tkt) => (
                      <div key={tkt.id} className="flex items-center justify-between p-4 rounded-xl border border-brand-orange/20 bg-brand-orange/5 shadow-xs">
                        <div>
                          <p className="font-extrabold text-brand-charcoal text-sm">{tkt.name}</p>
                          <p className="text-xs text-brand-orange font-bold mt-0.5">
                            {tkt.price === 0 ? "Free" : `₹${tkt.price}`} &bull; Limit: {tkt.capacity} tickets
                          </p>
                          {tkt.description && (
                            <p className="text-[11px] text-brand-gray-medium mt-1 leading-snug">{tkt.description}</p>
                          )}
                        </div>
                        <button 
                          onClick={() => removeTicket(tkt.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add new ticket tier */}
                <div className="bg-brand-gray-light/40 rounded-2xl border border-brand-gray-border/50 p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Ticket Name (e.g. VIP Front Row)"
                      value={tempTicketName}
                      onChange={(e) => setTempTicketName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                    />
                    <input
                      type="number"
                      placeholder="Price in INR (0 if Free)"
                      value={tempTicketPrice}
                      onChange={(e) => setTempTicketPrice(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                    />
                    <input
                      type="number"
                      placeholder="Quantity Capacity"
                      value={tempTicketCapacity}
                      onChange={(e) => setTempTicketCapacity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Ticket Description / Inclusions..."
                    value={tempTicketDesc}
                    onChange={(e) => setTempTicketDesc(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <button
                    type="button"
                    onClick={addTicket}
                    className="w-full rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    + Add Ticket Tier
                  </button>
                </div>
              </div>

              {/* Promo Codes */}
              <div className="text-left space-y-4 border-t border-brand-gray-light pt-6">
                <h3 className="text-base font-bold text-brand-charcoal">Promo Discount Codes</h3>
                
                {promoCodes.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {promoCodes.map((p) => (
                      <span key={p.code} className="inline-flex items-center gap-1.5 bg-brand-charcoal text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-xs">
                        <Tag size={12} />
                        {p.code}: {p.discountType === "percentage" ? `${p.value}% Off` : `₹${p.value} Off`}
                        <button 
                          onClick={() => removePromoCode(p.code)}
                          className="hover:text-red-400 transition-colors ml-1"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div className="bg-brand-gray-light/40 rounded-2xl border border-brand-gray-border/50 p-4 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                  <input
                    type="text"
                    placeholder="PROMO CODE (e.g. HALFOFF)"
                    value={tempPromoCode}
                    onChange={(e) => setTempPromoCode(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <select
                    value={tempPromoType}
                    onChange={(e) => setTempPromoType(e.target.value as "percentage" | "fixed")}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Discount Value"
                    value={tempPromoVal}
                    onChange={(e) => setTempPromoVal(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-brand-gray-border bg-white text-xs outline-none focus:border-brand-orange"
                  />
                  <button
                    type="button"
                    onClick={addPromoCode}
                    className="w-full rounded-xl bg-brand-charcoal text-white font-bold py-2.5 text-xs transition-all hover:bg-brand-charcoal/90"
                  >
                    + Add Code
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & PUBLISH */}
          {step === 4 && (
            <div className="space-y-6 text-left">
              <h2 className="text-xl font-bold text-brand-charcoal flex items-center gap-2 border-b border-brand-gray-light pb-3">
                <Sparkles className="text-brand-orange" size={20} />
                Step 4: Review Details
              </h2>

              <div className="rounded-2xl overflow-hidden aspect-video bg-brand-gray-light relative mb-6">
                <img src={customBanner || bannerImage} alt="Event Preview Cover" className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-brand-orange text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
                  {category}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-extrabold text-brand-charcoal leading-snug">{title || "Untitled Event"}</h3>
                  <p className="text-sm font-semibold text-brand-orange mt-1">
                    🗓️ {date || "No date selected"} at {time || "No time selected"} &bull; ({type})
                  </p>
                  <p className="text-xs text-brand-gray-medium font-medium mt-1 truncate">📍 {location || "No venue details provided"}</p>
                </div>

                <div className="border-t border-brand-gray-light pt-4">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gray-medium mb-1">Description summary</h4>
                  <p className="text-xs text-brand-gray-dark leading-relaxed whitespace-pre-line">{description || "No description provided."}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-brand-gray-light pt-4">
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gray-medium mb-2">Ticket Tiers ({tickets.length})</h4>
                    <ul className="space-y-1 text-xs text-brand-gray-dark">
                      {tickets.map((t) => (
                        <li key={t.id} className="font-semibold flex justify-between">
                          <span>{t.name} (Cap: {t.capacity})</span>
                          <span className="text-brand-orange">{t.price === 0 ? "Free" : `₹${t.price}`}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gray-medium mb-2">Promo codes ({promoCodes.length})</h4>
                    <div className="flex flex-wrap gap-1">
                      {promoCodes.map((p) => (
                        <span key={p.code} className="bg-brand-gray-light border border-brand-gray-border px-2 py-0.5 rounded text-[10px] font-bold text-brand-charcoal">
                          {p.code} ({p.discountType === "percentage" ? `${p.value}%` : `₹${p.value}`})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-brand-gray-light pt-4">
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gray-medium mb-2">Speakers ({speakers.length})</h4>
                    <ul className="space-y-1 text-xs text-brand-gray-dark font-semibold">
                      {speakers.map((s) => (
                        <li key={s.id}>&bull; {s.name} ({s.role})</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-brand-gray-medium mb-2">Agenda items ({agenda.length})</h4>
                    <ul className="space-y-1 text-xs text-brand-gray-dark font-medium">
                      {agenda.map((a) => (
                        <li key={a.id} className="truncate">&bull; {a.time} - {a.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Controls Footer */}
          <div className="flex items-center justify-between border-t border-brand-gray-light mt-10 pt-6">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-1 text-sm font-bold text-brand-gray-medium hover:text-brand-charcoal transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
              Back
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-1.5 rounded-xl bg-brand-charcoal px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-charcoal/90 active:scale-95"
              >
                <span>Continue</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handlePublish("Draft")}
                  className="rounded-xl border border-brand-gray-border bg-white px-5 py-3 text-sm font-bold text-brand-charcoal hover:bg-brand-gray-light"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={() => handlePublish("Published")}
                  className="flex items-center gap-1.5 rounded-xl bg-brand-orange px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-orange/20 hover:bg-brand-orange-dark active:scale-95"
                >
                  <CheckCircle size={16} />
                  Publish Event
                </button>
              </div>
            )}
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
