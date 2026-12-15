import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

export interface Treatment {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  durationMinutes: number;
  price: number;
  image: string;
  preparation: string;
  aftercare: string;
  isActive: boolean;
  isFeatured: boolean;
}

export interface Therapist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  experienceYears: number;
  avatar: string;
  rating: number;
  reviewsCount: number;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  treatmentId: string;
  treatmentName: string;
  priceSnapshot: number;
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "10:00 AM"
  therapistId: string;
  therapistName: string;
  status: 'pending' | 'confirmed' | 'rejected' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled';
  notes?: string;
  rejectionReason?: string;
  createdAt: string;
  paymentStatus: 'paid' | 'pending' | 'pay_at_clinic';
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
}

export interface Review {
  id: string;
  bookingId: string;
  userName: string;
  treatmentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'therapist';
  avatar?: string;
}

interface AppContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  userRole: 'customer' | 'admin' | 'therapist';
  setUserRole: (role: 'customer' | 'admin' | 'therapist') => void;
  treatments: Treatment[];
  setTreatments: React.Dispatch<React.SetStateAction<Treatment[]>>;
  therapists: Therapist[];
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  articles: Article[];
  reviews: Review[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (id: string, status: Booking['status'], reason?: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  addTreatment: (treatment: Omit<Treatment, 'id'>) => void;
  updateTreatment: (id: string, treatment: Partial<Treatment>) => void;
  deleteTreatment: (id: string) => void;
  loginAsRole: (role: 'customer' | 'admin' | 'therapist') => void;
  logout: () => void;
}

const initialTreatments: Treatment[] = [
  {
    id: "t-1",
    name: "Lumière Signature Gold Facial",
    slug: "lumiere-signature-gold-facial",
    category: "Anti-Aging & Glow",
    shortDescription: "Our flagship 24k gold infusion facial for ultimate cellular rejuvenation and luminous radiance.",
    description: "The crown jewel of Lumière Skin. This multi-step luxury facial uses pure 24-karat gold peptides, micro-current lifting technology, and botanical stem cell serums to instantly firm, hydrate, and restore a pristine, lit-from-within glow.",
    benefits: ["Instant collagen stimulation & firming", "Deep cellular hydration & barrier repair", "Radiant luminosity and glass-skin texture", "Reduces fine lines with micro-current massage"],
    durationMinutes: 90,
    price: 1250000,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000",
    preparation: "Avoid aggressive chemical peels or retinoids 48 hours prior to your session.",
    aftercare: "Wear SPF 50+ daily. Avoid heavy makeup and intense sauna sessions for 24 hours.",
    isActive: true,
    isFeatured: true
  },
  {
    id: "t-2",
    name: "Hydra-Infusion Botanical Glow",
    slug: "hydra-infusion-botanical-glow",
    category: "Hydration & Cleansing",
    shortDescription: "Advanced vortex extraction paired with rare orchid and antioxidant botanical infusions.",
    description: "Designed for dehydrated or stressed complexions. Gentle pneumatic vacuum extraction cleanses pores while infusing custom hyaluronic acid and rare orchid extracts directly into the epidermis.",
    benefits: ["Pore decongestion without irritation", "Intense multi-depth moisture infusion", "Soothes redness and environmental fatigue", "Smooth, supple texture"],
    durationMinutes: 60,
    price: 850000,
    image: "https://images.unsplash.com/photo-1512290900672-8cd37af24d39?auto=format&fit=crop&q=80&w=1000",
    preparation: "Come with clean skin if possible. No special preparation required.",
    aftercare: "Keep skin hydrated with gentle serums and hydrating mists.",
    isActive: true,
    isFeatured: true
  },
  {
    id: "t-3",
    name: "Crystal Clear Acne & Barrier Repair",
    slug: "crystal-clear-acne-barrier-repair",
    category: "Acne & Clarifying",
    shortDescription: "Targeted LED blue-red light therapy and salicylic enzyme peeling for troubled complexions.",
    description: "A clinical yet gentle protocol that targets blemish-causing bacteria while calming active inflammation and repairing the compromised skin lipid barrier.",
    benefits: ["Eliminates acne bacteria and prevents future breakouts", "Calms cystic inflammation and redness", "Regulates sebum production", "Restores healthy microbiome balance"],
    durationMinutes: 75,
    price: 950000,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000",
    preparation: "Discontinue active acne spot treatments 24 hours prior.",
    aftercare: "Use non-comedogenic physical sunscreen and avoid picking or touching the skin.",
    isActive: true,
    isFeatured: true
  },
  {
    id: "t-4",
    name: "Cellular White Orchid Brightening",
    slug: "cellular-white-orchid-brightening",
    category: "Pigmentation & Brightening",
    shortDescription: "Advanced Vitamin C nanoneedling and White Orchid extract to fade hyperpigmentation.",
    description: "Fade stubborn sun spots, melasma, and dullness with our high-potency stable Vitamin C serum infusion and antioxidant-rich white orchid flower extracts.",
    benefits: ["Diminishes dark spots and uneven skin tone", "Inhibits melanin overproduction safely", "Boosts overall luminosity", "Protects against oxidative stress"],
    durationMinutes: 75,
    price: 1100000,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1000",
    preparation: "Avoid sun tanning for 5 days prior to treatment.",
    aftercare: "Strict daily broad-spectrum SPF 50 application is mandatory.",
    isActive: true,
    isFeatured: true
  },
  {
    id: "t-5",
    name: "Velvet Soothing Calming Ritual",
    slug: "velvet-soothing-calming-ritual",
    category: "Sensitive & Calming",
    shortDescription: "Cryo-globule cooling therapy and centella asiatica mask for reactive, sensitive skin.",
    description: "Specifically formulated for rosacea, post-laser, or highly reactive skin. Chilled cryo-globules constrict capillaries, lock in moisture, and instantly soothe irritation.",
    benefits: ["Immediate reduction of flushing and heat", "Strengthens delicate capillary walls", "Deeply comforting botanical compresses", "Restores calm, balanced complexion"],
    durationMinutes: 60,
    price: 750000,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000",
    preparation: "Inform your therapist of any known contact allergies.",
    aftercare: "Use fragrance-free, hypoallergenic moisturizers for the next 48 hours.",
    isActive: true,
    isFeatured: false
  },
  {
    id: "t-6",
    name: "Onyx Charcoal Deep Pore Detox",
    slug: "onyx-charcoal-deep-pore-detox",
    category: "Hydration & Cleansing",
    shortDescription: "Binchotan charcoal mask and ultrasonic scrubber for urban pollution removal.",
    description: "Counteract the effects of city smog and particulate pollution. Activated Japanese Binchotan charcoal draws out micro-toxins while ultrasonic waves purge congested sebum.",
    benefits: ["Removes microscopic urban pollutants", "Deeply purifies enlarged pores", "Balances oily T-zones", "Refines skin grain and touch"],
    durationMinutes: 60,
    price: 800000,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000",
    preparation: "Standard consultation on skin sensitivities.",
    aftercare: "Keep skin clean and avoid heavy occlusive oils for 24 hours.",
    isActive: true,
    isFeatured: false
  }
];

const initialTherapists: Therapist[] = [
  {
    id: "th-1",
    name: "Dr. Maya Santoso, Sp.KK",
    role: "Lead Dermatologist & Medical Director",
    specialty: "Clinical Anti-Aging & Barrier Reconstruction",
    bio: "With over 12 years in aesthetic dermatology across Jakarta and Singapore, Dr. Maya combines rigorous clinical science with a bespoke luxury touch.",
    experienceYears: 12,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=500",
    rating: 4.98,
    reviewsCount: 342,
    isAvailable: true
  },
  {
    id: "th-2",
    name: "Elena Vanya",
    role: "Senior Master Esthetician",
    specialty: "Hydrafacial, Lymphatic Drainage & Glow Protocols",
    bio: "Trained in Seoul and Paris, Elena is renowned for her signature facial massage techniques and mastery of glass-skin infusions.",
    experienceYears: 8,
    avatar: "https://images.unsplash.com/photo-1594824813589-9b9909240899?auto=format&fit=crop&q=80&w=500",
    rating: 4.95,
    reviewsCount: 289,
    isAvailable: true
  },
  {
    id: "th-3",
    name: "Nadya Pramesti",
    role: "Clinical Esthetician & Acne Specialist",
    specialty: "Sensitive Skin, LED Light Therapy & Extraction",
    bio: "Nadya's gentle touch and deep understanding of tropical climate skin issues have made her a favorite among clients seeking blemish-free transformation.",
    experienceYears: 6,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500",
    rating: 4.92,
    reviewsCount: 198,
    isAvailable: true
  }
];

const initialBookings: Booking[] = [
  {
    id: "lum-8839",
    userId: "usr-cust-1",
    userName: "Jessica Iskandar",
    userEmail: "jessica@example.com",
    userPhone: "+62 812-3456-7890",
    treatmentId: "t-1",
    treatmentName: "Lumière Signature Gold Facial",
    priceSnapshot: 1250000,
    durationMinutes: 90,
    date: "2025-05-15",
    timeSlot: "10:00 AM",
    therapistId: "th-2",
    therapistName: "Elena Vanya",
    status: "confirmed",
    notes: "Please focus on jawline contouring and extra hydration.",
    createdAt: "2025-05-01T08:30:00Z",
    paymentStatus: "paid"
  },
  {
    id: "lum-8840",
    userId: "usr-cust-1",
    userName: "Jessica Iskandar",
    userEmail: "jessica@example.com",
    userPhone: "+62 812-3456-7890",
    treatmentId: "t-3",
    treatmentName: "Crystal Clear Acne & Barrier Repair",
    priceSnapshot: 950000,
    durationMinutes: 75,
    date: "2025-04-10",
    timeSlot: "02:00 PM",
    therapistId: "th-3",
    therapistName: "Nadya Pramesti",
    status: "completed",
    notes: "Follow up after minor hormonal breakout.",
    createdAt: "2025-04-01T10:00:00Z",
    paymentStatus: "paid"
  }
];

const initialArticles: Article[] = [
  {
    id: "art-1",
    title: "The Science of 24k Gold Infusions: Why Luxury Skincare Works",
    slug: "science-of-24k-gold-infusions",
    category: "Skin Science",
    excerpt: "Discover how micro-active gold peptides stimulate electron transfer in cells, boosting collagen and warding off free radical damage.",
    content: "Gold has been revered for centuries as a symbol of eternal youth, used by Cleopatra and ancient dynasties. In modern dermatological science, 24k colloidal gold acts as a potent anti-inflammatory agent that inhibits collagen breakdown, promotes lymphatic drainage, and reflects light for an immediate optical radiance. When paired with bio-peptides, it penetrates deep into the dermal matrix to support elasticity and firmness.",
    author: "Dr. Maya Santoso, Sp.KK",
    date: "May 2, 2025",
    image: "https://images.unsplash.com/photo-1512290900672-8cd37af24d39?auto=format&fit=crop&q=80&w=800",
    readTime: "4 min read"
  },
  {
    id: "art-2",
    title: "Navigating Tropical Humidity Without Compromising Your Skin Barrier",
    slug: "tropical-humidity-skin-barrier",
    category: "Expert Advice",
    excerpt: "How to balance hydration and oil control in Southeast Asia's challenging climate without triggering breakouts.",
    content: "Living in high humidity often tricks us into skipping proper moisturization. However, excessive air conditioning and UV radiation can quietly compromise your lipid barrier. The key is layering lightweight humectants like hyaluronic acid and polyglutamic acid under breathable, mineral-based protection.",
    author: "Elena Vanya",
    date: "April 28, 2025",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800",
    readTime: "5 min read"
  },
  {
    id: "art-3",
    title: "Understanding LED Light Therapy: Blue vs. Red vs. Near-Infrared",
    slug: "understanding-led-light-therapy",
    category: "Treatment Guide",
    excerpt: "A comprehensive breakdown of phototherapy wavelengths and how they transform cellular metabolism.",
    content: "Light Emitting Diode (LED) therapy was originally developed by NASA for plant growth in space and later found remarkable healing properties in human tissue. Blue light (415nm) targets Propionibacterium acnes bacteria. Red light (633nm) stimulates mitochondrial ATP production for collagen synthesis. Near-infrared (830nm) reaches deep tissue to calm chronic inflammation.",
    author: "Nadya Pramesti",
    date: "April 15, 2025",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    readTime: "6 min read"
  }
];

const initialReviews: Review[] = [
  {
    id: "rev-1",
    bookingId: "lum-8840",
    userName: "Jessica Iskandar",
    treatmentName: "Crystal Clear Acne & Barrier Repair",
    rating: 5,
    comment: "Nadya was exceptionally gentle and knowledgeable. My skin felt instantly calmer and the redness disappeared within 48 hours. The clinic ambiance is pure luxury!",
    date: "April 11, 2025"
  },
  {
    id: "rev-2",
    bookingId: "lum-8841",
    userName: "Amanda Rawles",
    treatmentName: "Lumière Signature Gold Facial",
    rating: 5,
    comment: "Absolute perfection from the moment I stepped in. The gold facial gave me glass skin for my magazine shoot. Will definitely return monthly!",
    date: "March 29, 2025"
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>({
    id: "usr-cust-1",
    name: "Jessica Iskandar",
    email: "jessica@example.com",
    phone: "+62 812-3456-7890",
    role: "customer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  });

  const [userRole, setUserRole] = useState<'customer' | 'admin' | 'therapist'>('customer');

  // Load stored state or defaults
  const [treatments, setTreatments] = useState<Treatment[]>(() => {
    const saved = localStorage.getItem("lumiere_treatments");
    return saved ? JSON.parse(saved) : initialTreatments;
  });

  const [therapists] = useState<Therapist[]>(initialTherapists);

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("lumiere_bookings");
    return saved ? JSON.parse(saved) : initialBookings;
  });

  const [articles] = useState<Article[]>(initialArticles);
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("lumiere_reviews");
    return saved ? JSON.parse(saved) : initialReviews;
  });

  useEffect(() => {
    localStorage.setItem("lumiere_treatments", JSON.stringify(treatments));
  }, [treatments]);

  useEffect(() => {
    localStorage.setItem("lumiere_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("lumiere_reviews", JSON.stringify(reviews));
  }, [reviews]);

  const loginAsRole = (role: 'customer' | 'admin' | 'therapist') => {
    setUserRole(role);
    if (role === 'admin') {
      setCurrentUser({
        id: "usr-admin-1",
        name: "Victoria Sterling (Admin)",
        email: "admin@lumiereskin.com",
        phone: "+62 811-9999-0000",
        role: "admin",
        avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=200"
      });
      toast.success("Logged in as Clinic Administrator");
    } else if (role === 'therapist') {
      setCurrentUser({
        id: "th-2",
        name: "Elena Vanya (Therapist)",
        email: "elena@lumiereskin.com",
        phone: "+62 811-8888-1111",
        role: "therapist",
        avatar: "https://images.unsplash.com/photo-1594824813589-9b9909240899?auto=format&fit=crop&q=80&w=200"
      });
      toast.success("Logged in as Senior Esthetician");
    } else {
      setCurrentUser({
        id: "usr-cust-1",
        name: "Jessica Iskandar",
        email: "jessica@example.com",
        phone: "+62 812-3456-7890",
        role: "customer",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
      });
      toast.success("Logged in as Customer");
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setUserRole('customer');
    toast.info("Logged out successfully");
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: `lum-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setBookings(prev => [newBooking, ...prev]);
    toast.success("Appointment booked successfully! Pending clinic confirmation.");
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: Booking['status'], reason?: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          status,
          ...(reason ? { rejectionReason: reason } : {})
        };
      }
      return b;
    }));
    toast.success(`Booking ${id} status updated to ${status}`);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setReviews(prev => [newReview, ...prev]);
    toast.success("Thank you for sharing your review!");
  };

  const addTreatment = (treatmentData: Omit<Treatment, 'id'>) => {
    const newT: Treatment = {
      ...treatmentData,
      id: `t-${Date.now()}`
    };
    setTreatments(prev => [newT, ...prev]);
    toast.success("New treatment added successfully");
  };

  const updateTreatment = (id: string, updatedFields: Partial<Treatment>) => {
    setTreatments(prev => prev.map(t => t.id === id ? { ...t, ...updatedFields } : t));
    toast.success("Treatment updated successfully");
  };

  const deleteTreatment = (id: string) => {
    setTreatments(prev => prev.filter(t => t.id !== id));
    toast.success("Treatment removed");
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      userRole,
      setUserRole,
      treatments,
      setTreatments,
      therapists,
      bookings,
      setBookings,
      articles,
      reviews,
      addBooking,
      updateBookingStatus,
      addReview,
      addTreatment,
      updateTreatment,
      deleteTreatment,
      loginAsRole,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
