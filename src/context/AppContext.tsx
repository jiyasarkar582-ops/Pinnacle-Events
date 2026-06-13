"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export interface Speaker {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
}

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  description: string;
  speakers: string[]; // speaker names
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TicketType {
  id: string;
  name: string;
  price: number; // 0 for free
  capacity: number;
  sold: number;
  description: string;
}

export interface PromoCode {
  code: string;
  discountType: "percentage" | "fixed";
  value: number; // e.g., 20 for 20% or $20
  limit?: number;
  usageCount: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string; // "Music", "Performing Arts", "Food & Drink", "Corporate"
  type: "In-person" | "Virtual";
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  location: string; // physical address or virtual meeting URL
  bannerImage: string;
  capacity: number;
  status: "Draft" | "Published" | "Cancelled" | "Archived";
  tickets: TicketType[];
  promoCodes: PromoCode[];
  agenda: AgendaItem[];
  speakers: Speaker[];
  faqs: FAQItem[];
  organizerName: string;
  organizerBio: string;
  organizerEmail: string;
  waitlist: string[]; // attendee emails
  ratings: { rating: number; review: string; author: string }[];
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  ticketName: string;
  status: "Registered" | "Checked-in" | "Refunded";
  checkInTime?: string;
  formResponses?: Record<string, string>; // T-shirt size, dietary, etc.
}

export interface Order {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  buyerName: string;
  buyerEmail: string;
  ticketsBought: { ticketName: string; quantity: number; price: number }[];
  promoCodeUsed?: string;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  paymentStatus: "Paid" | "Refunded";
  purchaseDate: string;
  attendees: Attendee[];
}

export interface User {
  name: string;
  email: string;
  role: "Organizer" | "Attendee";
}

interface AppContextType {
  currentUser: User | null;
  events: Event[];
  orders: Order[];
  login: (name: string, email: string, role: "Organizer" | "Attendee") => void;
  logout: () => void;
  createEvent: (eventData: Omit<Event, "id" | "organizerName" | "organizerBio" | "organizerEmail" | "waitlist" | "ratings" | "status"> & { status?: "Draft" | "Published" }) => Event;
  updateEvent: (eventId: string, updatedFields: Partial<Event>) => void;
  purchaseTickets: (orderData: Omit<Order, "id" | "purchaseDate" | "paymentStatus">) => Order;
  processRefund: (orderId: string) => void;
  checkInAttendee: (orderId: string, attendeeId: string) => void;
  addToWaitlist: (eventId: string, email: string) => void;
  submitReview: (eventId: string, review: { rating: number; review: string; author: string }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Pre-populated Data
const INITIAL_EVENTS: Event[] = [
  {
    id: "evt-01",
    title: "Acoustic Nights: Live at the Pavilion",
    description: "Experience an intimate evening of raw acoustic performances from leading indie singer-songwriters. Nestled in the heart of Kolkata's premier outdoor space, Acoustic Nights promises an unforgettable evening of storytelling, acoustic guitar melodies, and warm hospitality. Blankets and warm beverages will be provided at the entrance. Food trucks will be serving gourmet sliders and hot chocolate throughout the night.",
    category: "Music",
    type: "In-person",
    date: "2026-07-18",
    time: "18:30",
    location: "Overlook Pavilion, Salt Lake Sector V, Kolkata",
    bannerImage: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop",
    capacity: 250,
    status: "Published",
    tickets: [
      { id: "t-01a", name: "General Admission", price: 499, capacity: 200, sold: 145, description: "Includes entry to the main pavilion. Seating is on a first-come, first-served basis." },
      { id: "t-01b", name: "VIP Front Row", price: 1299, capacity: 50, sold: 42, description: "Includes front-row seating, a complimentary beverage voucher, and exclusive post-show artist meet-and-greet." }
    ],
    promoCodes: [
      { code: "EARLY20", discountType: "percentage", value: 20, usageCount: 12 },
      { code: "INDIE50", discountType: "fixed", value: 50, usageCount: 5 }
    ],
    agenda: [
      { id: "ag-01a", time: "18:30 - 19:00", title: "Gates Open & Seating", description: "Grab your spot, grab a beverage, and enjoy pre-show ambient selections.", speakers: [] },
      { id: "ag-01b", time: "19:00 - 20:00", title: "Opening Performance: Riya Sen", description: "Riya performs tracks from her latest folk-rock EP, 'Wildflowers'.", speakers: ["Riya Sen"] },
      { id: "ag-01c", time: "20:15 - 21:45", title: "Headlining Set: The Wanderer", description: "An extended acoustic storytelling set featuring standard folk instrumentation and live loops.", speakers: ["The Wanderer"] }
    ],
    speakers: [
      { id: "sp-01a", name: "Riya Sen", role: "Indie-Folk Singer-Songwriter", bio: "Riya Sen is a classical-trained acoustic artist whose soulful melodies have garnered over 2 million streams on Spotify.", photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop" },
      { id: "sp-01b", name: "The Wanderer", role: "Multi-Instrumentalist & Artist", bio: "The Wanderer blends traditional acoustic guitar styles with modern synth loops and evocative poetry.", photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop" }
    ],
    faqs: [
      { question: "Is seating provided?", answer: "Yes, standard folding chairs are provided in the VIP rows. General Admission features rug-and-pillow seating. Feel free to bring your own lawn chairs or picnic blankets!" },
      { question: "Is there parking available?", answer: "Yes, there is a paid municipal parking lot located directly adjacent to the Pavilion entrance." }
    ],
    organizerName: "Acoustic Collective",
    organizerBio: "Curators of premium acoustic experiences across metropolitan spaces.",
    organizerEmail: "info@acousticcollective.com",
    waitlist: [],
    ratings: [
      { rating: 5, review: "The vibe was unmatched. Simple, intimate, and beautifully curated.", author: "Arjun Mehta" },
      { rating: 4, review: "Amazing singers, but the food queues were a bit long. Overall highly recommended!", author: "Sania Das" }
    ]
  },
  {
    id: "evt-02",
    title: "Global Tech Summit 2026",
    description: "The premier event for developers, product managers, and tech leaders. Join us virtual for 3 tracks of cutting-edge keynotes, workshops, and panel sessions on AI Infrastructure, Advanced Web APIs, and Security Systems. Engage directly in Q&A with tech architects, collaborate in virtual lounges, and gain industry insights to scale your business.",
    category: "Corporate",
    type: "Virtual",
    date: "2026-08-10",
    time: "09:00",
    location: "https://zoom.us/j/globaltechsummit2026",
    bannerImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop",
    capacity: 1000,
    status: "Published",
    tickets: [
      { id: "t-02a", name: "Virtual Pass (Free)", price: 0, capacity: 800, sold: 520, description: "Includes live stream access to all track keynotes and chat lobbies." },
      { id: "t-02b", name: "All-Access Premium", price: 2999, capacity: 200, sold: 88, description: "Includes access to workshops, downloadable recordings, virtual lounge networking, and 1-on-1 speaker breakout rooms." }
    ],
    promoCodes: [
      { code: "TECHSUMMIT10", discountType: "percentage", value: 10, usageCount: 20 }
    ],
    agenda: [
      { id: "ag-02a", time: "09:00 - 09:30", title: "Opening Keynote: Scaling in the AI Era", description: "A high-level view of how AI systems are changing cloud computing topologies.", speakers: ["Dr. Sarah Chen"] },
      { id: "ag-02b", time: "09:45 - 11:15", title: "Workshop: Building Agentic Web Apps", description: "Hands-on implementation of AI workflows using React and real-time sockets.", speakers: ["Vikram Rao"] }
    ],
    speakers: [
      { id: "sp-02a", name: "Dr. Sarah Chen", role: "VP of AI Systems, Pinnacle Labs", bio: "Dr. Chen leads research on high-performance vector infrastructure and neural compilers.", photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop" },
      { id: "sp-02b", name: "Vikram Rao", role: "Principal Architect, DevCore", bio: "Vikram is a core developer of popular frontend frameworks and open-source orchestration tools.", photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=250&auto=format&fit=crop" }
    ],
    faqs: [
      { question: "How will I receive the meeting link?", answer: "The Zoom access details will be embedded in your registration e-ticket and sent to your email 24 hours prior to the event start." },
      { question: "Are recordings available?", answer: "Yes, All-Access Premium ticket holders will have lifetime access to session recordings. Free passes do not include recordings." }
    ],
    organizerName: "Pinnacle Tech Events",
    organizerBio: "Enabling digital transformation through community education and global summit curation.",
    organizerEmail: "events@pinnaclelabs.com",
    waitlist: [],
    ratings: [
      { rating: 5, review: "Unbelievable session quality. Sarah's keynote alone was worth the premium ticket.", author: "Neha Sen" }
    ]
  },
  {
    id: "evt-03",
    title: "Culinary Masters: Gourmet Pairing & Wine Tasting",
    description: "Join us for an exclusive 5-course tasting menu prepared by Master Chef Ananya Banerjee, with expert wine pairings curated by Sommelier Michael Laurent. Set in a gorgeous candlelit hall, this culinary journey celebrates organic seasonal harvests, traditional slow-cooking techniques, and vintage wines from around the world. A must-attend for food enthusiasts and wine connoisseurs alike.",
    category: "Food & Drink",
    type: "In-person",
    date: "2026-07-25",
    time: "19:30",
    location: "Glasshouse Restaurant, Park Street, Kolkata",
    bannerImage: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop",
    capacity: 60,
    status: "Published",
    tickets: [
      { id: "t-03a", name: "General Admission Ticket", price: 3499, capacity: 60, sold: 58, description: "Includes full 5-course tasting menu, wine pairings, and Sommelier guidebook." }
    ],
    promoCodes: [
      { code: "PAIRING15", discountType: "percentage", value: 15, usageCount: 4 }
    ],
    agenda: [
      { id: "ag-03a", time: "19:30 - 20:00", title: "Welcome Wine Reception", description: "Taste sparkling vintages and artisanal cheese platters in the foyer.", speakers: [] },
      { id: "ag-03b", time: "20:00 - 22:00", title: "5-Course Tasting Menu", description: "Each course will be introduced by Chef Ananya and paired live by Michael.", speakers: ["Ananya Banerjee", "Michael Laurent"] }
    ],
    speakers: [
      { id: "sp-03a", name: "Ananya Banerjee", role: "Award-winning Master Chef", bio: "Chef Ananya specializes in fusion gourmet cuisine, combining classical European techniques with heritage regional recipes.", photoUrl: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=250&auto=format&fit=crop" },
      { id: "sp-03b", name: "Michael Laurent", role: "Sommelier, Bordeaux Vineyards", bio: "Sommelier Michael has spent 15 years curating wine cellars and teaching wine pairing seminars globally.", photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=250&auto=format&fit=crop" }
    ],
    faqs: [
      { question: "Can dietary restrictions be accommodated?", answer: "Yes! During checkout, there is an attendee form where you can specify vegetarian, vegan, gluten-free, or specific allergen restrictions. Our kitchen will prepare customized course alternatives." }
    ],
    organizerName: "Gourmet Table",
    organizerBio: "Connecting food lovers with elite culinary artists.",
    organizerEmail: "hello@gourmettable.com",
    waitlist: [],
    ratings: []
  },
  {
    id: "evt-05",
    title: "Kolkata Green Marathon & Tree Plantation Drive",
    description: "Join us for an inspiring 10km Green Marathon through the scenic lanes of Kolkata, culminating in a tree plantation drive at Rabindra Sarobar. This community-led charity initiative raises funds to plant 5,000 trees across urban green belts and supports environmental education for local schools. All proceeds will be donated to the Kolkata Urban Forest Foundation. Every participant receives an eco-certificate, a reusable water bottle, and a sapling kit to plant at home.",
    category: "Charity & Meetups",
    type: "In-person",
    date: "2026-08-02",
    time: "06:00",
    location: "Rabindra Sarobar, Southern Avenue, Kolkata",
    bannerImage: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop",
    capacity: 500,
    status: "Published",
    tickets: [
      { id: "t-05a", name: "Community Pass (Free)", price: 0, capacity: 300, sold: 180, description: "Free community registration. Includes bib number and plantation kit." },
      { id: "t-05b", name: "Champion Sponsor Runner", price: 999, capacity: 200, sold: 87, description: "Includes race number, premium t-shirt, medal, eco-certificate, and sapling pack. Proceeds go to the Urban Forest Foundation." }
    ],
    promoCodes: [
      { code: "GREEN50", discountType: "fixed", value: 50, usageCount: 15 }
    ],
    agenda: [
      { id: "ag-05a", time: "06:00 - 06:30", title: "Participant Registration & Warm-Up", description: "Collect bib numbers, warm up with the group trainer, and hear safety briefing.", speakers: [] },
      { id: "ag-05b", time: "06:30 - 08:30", title: "Green Marathon: 10km Run", description: "A scenic community 10km run across Rabindra Sarobar and surrounding parks.", speakers: [] },
      { id: "ag-05c", time: "09:00 - 10:30", title: "Tree Plantation Drive & Closing Ceremony", description: "All participants plant their saplings together at the designated urban forest zone. Awards and eco-medals distributed.", speakers: ["Dr. Sonal Mehta"] }
    ],
    speakers: [
      { id: "sp-05a", name: "Dr. Sonal Mehta", role: "Environmental Activist & Founder, Urban Forest Foundation", bio: "Dr. Sonal Mehta has led urban reforestation projects across 12 Indian cities, planting over 200,000 trees in the last decade.", photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=250&auto=format&fit=crop" }
    ],
    faqs: [
      { question: "Is there an age limit to participate?", answer: "The Green Marathon is open to all ages. Children under 12 must be accompanied by a registered adult guardian." },
      { question: "What happens if I can't run the full 10km?", answer: "No worries! You can walk the entire route at your own pace. The event is about participation and community, not competition." }
    ],
    organizerName: "Kolkata Green Collective",
    organizerBio: "A volunteer-driven urban sustainability initiative creating greener, healthier cities through community action.",
    organizerEmail: "john@example.com",
    waitlist: [],
    ratings: [
      { rating: 5, review: "Absolutely heartwarming event. The plantation drive was the highlight of 2025!", author: "Meena Roy" }
    ]
  },
  {
    id: "evt-04",
    title: "Shakespeare in the Park: Hamlet",
    description: "Witness a dramatic, contemporary open-air adaptation of William Shakespeare's masterpiece, 'Hamlet'. Directed by theatrical veteran Kabir Sen and featuring a brilliant local cast, this performance utilizes dynamic lighting designs, ambient soundscapes, and stunning natural elements to recreate Elsinore Castle in our beautiful urban forest. Perfect for drama lovers, students, and families.",
    category: "Performing Arts",
    type: "In-person",
    date: "2026-07-30",
    time: "17:00",
    location: "Rabindra Sarobar Amphitheatre, Southern Avenue, Kolkata",
    bannerImage: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1200&auto=format&fit=crop",
    capacity: 300,
    status: "Published",
    tickets: [
      { id: "t-04a", name: "Student Pass (ID Required)", price: 150, capacity: 100, sold: 95, description: "Discounted entry for students. Valid student ID must be shown at gates." },
      { id: "t-04b", name: "General Admission", price: 350, capacity: 150, sold: 120, description: "Standard entry pass. Seating in middle/upper tiers." },
      { id: "t-04c", name: "Premium Ground Tier", price: 600, capacity: 50, sold: 48, description: "Includes front-center seats closest to the action with high-quality acoustic sound projection." }
    ],
    promoCodes: [],
    agenda: [
      { id: "ag-04a", time: "17:00 - 17:30", title: "Introductory Lecture: Hamlet in the 21st Century", description: "Director Kabir Sen outlines the modern adaptation framing and themes.", speakers: ["Kabir Sen"] },
      { id: "ag-04b", time: "17:45 - 20:15", title: "Hamlet (Act I to Act V)", description: "The full performance, including a 15-minute intermission at Act III.", speakers: [] }
    ],
    speakers: [
      { id: "sp-04a", name: "Kabir Sen", role: "Theatrical Director & Scholar", bio: "Kabir Sen has directed over 40 classical plays and teaches Theatre Arts at the National Academy.", photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=250&auto=format&fit=crop" }
    ],
    faqs: [
      { question: "What happens if it rains?", answer: "In the event of light rain, the show will continue. In case of heavy storms/downpours, the play will be rescheduled, and your tickets will be valid for the new date or refundable." }
    ],
    organizerName: "Kolkata Players",
    organizerBio: "Independent theatre company committed to staging immersive and modern adaptations of classics.",
    organizerEmail: "contact@kolkataplayers.org",
    waitlist: [],
    ratings: [
      { rating: 5, review: "Kabir Sen did it again. Modern, dark, and highly impactful.", author: "Pradeep K." }
    ]
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-9872",
    eventId: "evt-01",
    eventTitle: "Acoustic Nights: Live at the Pavilion",
    eventDate: "2026-07-18",
    buyerName: "Rahul Sharma",
    buyerEmail: "rahul@gmail.com",
    ticketsBought: [
      { ticketName: "General Admission", quantity: 2, price: 499 }
    ],
    promoCodeUsed: "EARLY20",
    discountAmount: 199.6,
    taxAmount: 71.86,
    totalAmount: 870.26,
    paymentStatus: "Paid",
    purchaseDate: "2026-06-12 14:32",
    attendees: [
      { id: "att-01", name: "Rahul Sharma", email: "rahul@gmail.com", ticketName: "General Admission", status: "Checked-in", checkInTime: "2026-06-13 17:15", formResponses: { notes: "Wants a warm blanket" } },
      { id: "att-02", name: "Priya Sharma", email: "priya@gmail.com", ticketName: "General Admission", status: "Registered", formResponses: { notes: "" } }
    ]
  },
  {
    id: "ord-9873",
    eventId: "evt-02",
    eventTitle: "Global Tech Summit 2026",
    eventDate: "2026-08-10",
    buyerName: "Amit Gupta",
    buyerEmail: "amit@devcorp.com",
    ticketsBought: [
      { ticketName: "All-Access Premium", quantity: 1, price: 2999 }
    ],
    discountAmount: 0,
    taxAmount: 269.91,
    totalAmount: 3268.91,
    paymentStatus: "Paid",
    purchaseDate: "2026-06-13 10:10",
    attendees: [
      { id: "att-03", name: "Amit Gupta", email: "amit@devcorp.com", ticketName: "All-Access Premium", status: "Registered", formResponses: { tShirtSize: "L", jobTitle: "Lead Developer" } }
    ]
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedUser = localStorage.getItem("event_app_user");
        const storedEvents = localStorage.getItem("event_app_events");
        const storedOrders = localStorage.getItem("event_app_orders");

        if (storedUser) {
          try {
            setCurrentUser(JSON.parse(storedUser));
          } catch (e) {
            console.error("Failed to parse stored user, resetting:", e);
            const defaultUser: User = { name: "John Doe", email: "john@example.com", role: "Organizer" };
            setCurrentUser(defaultUser);
            localStorage.setItem("event_app_user", JSON.stringify(defaultUser));
          }
        } else {
          // Default guest user / default attendee to start
          const defaultUser: User = { name: "John Doe", email: "john@example.com", role: "Organizer" };
          setCurrentUser(defaultUser);
          localStorage.setItem("event_app_user", JSON.stringify(defaultUser));
        }

        if (storedEvents) {
          try {
            const parsedEvents = JSON.parse(storedEvents);
            if (Array.isArray(parsedEvents)) {
              setEvents(parsedEvents);
            } else {
              setEvents(INITIAL_EVENTS);
              localStorage.setItem("event_app_events", JSON.stringify(INITIAL_EVENTS));
            }
          } catch (e) {
            console.error("Failed to parse stored events, resetting:", e);
            setEvents(INITIAL_EVENTS);
            localStorage.setItem("event_app_events", JSON.stringify(INITIAL_EVENTS));
          }
        } else {
          setEvents(INITIAL_EVENTS);
          localStorage.setItem("event_app_events", JSON.stringify(INITIAL_EVENTS));
        }

        if (storedOrders) {
          try {
            const parsedOrders = JSON.parse(storedOrders);
            if (Array.isArray(parsedOrders)) {
              setOrders(parsedOrders);
            } else {
              setOrders(INITIAL_ORDERS);
              localStorage.setItem("event_app_orders", JSON.stringify(INITIAL_ORDERS));
            }
          } catch (e) {
            console.error("Failed to parse stored orders, resetting:", e);
            setOrders(INITIAL_ORDERS);
            localStorage.setItem("event_app_orders", JSON.stringify(INITIAL_ORDERS));
          }
        } else {
          setOrders(INITIAL_ORDERS);
          localStorage.setItem("event_app_orders", JSON.stringify(INITIAL_ORDERS));
        }
      } catch (err) {
        console.error("Error loading localStorage data:", err);
        // Fallbacks in case of security blocks
        setCurrentUser({ name: "John Doe", email: "john@example.com", role: "Organizer" });
        setEvents(INITIAL_EVENTS);
        setOrders(INITIAL_ORDERS);
      } finally {
        setIsLoaded(true);
      }
    }
  }, []);

  // Sync state helpers
  const saveUser = (user: User | null) => {
    setCurrentUser(user);
    try {
      if (user) {
        localStorage.setItem("event_app_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("event_app_user");
      }
    } catch (e) {
      console.warn("Storage writing blocked:", e);
    }
  };

  const saveEvents = (updatedEvents: Event[]) => {
    setEvents(updatedEvents);
    try {
      localStorage.setItem("event_app_events", JSON.stringify(updatedEvents));
    } catch (e) {
      console.warn("Storage writing blocked:", e);
    }
  };

  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    try {
      localStorage.setItem("event_app_orders", JSON.stringify(updatedOrders));
    } catch (e) {
      console.warn("Storage writing blocked:", e);
    }
  };

  // Auth Operations
  const login = (name: string, email: string, role: "Organizer" | "Attendee") => {
    saveUser({ name, email, role });
  };

  const logout = () => {
    saveUser(null);
  };

  // Event Management Operations
  const createEvent = (eventData: Omit<Event, "id" | "organizerName" | "organizerBio" | "organizerEmail" | "waitlist" | "ratings" | "status"> & { status?: "Draft" | "Published" }) => {
    const newEvent: Event = {
      ...eventData,
      id: `evt-${Math.floor(100000 + Math.random() * 900000)}`,
      organizerName: currentUser?.name || "Guest Creator",
      organizerBio: "Independent event organizer.",
      organizerEmail: currentUser?.email || "creator@example.com",
      waitlist: [],
      ratings: [],
      status: eventData.status || "Published"
    };

    const updatedEvents = [...events, newEvent];
    saveEvents(updatedEvents);
    return newEvent;
  };

  const updateEvent = (eventId: string, updatedFields: Partial<Event>) => {
    const updatedEvents = events.map((evt) => {
      if (evt.id === eventId) {
        return { ...evt, ...updatedFields };
      }
      return evt;
    });
    saveEvents(updatedEvents);
  };

  // Checkout Operations
  const purchaseTickets = (orderData: Omit<Order, "id" | "purchaseDate" | "paymentStatus">) => {
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      purchaseDate: new Date().toISOString().replace("T", " ").substring(0, 16),
      paymentStatus: "Paid"
    };

    // Update tickets sold in the event (null safe)
    const updatedEvents = events.map((evt) => {
      if (evt.id === orderData.eventId) {
        const evtTickets = Array.isArray(evt.tickets) ? evt.tickets : [];
        const boughtTickets = Array.isArray(orderData.ticketsBought) ? orderData.ticketsBought : [];
        const updatedTickets = evtTickets.map((tkt) => {
          const bought = boughtTickets.find((b) => b.ticketName === tkt.name);
          if (bought) {
            return { ...tkt, sold: (tkt.sold || 0) + bought.quantity };
          }
          return tkt;
        });
        return { ...evt, tickets: updatedTickets };
      }
      return evt;
    });

    saveEvents(updatedEvents);
    const updatedOrders = [newOrder, ...(Array.isArray(orders) ? orders : [])];
    saveOrders(updatedOrders);
    return newOrder;
  };

  // Refund Order Operations
  const processRefund = (orderId: string) => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    const orderToRefund = safeOrders.find((o) => o.id === orderId);
    if (!orderToRefund) return;

    // Mark order as refunded
    const updatedOrders = safeOrders.map((o) => {
      if (o.id === orderId) {
        return {
          ...o,
          paymentStatus: "Refunded" as const,
          attendees: (Array.isArray(o.attendees) ? o.attendees : []).map((att) => ({ ...att, status: "Refunded" as const }))
        };
      }
      return o;
    });
    saveOrders(updatedOrders);

    // Revert tickets sold counts in event (null safe)
    const updatedEvents = events.map((evt) => {
      if (evt.id === orderToRefund.eventId) {
        const evtTickets = Array.isArray(evt.tickets) ? evt.tickets : [];
        const boughtTickets = Array.isArray(orderToRefund.ticketsBought) ? orderToRefund.ticketsBought : [];
        const updatedTickets = evtTickets.map((tkt) => {
          const bought = boughtTickets.find((b) => b.ticketName === tkt.name);
          if (bought) {
            return { ...tkt, sold: Math.max(0, (tkt.sold || 0) - bought.quantity) };
          }
          return tkt;
        });
        return { ...evt, tickets: updatedTickets };
      }
      return evt;
    });
    saveEvents(updatedEvents);
  };

  // Attendee Check-In Operation
  const checkInAttendee = (orderId: string, attendeeId: string) => {
    const updatedOrders = orders.map((ord) => {
      if (ord.id === orderId) {
        const updatedAttendees = ord.attendees.map((att) => {
          if (att.id === attendeeId) {
            const isCheckedIn = att.status === "Checked-in";
            return {
              ...att,
              status: isCheckedIn ? ("Registered" as const) : ("Checked-in" as const),
              checkInTime: isCheckedIn ? undefined : new Date().toISOString().replace("T", " ").substring(0, 16)
            };
          }
          return att;
        });
        return { ...ord, attendees: updatedAttendees };
      }
      return ord;
    });
    saveOrders(updatedOrders);
  };

  // Waitlist Configuration
  const addToWaitlist = (eventId: string, email: string) => {
    const updatedEvents = events.map((evt) => {
      if (evt.id === eventId) {
        if (!evt.waitlist.includes(email)) {
          return { ...evt, waitlist: [...evt.waitlist, email] };
        }
      }
      return evt;
    });
    saveEvents(updatedEvents);
  };

  // Event Reviews Post-Event
  const submitReview = (eventId: string, review: { rating: number; review: string; author: string }) => {
    const updatedEvents = events.map((evt) => {
      if (evt.id === eventId) {
        return { ...evt, ratings: [...evt.ratings, review] };
      }
      return evt;
    });
    saveEvents(updatedEvents);
  };

  // Guard loading state
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-brand-gray-light">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
          <p className="text-brand-gray-medium font-medium">Loading Event Pinnacle...</p>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        events,
        orders,
        login,
        logout,
        createEvent,
        updateEvent,
        purchaseTickets,
        processRefund,
        checkInAttendee,
        addToWaitlist,
        submitReview
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
