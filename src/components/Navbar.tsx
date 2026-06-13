"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { 
  Calendar, 
  User, 
  LayoutDashboard, 
  Ticket, 
  PlusCircle, 
  LogOut, 
  ChevronDown, 
  Menu, 
  X, 
  Layers, 
  Megaphone, 
  BarChart3, 
  Music, 
  Laptop, 
  GraduationCap, 
  Utensils, 
  HeartHandshake, 
  Theater, 
  BookOpen, 
  HelpCircle, 
  FileText, 
  PlayCircle, 
  Users, 
  PhoneCall, 
  CheckCircle,
  Mail,
  Building,
  Sparkles,
  ShieldCheck
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, login, logout } = useApp();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  
  // Interactive Modals State
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showPlaybookModal, setShowPlaybookModal] = useState(false);

  // Auth Modal State
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState<"signin" | "signup">("signin");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authRole, setAuthRole] = useState<"Organizer" | "Attendee">("Organizer");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Playbook calculator state
  const [calcTicketPrice, setCalcTicketPrice] = useState(500);
  const [calcTicketQty, setCalcTicketQty] = useState(100);
  const [calcFeePercent] = useState(3.5);
  const [calcFeeFixed] = useState(20);
  const [helpSearch, setHelpSearch] = useState("");
  
  // Mobile drawer state
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(null);

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    org: "",
    size: "100-500",
    message: ""
  });

  const handleRoleToggle = () => {
    if (!currentUser) return;
    const nextRole = currentUser.role === "Organizer" ? "Attendee" : "Organizer";
    login(currentUser.name, currentUser.email, nextRole);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setShowContactModal(false);
      setContactForm({ name: "", email: "", org: "", size: "100-500", message: "" });
    }, 2200);
  };

  const triggerGetStarted = () => {
    // If not logged in, auto-login as Organizer and push to creation page
    if (!currentUser) {
      login("Jane Doe", "jane@pinnacle.com", "Organizer");
    }
    router.push("/create");
    setShowMobileMenu(false);
  };

  const toggleMobileSection = (section: string) => {
    setActiveMobileSection(activeMobileSection === section ? null : section);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (authTab === "signin") {
      if (!authEmail || !authPassword) {
        setAuthError("Please fill in all fields.");
        return;
      }
    } else {
      if (!authName || !authEmail || !authPassword) {
        setAuthError("Please fill in all fields.");
        return;
      }
      if (authPassword.length < 6) {
        setAuthError("Password must be at least 6 characters.");
        return;
      }
    }

    setAuthLoading(true);
    // Simulate network delay
    setTimeout(() => {
      const name = authTab === "signup" ? authName : authEmail.split("@")[0].replace(/[^a-zA-Z ]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      login(name, authEmail, authTab === "signup" ? authRole : "Organizer");
      setAuthLoading(false);
      setShowAuthModal(false);
      // Reset form
      setAuthName("");
      setAuthEmail("");
      setAuthPassword("");
      setAuthRole("Organizer");
      setAuthError("");
    }, 1200);
  };

  const openAuthModal = (tab: "signin" | "signup") => {
    setAuthTab(tab);
    setAuthError("");
    setAuthLoading(false);
    setShowAuthModal(true);
  };

  const isActive = (path: string) => {
    if (path === "/" && pathname !== "/") return false;
    return pathname?.startsWith(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-brand-gray-border bg-white backdrop-blur-md bg-opacity-95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
          {/* Logo Section */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md shadow-brand-orange/20 transition-transform hover:scale-105">
                <Calendar size={22} className="stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-brand-charcoal leading-none">
                  PINNACLE
                </span>
                <span className="text-[10px] font-semibold text-brand-orange tracking-widest uppercase">
                  Events
                </span>
              </div>
            </Link>

            {/* Sign In / Sign Up Button (Left-top, next to logo) */}
            {!currentUser && (
              <div className="hidden md:flex items-center gap-1.5 ml-2 border-l border-brand-gray-border pl-4">
                <button
                  onClick={() => openAuthModal("signin")}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-charcoal hover:text-brand-orange hover:bg-brand-orange/5 transition-all"
                >
                  <User size={15} />
                  Sign In
                </button>
                <span className="text-brand-gray-border text-xs">/</span>
                <button
                  onClick={() => openAuthModal("signup")}
                  className="flex items-center gap-1.5 rounded-lg bg-brand-orange/10 text-brand-orange px-3 py-1.5 text-sm font-bold hover:bg-brand-orange hover:text-white transition-all"
                >
                  <Sparkles size={14} />
                  Sign Up
                </button>
              </div>
            )}

            {/* Desktop Navigation Menu (With Dropdowns) */}}
            <nav className="hidden md:flex items-center gap-2">
              {/* Features Dropdown */}
              <div className="relative group py-4">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-gray-dark hover:text-brand-charcoal hover:bg-brand-gray-light/60 transition-colors">
                  <span>Features</span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>
                
                {/* Dropdown Panel */}
                <div className="absolute left-0 top-full mt-1 w-[480px] origin-top-left rounded-xl border border-brand-gray-border bg-white p-5 shadow-2xl grid grid-cols-2 gap-4 text-left z-50 transform scale-95 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                  <div className="col-span-2 pb-2 border-b border-brand-gray-light">
                    <p className="text-xs font-bold text-brand-orange uppercase tracking-wider">CREATOR CAPABILITIES</p>
                  </div>
                  
                  <Link href="/create" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-brand-orange flex-shrink-0">
                      <Layers size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Ticketing & Payments</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Setup free, paid, or VIP passes easily.</p>
                    </div>
                  </Link>

                  <Link href="/discovery" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 flex-shrink-0">
                      <Megaphone size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Marketing Hub</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Promotional discount codes and links.</p>
                    </div>
                  </Link>

                  <Link href="/dashboard" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 flex-shrink-0">
                      <Ticket size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Attendee Check-In</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Scan tickets at the gate in real-time.</p>
                    </div>
                  </Link>

                  <Link href="/dashboard" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 flex-shrink-0">
                      <BarChart3 size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Sales Dashboards</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Monitor revenues and payouts details.</p>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Event Types Dropdown */}
              <div className="relative group py-4">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-gray-dark hover:text-brand-charcoal hover:bg-brand-gray-light/60 transition-colors">
                  <span>Event Types</span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>
                
                {/* Dropdown Panel */}
                <div className="absolute left-0 top-full mt-1 w-[480px] origin-top-left rounded-xl border border-brand-gray-border bg-white p-5 shadow-2xl grid grid-cols-2 gap-4 text-left z-50 transform scale-95 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                  <div className="col-span-2 pb-2 border-b border-brand-gray-light">
                    <p className="text-xs font-bold text-brand-orange uppercase tracking-wider">POPULAR CATEGORIES</p>
                  </div>
                  
                  <Link href="/discovery?category=Music" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 flex-shrink-0">
                      <Music size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Music &amp; Concerts</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Concerts, club gigs, and festivals.</p>
                    </div>
                  </Link>

                  <Link href="/discovery?category=Corporate" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600 flex-shrink-0">
                      <Laptop size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Tech Conferences</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Tech summits, workshops, classes.</p>
                    </div>
                  </Link>

                  <Link href="/discovery?category=Food%20%26%20Drink" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 flex-shrink-0">
                      <Utensils size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Food &amp; Drink</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Tastings, cook-ups, pop-ups.</p>
                    </div>
                  </Link>

                  <Link href="/discovery?category=Charity%20%26%20Meetups" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600 flex-shrink-0">
                      <HeartHandshake size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Charity &amp; Meetups</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Fundraising gala dinners, meetups.</p>
                    </div>
                  </Link>

                  <Link href="/discovery" className="col-span-2 text-center text-xs text-brand-orange font-bold hover:underline pt-2 border-t border-brand-gray-light mt-1">
                    Browse All Event Formats →
                  </Link>
                </div>
              </div>

              {/* Resources Dropdown */}
              <div className="relative group py-4">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-gray-dark hover:text-brand-charcoal hover:bg-brand-gray-light/60 transition-colors">
                  <span>Resources</span>
                  <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                </button>
                
                {/* Dropdown Panel */}
                <div className="absolute left-0 top-full mt-1 w-[480px] origin-top-left rounded-xl border border-brand-gray-border bg-white p-5 shadow-2xl grid grid-cols-2 gap-4 text-left z-50 transform scale-95 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                  <div className="col-span-2 pb-2 border-b border-brand-gray-light">
                    <p className="text-xs font-bold text-brand-orange uppercase tracking-wider">GUIDES & TUTORIALS</p>
                  </div>
                  
                  <Link href="/" className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600 flex-shrink-0">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Organizer Blog</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Event industry trends &amp; best tips.</p>
                    </div>
                  </Link>

                  <button onClick={() => setShowHelpModal(true)} className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors w-full text-left">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 flex-shrink-0">
                      <HelpCircle size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Help Center</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">FAQs, billing support &amp; manuals.</p>
                    </div>
                  </button>

                  <button onClick={() => setShowPlaybookModal(true)} className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors w-full text-left">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600 flex-shrink-0">
                      <FileText size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Planning Playbooks</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Event calculators and templates.</p>
                    </div>
                  </button>

                  <button onClick={() => setShowVideoModal(true)} className="group/item flex gap-3 p-2 rounded-lg hover:bg-brand-gray-light transition-colors w-full text-left">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 flex-shrink-0">
                      <PlayCircle size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal group-hover/item:text-brand-orange">Video Demos</p>
                      <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">Visual guides on setting up ticket tiers.</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Pricing Modal trigger */}
              <button 
                onClick={() => setShowPricingModal(true)}
                className="rounded-lg px-3 py-1.5 text-sm font-semibold text-brand-gray-dark hover:text-brand-charcoal hover:bg-brand-gray-light/60 transition-colors"
              >
                Pricing
              </button>
            </nav>
          </div>

          {/* Right Actions Section */}
          <div className="flex items-center gap-4">
            
            {currentUser ? (
              <>
                {/* Role Indicator Widget */}
                <button
                  onClick={handleRoleToggle}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm transition-all hover:shadow-md ${
                    currentUser.role === "Organizer"
                      ? "border-brand-orange/20 bg-brand-orange/5 text-brand-orange"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}
                  title="Click to toggle between Organizer and Attendee modes"
                >
                  <span className="relative flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      currentUser.role === "Organizer" ? "bg-brand-orange" : "bg-emerald-500"
                    }`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${
                      currentUser.role === "Organizer" ? "bg-brand-orange" : "bg-emerald-500"
                    }`}></span>
                  </span>
                  {currentUser.role} Mode
                </button>

                {/* Quick Navigation Buttons depending on Role */}
                {currentUser.role === "Organizer" ? (
                  <div className="hidden sm:flex items-center gap-2">
                    <Link
                      href="/dashboard"
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive("/dashboard")
                          ? "text-brand-orange font-semibold"
                          : "text-brand-gray-medium hover:text-brand-charcoal"
                      }`}
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                    <Link
                      href="/create"
                      className="flex items-center gap-1.5 rounded-lg bg-brand-orange px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-orange-dark hover:shadow-md active:scale-95"
                    >
                      <PlusCircle size={16} />
                      Create Event
                    </Link>
                  </div>
                ) : (
                  <div className="hidden sm:flex items-center gap-2">
                    <Link
                      href="/tickets"
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive("/tickets")
                          ? "text-brand-orange font-semibold"
                          : "text-brand-gray-medium hover:text-brand-charcoal"
                      }`}
                    >
                      <Ticket size={16} />
                      My Tickets
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-gray-dark hover:text-brand-charcoal transition-all"
                >
                  Contact Sales
                </button>
                <button
                  onClick={triggerGetStarted}
                  className="rounded-lg bg-brand-charcoal px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-charcoal/90 active:scale-95"
                >
                  Get Started
                </button>
              </div>
            )}

            {/* Profile Dropdown */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-gray-border bg-brand-gray-light text-brand-charcoal transition-all hover:bg-brand-gray-border/30"
                >
                  <User size={18} />
                </button>

                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-brand-gray-border bg-white p-2 shadow-lg ring-1 ring-black/5 animate-fade-in-up z-50">
                    <div className="px-3 py-2 border-b border-brand-gray-light mb-1">
                      <p className="text-xs text-brand-gray-medium font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-brand-charcoal truncate">{currentUser.name}</p>
                      <p className="text-xs text-brand-gray-medium truncate">{currentUser.email}</p>
                    </div>
                    
                    <button
                      onClick={() => {
                        logout();
                        setShowProfileDropdown(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 font-medium"
                    >
                      <LogOut size={16} />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hamburger Button for Mobile */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="flex md:hidden p-2 rounded-lg text-brand-gray-dark hover:text-brand-charcoal hover:bg-brand-gray-light/60 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu Slide-Out Drawer */}
      {showMobileMenu && (
        <div className="fixed inset-0 top-16 z-30 flex md:hidden bg-brand-charcoal/40 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-[280px] bg-white h-full border-r border-brand-gray-border p-5 flex flex-col justify-between shadow-xl overflow-y-auto">
            <div className="space-y-4">
              
              {/* Accordions */}
              <div>
                <button 
                  onClick={() => toggleMobileSection("features")}
                  className="flex w-full items-center justify-between py-2 text-sm font-bold text-brand-charcoal"
                >
                  <span>Features</span>
                  <ChevronDown size={16} className={`transition-transform ${activeMobileSection === "features" ? "rotate-180" : ""}`} />
                </button>
                {activeMobileSection === "features" && (
                  <div className="pl-3 mt-1 space-y-2 border-l-2 border-brand-orange/20 animate-fade-in-up">
                    <Link href="/create" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Ticketing & Payments</Link>
                    <Link href="/discovery" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Marketing Hub</Link>
                    <Link href="/dashboard" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Attendee Check-In</Link>
                    <Link href="/dashboard" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Sales Analytics</Link>
                  </div>
                )}
              </div>

              <div>
                <button 
                  onClick={() => toggleMobileSection("types")}
                  className="flex w-full items-center justify-between py-2 text-sm font-bold text-brand-charcoal"
                >
                  <span>Event Types</span>
                  <ChevronDown size={16} className={`transition-transform ${activeMobileSection === "types" ? "rotate-180" : ""}`} />
                </button>
                {activeMobileSection === "types" && (
                  <div className="pl-3 mt-1 space-y-2 border-l-2 border-brand-orange/20 animate-fade-in-up">
                    <Link href="/discovery?category=Music" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Music &amp; Concerts</Link>
                    <Link href="/discovery?category=Corporate" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Tech Conferences</Link>
                    <Link href="/discovery?category=Food%20%26%20Drink" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Food &amp; Drink</Link>
                    <Link href="/discovery?category=Charity%20%26%20Meetups" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Charity &amp; Community</Link>
                    <Link href="/discovery" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-orange font-bold hover:underline">Browse All Event Formats →</Link>
                  </div>
                )}
              </div>

              <div>
                <button 
                  onClick={() => toggleMobileSection("resources")}
                  className="flex w-full items-center justify-between py-2 text-sm font-bold text-brand-charcoal"
                >
                  <span>Resources</span>
                  <ChevronDown size={16} className={`transition-transform ${activeMobileSection === "resources" ? "rotate-180" : ""}`} />
                </button>
                {activeMobileSection === "resources" && (
                  <div className="pl-3 mt-1 space-y-2 border-l-2 border-brand-orange/20 animate-fade-in-up">
                    <Link href="/" onClick={() => setShowMobileMenu(false)} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange">Organizer Blog</Link>
                    <button onClick={() => { setShowMobileMenu(false); setShowHelpModal(true); }} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange w-full text-left">Help Desk</button>
                    <button onClick={() => { setShowMobileMenu(false); setShowPlaybookModal(true); }} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange w-full text-left">Playbooks &amp; Calculator</button>
                    <button onClick={() => { setShowMobileMenu(false); setShowVideoModal(true); }} className="block py-1 text-xs text-brand-gray-medium hover:text-brand-orange w-full text-left">Video Demos</button>
                  </div>
                )}
              </div>

              <button 
                onClick={() => {
                  setShowMobileMenu(false);
                  setShowPricingModal(true);
                }}
                className="block w-full text-left py-2 text-sm font-bold text-brand-charcoal hover:text-brand-orange"
              >
                Pricing
              </button>

              {currentUser && (
                <div className="pt-4 border-t border-brand-gray-light space-y-2">
                  <p className="text-xs font-bold text-brand-orange">QUICK NAVIGATION</p>
                  {currentUser.role === "Organizer" ? (
                    <>
                      <Link href="/dashboard" onClick={() => setShowMobileMenu(false)} className="flex items-center gap-2 py-1 text-sm font-semibold text-brand-gray-dark">
                        <LayoutDashboard size={16} /> Dashboard
                      </Link>
                      <Link href="/create" onClick={() => setShowMobileMenu(false)} className="flex items-center gap-2 py-1 text-sm font-semibold text-brand-orange">
                        <PlusCircle size={16} /> Create Event
                      </Link>
                    </>
                  ) : (
                    <Link href="/tickets" onClick={() => setShowMobileMenu(false)} className="flex items-center gap-2 py-1 text-sm font-semibold text-brand-orange">
                      <Ticket size={16} /> My Tickets
                    </Link>
                  )}
                </div>
              )}

            </div>

            {/* Mobile Actions Bottom */}
            <div className="border-t border-brand-gray-light pt-4 space-y-2">
              {!currentUser ? (
                <>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setShowMobileMenu(false);
                        openAuthModal("signin");
                      }}
                      className="flex-1 rounded-lg border border-brand-gray-border py-2.5 text-center text-sm font-bold text-brand-charcoal hover:bg-brand-gray-light flex items-center justify-center gap-1.5"
                    >
                      <User size={14} />
                      Sign In
                    </button>
                    <button 
                      onClick={() => {
                        setShowMobileMenu(false);
                        openAuthModal("signup");
                      }}
                      className="flex-1 rounded-lg bg-brand-orange py-2.5 text-center text-sm font-bold text-white hover:bg-brand-orange-dark shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <Sparkles size={14} />
                      Sign Up
                    </button>
                  </div>
                  <button 
                    onClick={() => {
                      setShowMobileMenu(false);
                      setShowContactModal(true);
                    }}
                    className="w-full rounded-lg border border-brand-gray-border py-2 text-center text-xs font-semibold text-brand-gray-medium hover:bg-brand-gray-light"
                  >
                    Contact Sales
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    setShowMobileMenu(false);
                  }}
                  className="w-full rounded-lg border border-red-200 py-2 text-center text-sm font-bold text-red-600 hover:bg-red-50"
                >
                  Log Out
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Pricing Modal */}
      {showPricingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white p-6 shadow-2xl border border-brand-gray-border text-left">
            <button
              onClick={() => setShowPricingModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">Pricing Options</span>
              <h3 className="text-2xl font-extrabold text-brand-charcoal mt-1 uppercase">Simple, Transparent Fees</h3>
              <p className="text-xs text-brand-gray-medium mt-1">Absorb fees or pass them on to your ticket buyers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Free Plan */}
              <div className="rounded-xl border border-brand-gray-border/60 bg-white p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal">Free Events</h4>
                  <p className="text-[11px] text-brand-gray-medium mt-0.5">For workshops, RSVP meetups, and charity causes.</p>
                  <p className="text-3xl font-black text-brand-charcoal mt-4">₹0</p>
                  <p className="text-[10px] text-brand-gray-medium mt-0.5">Always free to list and manage.</p>

                  <ul className="mt-4 space-y-2 text-xs text-brand-gray-dark border-t border-brand-gray-light pt-4">
                    <li className="flex items-center gap-1.5">✓ Unlimited free tickets</li>
                    <li className="flex items-center gap-1.5">✓ Custom registration questions</li>
                    <li className="flex items-center gap-1.5">✓ Real-time attendee dashboard</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setShowPricingModal(false);
                    triggerGetStarted();
                  }}
                  className="mt-6 w-full rounded-lg border border-brand-orange py-2 text-center text-xs font-bold text-brand-orange hover:bg-brand-orange/5 transition-all"
                >
                  Create Free Event
                </button>
              </div>

              {/* Paid Plan */}
              <div className="rounded-xl border-2 border-brand-orange bg-white p-5 flex flex-col justify-between relative">
                <span className="absolute top-3 right-4 bg-brand-orange text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">Popular</span>
                <div>
                  <h4 className="text-sm font-bold text-brand-charcoal">Professional Ticketing</h4>
                  <p className="text-[11px] text-brand-gray-medium mt-0.5">For commercial concerts, conferences, and tours.</p>
                  <p className="text-3xl font-black text-brand-charcoal mt-4">3.5% + ₹20</p>
                  <p className="text-[10px] text-brand-gray-medium mt-0.5">Per ticket sold (No monthly subscription)</p>

                  <ul className="mt-4 space-y-2 text-xs text-brand-gray-dark border-t border-brand-gray-light pt-4">
                    <li className="flex items-center gap-1.5">✓ Advanced payment gateways</li>
                    <li className="flex items-center gap-1.5">✓ Auto GST taxation invoices</li>
                    <li className="flex items-center gap-1.5">✓ Detailed payouts & analytics</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setShowPricingModal(false);
                    triggerGetStarted();
                  }}
                  className="mt-6 w-full rounded-lg bg-brand-orange py-2 text-center text-xs font-bold text-white hover:bg-brand-orange-dark transition-all"
                >
                  Create Paid Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Demos Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-brand-gray-border text-left">
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors z-10"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="p-6 border-b border-brand-gray-light">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">Resources</span>
              <h3 className="text-2xl font-extrabold text-brand-charcoal mt-1 uppercase">Platform Video Demos</h3>
              <p className="text-xs text-brand-gray-medium mt-1">Watch step-by-step guides on using Pinnacle Events to its full potential.</p>
            </div>

            <div className="p-6 space-y-4">
              {[
                { title: "Setting Up Your First Event", duration: "4:32", tag: "Getting Started", color: "bg-brand-orange" },
                { title: "Multi-Tier Ticket Configuration", duration: "6:15", tag: "Ticketing", color: "bg-blue-500" },
                { title: "Using Promo Codes for Max Reach", duration: "3:48", tag: "Marketing", color: "bg-emerald-500" },
                { title: "Attendee Check-In QR Scanner", duration: "5:22", tag: "Check-In", color: "bg-violet-500" },
                { title: "Reading Your Sales Dashboard", duration: "7:10", tag: "Analytics", color: "bg-amber-500" },
                { title: "Processing Refunds & Waitlist", duration: "4:55", tag: "Management", color: "bg-rose-500" },
              ].map((vid, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-brand-gray-border/60 hover:bg-brand-gray-light/40 hover:border-brand-orange/30 transition-all cursor-pointer group">
                  {/* Thumbnail */}
                  <div className={`flex-shrink-0 h-14 w-20 ${vid.color} rounded-lg flex items-center justify-center shadow-md`}>
                    <PlayCircle size={28} className="text-white" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="font-bold text-brand-charcoal text-sm group-hover:text-brand-orange transition-colors">{vid.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-bold bg-brand-gray-light text-brand-gray-medium px-2 py-0.5 rounded-full uppercase tracking-wider">{vid.tag}</span>
                      <span className="text-[10px] text-brand-gray-medium">⏱ {vid.duration}</span>
                    </div>
                  </div>
                  <button className="flex-shrink-0 h-9 w-9 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all">
                    <PlayCircle size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Help Center Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-brand-gray-border text-left">
            <button
              onClick={() => setShowHelpModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors z-10"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="p-6 border-b border-brand-gray-light sticky top-0 bg-white rounded-t-2xl">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">Support</span>
              <h3 className="text-2xl font-extrabold text-brand-charcoal mt-1 uppercase">Help Center</h3>
              <div className="relative mt-3">
                <HelpCircle className="absolute left-3 top-2.5 h-4 w-4 text-brand-gray-medium" />
                <input
                  type="text"
                  placeholder="Search help articles..."
                  value={helpSearch}
                  onChange={(e) => setHelpSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none text-xs"
                />
              </div>
            </div>

            <div className="p-6 space-y-3">
              {([
                { q: "How do I create my first event?", a: "Click the 'Create Event' button in the top navigation or go to /create. Follow the 4-step wizard to fill in event details, agenda, tickets, and publish.", tag: "Getting Started" },
                { q: "How do I add multiple ticket types?", a: "In Step 3 of the event creation wizard, use the 'Ticket Configurations' panel to add as many tiers as needed. Each tier can have its own name, price, capacity, and description.", tag: "Ticketing" },
                { q: "How do promo codes work?", a: "In Step 3, scroll to 'Promo Discount Codes'. Add a code with percentage or fixed discount. Attendees can enter this code during checkout to receive the discount.", tag: "Promotions" },
                { q: "How does attendee check-in work?", a: "Go to your Organizer Dashboard, find the event, and toggle the check-in button for each attendee row. Checked-in attendees are marked with a green status.", tag: "Check-In" },
                { q: "How do I process a refund?", a: "In the Organizer Dashboard, find the attendee's order row and click the red 'Refund' button. This marks the order as refunded and restores the ticket inventory automatically.", tag: "Payments" },
                { q: "Can attendees view their purchased tickets?", a: "Yes! Attendees can switch to 'Attendee Mode' using the mode toggle in the top navigation, then visit 'My Tickets' to see all their orders with QR codes.", tag: "Attendees" },
                { q: "What is GST taxation on tickets?", a: "All paid ticket purchases include 18% GST (9% CGST + 9% SGST) calculated on the pre-discount subtotal. The invoice breakdown is shown at checkout.", tag: "Billing" },
                { q: "How do I export my attendee list?", a: "In the Organizer Dashboard, click the 'Export Roster' button above the attendee table. The CSV will be downloaded (simulated in this demo).", tag: "Management" },
              ] as {q: string; a: string; tag: string}[]).filter(item =>
                helpSearch === "" ||
                item.q.toLowerCase().includes(helpSearch.toLowerCase()) ||
                item.tag.toLowerCase().includes(helpSearch.toLowerCase())
              ).map((item, i) => (
                <div key={i} className="p-4 rounded-xl border border-brand-gray-border/60 hover:border-brand-orange/30 hover:bg-brand-gray-light/30 transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-brand-charcoal text-xs leading-snug">{item.q}</p>
                    <span className="flex-shrink-0 text-[9px] font-bold bg-brand-orange/10 text-brand-orange px-2 py-0.5 rounded-full uppercase tracking-wider">{item.tag}</span>
                  </div>
                  <p className="text-xs text-brand-gray-medium mt-2 leading-relaxed">{item.a}</p>
                </div>
              ))}
              {helpSearch && ([
                { q: "How do I create my first event?", a: "", tag: "Getting Started" },
                { q: "How do I add multiple ticket types?", a: "", tag: "Ticketing" },
              ].filter(item => item.q.toLowerCase().includes(helpSearch.toLowerCase()) || item.tag.toLowerCase().includes(helpSearch.toLowerCase())).length === 0) && (
                <div className="text-center py-8">
                  <HelpCircle size={32} className="text-brand-gray-medium mx-auto mb-2" />
                  <p className="text-sm font-bold text-brand-charcoal">No results found</p>
                  <p className="text-xs text-brand-gray-medium mt-1">Try a different keyword or browse all topics above.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Planning Playbooks Modal with Fee Calculator */}
      {showPlaybookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-brand-gray-border text-left">
            <button
              onClick={() => setShowPlaybookModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors z-10"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="p-6 border-b border-brand-gray-light">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-widest">Planning</span>
              <h3 className="text-2xl font-extrabold text-brand-charcoal mt-1 uppercase">Planning Playbooks</h3>
              <p className="text-xs text-brand-gray-medium mt-1">Templates, checklists, and a live fee calculator to plan your event economics.</p>
            </div>

            <div className="p-6 space-y-6">
              {/* Ticket Fee Calculator */}
              <div className="bg-gradient-to-br from-brand-orange/5 to-brand-orange/10 rounded-2xl border border-brand-orange/20 p-5">
                <h4 className="font-extrabold text-brand-charcoal text-sm flex items-center gap-2 mb-4">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-orange text-white text-[10px] font-bold">₹</span>
                  Live Ticket Fee &amp; Profit Calculator
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1.5">Ticket Price (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={calcTicketPrice}
                      onChange={(e) => setCalcTicketPrice(Number(e.target.value) || 0)}
                      className="w-full px-3 py-2.5 rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none text-sm font-bold bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1.5">Number of Tickets</label>
                    <input
                      type="number"
                      min="1"
                      value={calcTicketQty}
                      onChange={(e) => setCalcTicketQty(Number(e.target.value) || 1)}
                      className="w-full px-3 py-2.5 rounded-xl border border-brand-gray-border focus:border-brand-orange outline-none text-sm font-bold bg-white"
                    />
                  </div>
                </div>

                {/* Computed results */}
                {(() => {
                  const gross = calcTicketPrice * calcTicketQty;
                  const feePerTicket = parseFloat(((calcTicketPrice * calcFeePercent / 100) + calcFeeFixed).toFixed(2));
                  const totalFees = parseFloat((feePerTicket * calcTicketQty).toFixed(2));
                  const gst = parseFloat((gross * 0.18).toFixed(2));
                  const net = parseFloat((gross - totalFees).toFixed(2));
                  return (
                    <div className="space-y-2.5 border-t border-brand-orange/20 pt-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-brand-gray-medium">Gross Revenue</span>
                        <span className="font-extrabold text-brand-charcoal">₹{gross.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-brand-gray-medium">Platform Fee ({calcFeePercent}% + ₹{calcFeeFixed}/ticket)</span>
                        <span className="font-bold text-red-500">-₹{totalFees.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-brand-gray-medium">GST Collected (18% on gross)</span>
                        <span className="font-bold text-brand-gray-dark">₹{gst.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm border-t border-brand-orange/20 pt-2.5 mt-1">
                        <span className="font-extrabold text-brand-charcoal uppercase">Net Payout to You</span>
                        <span className="font-extrabold text-brand-orange text-lg">₹{net.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Planning Templates */}
              <div>
                <h4 className="font-extrabold text-brand-charcoal text-sm mb-3">📋 Planning Checklists &amp; Templates</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: "Event Day Operations Checklist", desc: "75-point guide for smooth on-site execution.", icon: "✅" },
                    { title: "Vendor & Catering Runsheet", desc: "Timeline template for food, AV, and logistics.", icon: "📦" },
                    { title: "Social Media Launch Playbook", desc: "Pre-event promotion strategy across 5 platforms.", icon: "📣" },
                    { title: "Post-Event Wrap-Up Guide", desc: "Attendee surveys, photo ops, and follow-up templates.", icon: "🎉" },
                  ].map((tmpl, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-brand-gray-border/60 hover:bg-brand-gray-light/40 hover:border-brand-orange/30 transition-all cursor-pointer">
                      <span className="text-2xl flex-shrink-0">{tmpl.icon}</span>
                      <div>
                        <p className="font-bold text-brand-charcoal text-xs">{tmpl.title}</p>
                        <p className="text-[11px] text-brand-gray-medium mt-0.5 leading-relaxed">{tmpl.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Sales Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl border border-brand-gray-border text-left">
            <button
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {contactSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in-up">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 animate-bounce">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-brand-charcoal uppercase">Request Received!</h3>
                <p className="text-sm text-brand-gray-medium mt-2 max-w-sm">
                  Our event specialists will review your parameters and email you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <div className="mb-5 flex items-center gap-2">
                  <PhoneCall size={20} className="text-brand-orange" />
                  <h3 className="text-xl font-extrabold text-brand-charcoal uppercase">Talk to Event Experts</h3>
                </div>

                <p className="text-xs text-brand-gray-medium mb-6">
                  Scale your community, integrate API payouts, or customize ticket designs. Tell us about your hosting needs.
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-brand-charcoal mb-1 uppercase">Your Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                        <User size={14} />
                      </span>
                      <input
                        type="text"
                        required
                        className="w-full pl-9 pr-3 py-2 text-xs border border-brand-gray-border rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                        placeholder="John Doe"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-charcoal mb-1 uppercase">Work Email</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                          <Mail size={14} />
                        </span>
                        <input
                          type="email"
                          required
                          className="w-full pl-9 pr-3 py-2 text-xs border border-brand-gray-border rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                          placeholder="john@organization.com"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-charcoal mb-1 uppercase">Organization Name</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                          <Building size={14} />
                        </span>
                        <input
                          type="text"
                          required
                          className="w-full pl-9 pr-3 py-2 text-xs border border-brand-gray-border rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none"
                          placeholder="Pinnacle Labs"
                          value={contactForm.org}
                          onChange={(e) => setContactForm({ ...contactForm, org: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-charcoal mb-1 uppercase">Expected Monthly Attendance</label>
                    <select
                      className="w-full px-3 py-2 text-xs border border-brand-gray-border rounded-lg focus:border-brand-orange outline-none bg-white"
                      value={contactForm.size}
                      onChange={(e) => setContactForm({ ...contactForm, size: e.target.value })}
                    >
                      <option value="<100">Less than 100 people</option>
                      <option value="100-500">100 - 500 people</option>
                      <option value="500-2000">500 - 2,000 people</option>
                      <option value="2000+">More than 2,000 people</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-charcoal mb-1 uppercase">Message / Requirements</label>
                    <textarea
                      rows={3}
                      required
                      className="w-full px-3 py-2 text-xs border border-brand-gray-border rounded-lg focus:border-brand-orange focus:ring-1 focus:ring-brand-orange outline-none resize-none"
                      placeholder="Tell us about the concert, festival, or meetup you are hosting..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-xl bg-brand-orange py-3 text-sm font-bold text-white shadow-lg shadow-brand-orange/20 transition-all hover:bg-brand-orange-dark hover:shadow-xl active:scale-95"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ==================== SIGN IN / SIGN UP AUTH MODAL ==================== */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-brand-gray-border text-left">
            
            {/* Close Button */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-brand-gray-medium hover:text-brand-charcoal p-1 rounded-full hover:bg-brand-gray-light transition-colors z-10"
              aria-label="Close auth modal"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="p-6 pb-0 text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white shadow-md shadow-brand-orange/20 mb-3">
                <Calendar size={24} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-extrabold text-brand-charcoal uppercase">
                {authTab === "signin" ? "Welcome Back" : "Create Account"}
              </h3>
              <p className="text-xs text-brand-gray-medium mt-1">
                {authTab === "signin"
                  ? "Sign in to manage your events and tickets."
                  : "Join Pinnacle Events — start organizing in seconds."}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex mx-6 mt-5 rounded-xl bg-brand-gray-light p-1 gap-1">
              <button
                onClick={() => { setAuthTab("signin"); setAuthError(""); }}
                className={`flex-1 rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  authTab === "signin"
                    ? "bg-white text-brand-charcoal shadow-sm"
                    : "text-brand-gray-medium hover:text-brand-charcoal"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setAuthTab("signup"); setAuthError(""); }}
                className={`flex-1 rounded-lg py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                  authTab === "signup"
                    ? "bg-white text-brand-charcoal shadow-sm"
                    : "text-brand-gray-medium hover:text-brand-charcoal"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
              
              {/* Error Message */}
              {authError && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-red-600 animate-fade-in">
                  {authError}
                </div>
              )}

              {/* Name Field (Sign Up only) */}
              {authTab === "signup" && (
                <div>
                  <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1.5">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                      <User size={14} />
                    </span>
                    <input
                      type="text"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="e.g. Rahul Sen"
                      className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1.5">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                    <Mail size={14} />
                  </span>
                  <input
                    type="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none bg-white"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-1.5">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-brand-gray-medium">
                    <ShieldCheck size={14} />
                  </span>
                  <input
                    type="password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    placeholder={authTab === "signup" ? "Min. 6 characters" : "••••••••"}
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-brand-gray-border focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/30 outline-none bg-white"
                  />
                </div>
              </div>

              {/* Role Selection (Sign Up only) */}
              {authTab === "signup" && (
                <div>
                  <label className="block text-[10px] font-bold text-brand-gray-medium uppercase tracking-wider mb-2">I want to</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAuthRole("Organizer")}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                        authRole === "Organizer"
                          ? "border-brand-orange bg-brand-orange/5 text-brand-orange"
                          : "border-brand-gray-border text-brand-gray-medium hover:border-brand-orange/30"
                      }`}
                    >
                      <LayoutDashboard size={20} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Organize Events</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthRole("Attendee")}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                        authRole === "Attendee"
                          ? "border-emerald-500 bg-emerald-50 text-emerald-600"
                          : "border-brand-gray-border text-brand-gray-medium hover:border-emerald-300"
                      }`}
                    >
                      <Ticket size={20} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Attend Events</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-orange py-3 text-sm font-bold text-white shadow-lg shadow-brand-orange/20 transition-all hover:bg-brand-orange-dark hover:shadow-xl active:scale-95 disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{authTab === "signin" ? "Signing In..." : "Creating Account..."}</span>
                  </>
                ) : (
                  <span>{authTab === "signin" ? "Sign In" : "Create My Account"}</span>
                )}
              </button>

              {/* Toggle Link */}
              <p className="text-center text-xs text-brand-gray-medium pt-1">
                {authTab === "signin" ? (
                  <>
                    Don&apos;t have an account?{" "}
                    <button type="button" onClick={() => { setAuthTab("signup"); setAuthError(""); }} className="text-brand-orange font-bold hover:underline">
                      Sign Up Free
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button type="button" onClick={() => { setAuthTab("signin"); setAuthError(""); }} className="text-brand-orange font-bold hover:underline">
                      Sign In
                    </button>
                  </>
                )}
              </p>

              {/* Divider & Social Hint */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex-grow border-t border-brand-gray-light"></div>
                <span className="text-[10px] text-brand-gray-medium font-semibold uppercase tracking-wider">Or continue with</span>
                <div className="flex-grow border-t border-brand-gray-light"></div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setAuthLoading(true);
                    setTimeout(() => {
                      login("Google User", "user@gmail.com", authTab === "signup" ? authRole : "Organizer");
                      setAuthLoading(false);
                      setShowAuthModal(false);
                    }, 800);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-brand-gray-border py-2.5 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light transition-all"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthLoading(true);
                    setTimeout(() => {
                      login("GitHub User", "user@github.com", authTab === "signup" ? authRole : "Organizer");
                      setAuthLoading(false);
                      setShowAuthModal(false);
                    }, 800);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-brand-gray-border py-2.5 text-xs font-bold text-brand-charcoal hover:bg-brand-gray-light transition-all"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
