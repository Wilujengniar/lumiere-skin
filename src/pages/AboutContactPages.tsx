import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Mail, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-20">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Our Philosophy</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">The Sanctuary of Lumière Skin</h1>
        <p className="text-[#A99A8A] text-lg font-light">
          Founded in 2013 in Senopati Jakarta, Lumière Skin was born out of a desire to unite uncompromising medical dermatology with the serene luxury of a botanical spa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[#E8DCCB]">
          <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000" alt="Clinic Interior" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-bold text-[#352A24]">Where Elegance Meets Clinical Precision</h2>
          <p className="text-[#A99A8A] font-light leading-relaxed">
            We believe that true skincare is not a routine—it is a sacred ritual. Every treatment protocol in our clinic is designed to honor the delicate lipid barrier, stimulate cellular vitality, and elevate your inner confidence.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E8DCCB]">
              <span className="font-serif text-3xl font-bold text-[#352A24] block mb-1">12+</span>
              <span className="text-xs text-[#A99A8A] uppercase tracking-wider">Years of Excellence</span>
            </div>
            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E8DCCB]">
              <span className="font-serif text-3xl font-bold text-[#352A24] block mb-1">15,000+</span>
              <span className="text-xs text-[#A99A8A] uppercase tracking-wider">Happy Client Journeys</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! Our concierge will contact you within 2 hours.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Concierge & Location</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">Connect With Lumière Skin</h1>
        <p className="text-[#A99A8A] text-lg font-light">
          We invite you to reach out for inquiries, private consultations, or bespoke bookings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8 bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E8DCCB] shadow-sm">
          <h3 className="font-serif text-2xl font-bold text-[#352A24]">Visit Our Sanctuary</h3>
          <ul className="space-y-6 text-sm text-[#352A24]">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold block text-base">Senopati Luxury Suite</span>
                <span className="text-[#A99A8A]">Jl. Senopati Raya No. 45, Kebayoran Baru, Jakarta Selatan 12190</span>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold block text-base">Telephone / WhatsApp</span>
                <span className="text-[#A99A8A]">+62 21 5558 9922 / +62 812-3456-7890</span>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold block text-base">Operating Hours</span>
                <span className="text-[#A99A8A]">Monday – Sunday: 09:00 AM – 08:00 PM WIB</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E8DCCB] shadow-sm">
          <h3 className="font-serif text-2xl font-bold text-[#352A24] mb-6">Send an Inquiry</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Your Name *</Label>
              <Input required placeholder="Enter your name" className="border-[#E8DCCB] bg-[#F8F5EF]" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Email or WhatsApp *</Label>
              <Input required placeholder="+62 812..." className="border-[#E8DCCB] bg-[#F8F5EF]" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Message or Question *</Label>
              <Textarea required placeholder="How can our skin experts assist you today?" className="border-[#E8DCCB] bg-[#F8F5EF]" />
            </div>
            <Button type="submit" className="w-full bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] rounded-full py-3">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
