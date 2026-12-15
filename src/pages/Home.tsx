import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import {
  Sparkles, Calendar, ArrowRight, ShieldCheck, Star, CheckCircle,
  Clock, Award, Heart, ChevronRight, Stethoscope, MapPin, Search, ShieldCheck as HeartHandshake
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export const Index: React.FC = () => {
  const { treatments, therapists, reviews } = useApp();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Anti-Aging & Glow", "Hydration & Cleansing", "Acne & Clarifying", "Pigmentation & Brightening"];

  const filteredTreatments = selectedCategory === "All" 
    ? treatments.filter(t => t.isActive) 
    : treatments.filter(t => t.isActive && t.category === selectedCategory);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#352A24] text-[#F8F5EF] overflow-hidden pt-12 pb-24 lg:py-32">
        <div className="absolute inset-0 opacity-25 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1800')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#352A24] via-[#352A24]/90 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#C5A880]/20 border border-[#C5A880]/40 px-3.5 py-1.5 rounded-full text-[#C5A880] text-xs font-medium uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Jakarta's Premier Luxury Skincare Sanctuary
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
              Your Skin, <br /><span className="text-[#C5A880] italic">Our Expertise.</span>
            </h1>
            <p className="text-[#A99A8A] text-lg sm:text-xl font-light max-w-xl leading-relaxed">
              Immerse your complexion in bespoke clinical dermatology and rare botanical infusions tailored for pristine radiance.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Button 
                onClick={() => navigate('/book')}
                className="bg-[#C5A880] hover:bg-[#b0936b] text-[#352A24] font-medium text-base px-8 py-4 rounded-full shadow-lg transition flex items-center justify-center gap-2 group"
              >
                <Calendar className="w-5 h-5" /> Book Appointment 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/skin-quiz')}
                className="border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880]/10 text-base px-8 py-4 rounded-full flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> AI Skin Quiz & Routine
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#4a3b33] text-sm text-[#A99A8A]">
              <div>
                <span className="block font-serif text-2xl font-bold text-[#F8F5EF]">12+</span>
                <span>Years Clinical Excellence</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#F8F5EF]">100%</span>
                <span>Bespoke Protocols</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-[#F8F5EF]">4.98</span>
                <span>Client Satisfaction</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C5A880]/30 relative">
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000" 
                  alt="Luxury Skincare Sanctuary" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#352A24] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#352A24]/80 backdrop-blur-md rounded-2xl border border-[#C5A880]/30">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex text-[#C5A880]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#A99A8A]">Verified Client</span>
                  </div>
                  <p className="font-serif italic text-sm text-[#F8F5EF]">
                    "The Lumière Signature Gold Facial transformed my skin texture completely. Unmatched luxury in Jakarta."
                  </p>
                  <span className="text-xs text-[#C5A880] mt-2 block font-medium">— Amanda Rawles, Actress & Model</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values / Why Lumiere */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">The Lumière Standard</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Where Science Meets Botanical Luxury</h2>
          <p className="text-[#A99A8A]">Every treatment is meticulously curated by board-certified dermatologists using medical-grade technology and rare organic extracts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center">
              <Stethoscope className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#352A24]">Board-Certified Experts</h3>
            <p className="text-sm text-[#A99A8A] leading-relaxed">
              Led by Dr. Maya Santoso, Sp.KK, our medical team ensures every protocol is scientifically rigorous and tailored to your skin barrier.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#352A24]">Advanced Nanotechnology</h3>
            <p className="text-sm text-[#A99A8A] leading-relaxed">
              Utilizing micro-current lifting, 24k gold peptide infusion, and LED phototherapy for visible, long-lasting cellular rejuvenation.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] shadow-sm hover:shadow-md transition space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#352A24]">Private Sanctuary Experience</h3>
            <p className="text-sm text-[#A99A8A] leading-relaxed">
              Enjoy private treatment suites in Senopati, complete with organic herbal teas, aromatherapy, and bespoke aftercare consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Treatments Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Bespoke Treatments</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24] mt-2">Signature Facial & Skin Protocols</h2>
          </div>
          <Button 
            variant="link" 
            onClick={() => navigate('/treatments')}
            className="text-[#352A24] hover:text-[#B99A65] font-medium p-0 mt-4 md:mt-0 flex items-center gap-1 group"
          >
            Explore all treatments <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition ${
                selectedCategory === cat 
                  ? 'bg-[#352A24] text-[#F8F5EF] shadow-md' 
                  : 'bg-[#E8DCCB]/40 text-[#352A24] hover:bg-[#E8DCCB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.slice(0, 6).map((treatment) => (
            <div 
              key={treatment.id}
              className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => navigate(`/treatments/${treatment.slug}`)}
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-[#E8DCCB]">
                <img 
                  src={treatment.image} 
                  alt={treatment.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#352A24]/90 text-[#F8F5EF] border-0 text-[11px] px-3 py-1 font-normal backdrop-blur-sm">
                    {treatment.category}
                  </Badge>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-xs text-[#A99A8A] mb-2 font-medium">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#B99A65]" /> {treatment.durationMinutes} Minutes</span>
                  <span className="text-[#352A24] font-serif font-bold text-base">
                    Rp {treatment.price.toLocaleString('id-ID')}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#352A24] mb-2 group-hover:text-[#B99A65] transition-colors">
                  {treatment.name}
                </h3>
                <p className="text-sm text-[#A99A8A] line-clamp-2 mb-6 flex-grow">
                  {treatment.shortDescription}
                </p>
                <div className="pt-4 border-t border-[#F8F5EF] flex items-center justify-between mt-auto">
                  <span className="text-xs font-semibold text-[#352A24] group-hover:underline flex items-center gap-1">
                    View Details & Benefits <ChevronRight className="w-3.5 h-3.5 text-[#B99A65]" />
                  </span>
                  <Button 
                    size="sm" 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/book?treatment=${treatment.id}`);
                    }}
                    className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] text-xs rounded-full px-4 transition"
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Skin Quiz Banner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#352A24] text-[#F8F5EF] rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl border border-[#C5A880]/30">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 bg-cover bg-center hidden lg:block" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1512290900672-8cd37af24d39?auto=format&fit=crop&q=80&w=1000')` }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#352A24] via-[#352A24]/95 to-transparent"></div>

          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#C5A880]/20 border border-[#C5A880]/40 px-3.5 py-1.5 rounded-full text-[#C5A880] text-xs font-medium uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" /> Interactive AI Diagnostic
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              Uncover Your Skin’s True Potential in 2 Minutes.
            </h2>
            <p className="text-[#A99A8A] text-base sm:text-lg font-light leading-relaxed">
              Take our interactive AI Skin Diagnostic Quiz. Get a personalized medical-grade routine, treatment recommendations, and expert tips tailored to your unique skin type.
            </p>
            <div className="pt-2">
              <Button 
                onClick={() => navigate('/skin-quiz')}
                className="bg-[#C5A880] hover:bg-[#b0936b] text-[#352A24] font-medium text-base px-8 py-4 rounded-full shadow-lg transition flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> Start Free AI Skin Quiz <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Experts Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Medical Leadership</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Meet Our Expert Dermatologists & Estheticians</h2>
          <p className="text-[#A99A8A]">Dedicated to safety, aesthetic precision, and restorative care.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {therapists.map((therapist) => (
            <div key={therapist.id} className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-sm flex flex-col">
              <div className="aspect-[3/4] relative overflow-hidden bg-[#E8DCCB]">
                <img 
                  src={therapist.avatar} 
                  alt={therapist.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#352A24]/90 backdrop-blur-sm text-[#C5A880] px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" /> {therapist.rating} ({therapist.reviewsCount})
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-[#B99A65] uppercase tracking-wider mb-1">
                  {therapist.role}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#352A24] mb-1">
                  {therapist.name}
                </h3>
                <p className="text-xs text-[#352A24] font-medium mb-3">
                  Specialty: {therapist.specialty}
                </p>
                <p className="text-sm text-[#A99A8A] leading-relaxed mb-6 flex-grow">
                  {therapist.bio}
                </p>
                <Button 
                  onClick={() => navigate(`/book?therapist=${therapist.id}`)}
                  variant="outline"
                  className="w-full border-[#C5A880] text-[#352A24] hover:bg-[#C5A880]/10 rounded-full"
                >
                  Book with {therapist.name.split(" ")[0]}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#E8DCCB]/30 py-20 border-y border-[#E8DCCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Client Love</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Words From Our Sanctuary</h2>
            <p className="text-[#A99A8A]">Read authentic feedback from discerning clients who trust us with their skin.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#B99A65]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#A99A8A]">{rev.date}</span>
                  </div>
                  <p className="font-serif text-lg italic text-[#352A24] leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="pt-4 border-t border-[#F8F5EF] flex items-center justify-between">
                  <div>
                    <span className="block font-semibold text-sm text-[#352A24]">{rev.userName}</span>
                    <span className="text-xs text-[#B99A65]">Treatment: {rev.treatmentName}</span>
                  </div>
                  <Badge variant="outline" className="border-[#C5A880] text-[#352A24] text-[11px]">Verified Booking</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
