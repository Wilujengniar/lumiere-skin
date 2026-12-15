import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Clock, CheckCircle2, ShieldAlert, Sparkles, ArrowLeft, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const TreatmentDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { treatments } = useApp();
  const navigate = useNavigate();

  const treatment = treatments.find(t => t.slug === slug);

  if (!treatment) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-28 text-center space-y-6">
        <h2 className="font-serif text-3xl font-bold text-[#352A24]">Treatment Not Found</h2>
        <p className="text-[#A99A8A]">The skincare treatment you are looking for does not exist or has been removed.</p>
        <Button onClick={() => navigate('/treatments')} className="bg-[#352A24] text-[#F8F5EF]">
          Back to Treatments Catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 space-y-12">
      <button 
        onClick={() => navigate('/treatments')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#A99A8A] hover:text-[#352A24] transition uppercase tracking-wider"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Treatments
      </button>

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-6">
          <Badge className="bg-[#E8DCCB] text-[#352A24] font-medium text-xs px-3 py-1">
            {treatment.category}
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24] leading-tight">
            {treatment.name}
          </h1>
          <p className="text-[#A99A8A] text-lg font-light leading-relaxed">
            {treatment.shortDescription}
          </p>

          <div className="flex items-center gap-6 py-6 border-y border-[#E8DCCB]">
            <div>
              <span className="block text-xs text-[#A99A8A] uppercase tracking-wider">Duration</span>
              <span className="font-serif text-xl font-bold text-[#352A24] flex items-center gap-1.5 mt-1">
                <Clock className="w-5 h-5 text-[#B99A65]" /> {treatment.durationMinutes} Mins
              </span>
            </div>
            <div className="h-10 w-[1px] bg-[#E8DCCB]"></div>
            <div>
              <span className="block text-xs text-[#A99A8A] uppercase tracking-wider">Investment</span>
              <span className="font-serif text-2xl font-bold text-[#352A24] mt-1 block">
                Rp {treatment.price.toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={() => navigate(`/book?treatment=${treatment.id}`)}
              className="bg-[#352A24] hover:bg-[#4a3b33] text-[#F8F5EF] font-medium text-base px-8 py-4 rounded-full shadow-lg transition flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 text-[#C5A880]" /> Book This Treatment
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[#E8DCCB]">
            <img 
              src={treatment.image} 
              alt={treatment.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12 border-t border-[#E8DCCB]">
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-[#352A24]">Treatment Overview</h3>
            <p className="text-[#352A24] leading-relaxed font-light text-base">
              {treatment.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-[#352A24]">Key Benefits</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {treatment.benefits.map((benefit, i) => (
                <div key={i} className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E8DCCB] flex items-start gap-3 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#B99A65] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#352A24]">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
            <div className="bg-[#E8DCCB]/30 p-6 rounded-2xl border border-[#E8DCCB] space-y-2">
              <h4 className="font-serif text-lg font-bold text-[#352A24]">Preparation</h4>
              <p className="text-sm text-[#A99A8A] leading-relaxed">{treatment.preparation}</p>
            </div>
            <div className="bg-[#E8DCCB]/30 p-6 rounded-2xl border border-[#E8DCCB] space-y-2">
              <h4 className="font-serif text-lg font-bold text-[#352A24]">Aftercare</h4>
              <p className="text-sm text-[#A99A8A] leading-relaxed">{treatment.aftercare}</p>
            </div>
          </div>
        </div>

        {/* Sidebar Booking Card */}
        <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-6 h-fit">
          <h4 className="font-serif text-xl font-bold text-[#352A24]">Ready for Luminous Skin?</h4>
          <p className="text-sm text-[#A99A8A]">
            Secure your preferred date and time at our Senopati sanctuary in Jakarta.
          </p>
          <div className="space-y-3 pt-2 text-sm text-[#352A24]">
            <div className="flex justify-between py-2 border-b border-[#F8F5EF]">
              <span className="text-[#A99A8A]">Duration</span>
              <span className="font-semibold">{treatment.durationMinutes} Minutes</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#F8F5EF]">
              <span className="text-[#A99A8A]">Price</span>
              <span className="font-semibold">Rp {treatment.price.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#A99A8A]">Location</span>
              <span className="font-semibold">Senopati Suite</span>
            </div>
          </div>
          <Button 
            onClick={() => navigate(`/book?treatment=${treatment.id}`)}
            className="w-full bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] py-3.5 rounded-full transition font-medium"
          >
            Book Appointment Now
          </Button>
        </div>
      </div>
    </div>
  );
};
