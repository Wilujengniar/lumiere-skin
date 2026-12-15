import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Star, Award, ChevronRight, Stethoscope, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ExpertsPage: React.FC = () => {
  const { therapists } = useApp();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Medical Leadership</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">Our Expert Dermatologists & Estheticians</h1>
        <p className="text-[#A99A8A] text-lg font-light">
          Each practitioner at Lumière Skin is rigorously certified, combining years of clinical experience with an uncompromising eye for aesthetic harmony.
        </p>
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
              <h3 className="font-serif text-2xl font-bold text-[#352A24] mb-1">
                {therapist.name}
              </h3>
              <p className="text-xs text-[#352A24] font-semibold mb-4 bg-[#E8DCCB]/30 p-2.5 rounded-xl border border-[#E8DCCB]">
                Specialty: {therapist.specialty}
              </p>
              <p className="text-sm text-[#A99A8A] leading-relaxed mb-6 flex-grow">
                {therapist.bio}
              </p>
              <div className="pt-4 border-t border-[#F8F5EF] flex items-center justify-between">
                <span className="text-xs text-[#A99A8A]">{therapist.experienceYears} Years Experience</span>
                <Button 
                  onClick={() => navigate(`/book?therapist=${therapist.id}`)}
                  className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] rounded-full text-xs px-4"
                >
                  Book with Expert
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
