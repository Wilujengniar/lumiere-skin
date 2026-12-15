import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp, Booking } from "@/context/AppContext";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar as CalendarIcon, User, CheckCircle2, ArrowLeft, Sparkles, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export const BookingPage: React.FC = () => {
  const { treatments, therapists, currentUser, addBooking } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const preselectedTreatmentId = searchParams.get("treatment") || treatments[0]?.id;
  const preselectedTherapistId = searchParams.get("therapist") || "any";

  const [step, setStep] = useState<number>(1);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(preselectedTreatmentId);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("10:00 AM");
  const [selectedTherapistId, setSelectedTherapistId] = useState<string>(preselectedTherapistId);
  const [clientName, setClientName] = useState<string>(currentUser?.name || "");
  const [clientEmail, setClientEmail] = useState<string>(currentUser?.email || "");
  const [clientPhone, setClientPhone] = useState<string>(currentUser?.phone || "");
  const [notes, setNotes] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<'pay_at_clinic' | 'paid'>('pay_at_clinic');

  const selectedTreatment = treatments.find(t => t.id === selectedTreatmentId) || treatments[0];
  const selectedTherapist = therapists.find(th => th.id === selectedTherapistId);

  const timeSlots = [
    "09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM", "03:00 PM", "04:30 PM", "06:00 PM", "07:30 PM"
  ];

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !clientName || !clientPhone) {
      toast.error("Please fill in all required contact details.");
      return;
    }

    const formattedDate = selectedDate.toISOString().split('T')[0];
    const therapistName = selectedTherapist ? selectedTherapist.name : "Assigned Expert by Clinic";

    const newBooking = addBooking({
      userId: currentUser?.id || "usr-guest",
      userName: clientName,
      userEmail: clientEmail || "guest@lumiereskin.com",
      userPhone: clientPhone,
      treatmentId: selectedTreatment.id,
      treatmentName: selectedTreatment.name,
      priceSnapshot: selectedTreatment.price,
      durationMinutes: selectedTreatment.durationMinutes,
      date: formattedDate,
      timeSlot: selectedTimeSlot,
      therapistId: selectedTherapistId,
      therapistName,
      notes,
      paymentStatus: paymentMethod
    });

    navigate(`/customer/dashboard?success=${newBooking.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Secure Reservation</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Book Your Facial Treatment</h1>
        <p className="text-[#A99A8A] text-sm">Step {step} of 3 — {step === 1 ? 'Select Treatment & Expert' : step === 2 ? 'Choose Date & Time Slot' : 'Contact & Confirmation'}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#E8DCCB]/40 h-2 rounded-full overflow-hidden">
        <div className="bg-[#B99A65] h-full transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div>
      </div>

      <div className="bg-[#FFFFFF] p-6 sm:p-10 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-8">
        {/* STEP 1: Treatment & Therapist */}
        {step === 1 && (
          <div className="space-y-8">
            <div className="space-y-4">
              <Label className="font-serif text-lg font-bold text-[#352A24]">1. Choose Your Signature Treatment</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {treatments.filter(t => t.isActive).map((treatment) => (
                  <div 
                    key={treatment.id}
                    onClick={() => setSelectedTreatmentId(treatment.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center gap-4 ${
                      selectedTreatmentId === treatment.id 
                        ? 'border-[#B99A65] bg-[#E8DCCB]/20 shadow-sm' 
                        : 'border-[#E8DCCB] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <img src={treatment.image} alt={treatment.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-grow">
                      <h4 className="font-serif font-bold text-[#352A24] text-sm">{treatment.name}</h4>
                      <div className="flex items-center justify-between text-xs text-[#A99A8A] mt-1">
                        <span>{treatment.durationMinutes} mins</span>
                        <span className="font-semibold text-[#352A24]">Rp {treatment.price.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Label className="font-serif text-lg font-bold text-[#352A24]">2. Choose Your Expert Specialist (Optional)</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div 
                  onClick={() => setSelectedTherapistId("any")}
                  className={`p-4 rounded-2xl border cursor-pointer text-center transition ${
                    selectedTherapistId === "any" 
                      ? 'border-[#B99A65] bg-[#E8DCCB]/20 shadow-sm' 
                      : 'border-[#E8DCCB] hover:bg-[#F8F5EF]'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#352A24] text-[#C5A880] flex items-center justify-center font-serif text-lg mx-auto mb-2">
                    ✨
                  </div>
                  <h4 className="font-serif font-bold text-[#352A24] text-sm">Best Available Expert</h4>
                  <p className="text-[11px] text-[#A99A8A] mt-1">Assigned by clinic director</p>
                </div>

                {therapists.map((th) => (
                  <div 
                    key={th.id}
                    onClick={() => setSelectedTherapistId(th.id)}
                    className={`p-4 rounded-2xl border cursor-pointer text-center transition ${
                      selectedTherapistId === th.id 
                        ? 'border-[#B99A65] bg-[#E8DCCB]/20 shadow-sm' 
                        : 'border-[#E8DCCB] hover:bg-[#F8F5EF]'
                    }`}
                  >
                    <img src={th.avatar} alt={th.name} className="w-12 h-12 rounded-full object-cover mx-auto mb-2 border border-[#B99A65]" />
                    <h4 className="font-serif font-bold text-[#352A24] text-sm">{th.name}</h4>
                    <p className="text-[11px] text-[#A99A8A] mt-1 truncate">{th.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                onClick={() => setStep(2)}
                className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] px-8 py-3 rounded-full font-medium"
              >
                Continue to Date & Time
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: Date & Time */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-4">
                <Label className="font-serif text-lg font-bold text-[#352A24]">Select Date</Label>
                <div className="border border-[#E8DCCB] rounded-2xl p-4 bg-[#F8F5EF] flex justify-center">
                  <CalendarComponent 
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                    className="rounded-md bg-white p-3"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="font-serif text-lg font-bold text-[#352A24]">Select Time Slot</Label>
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`p-3.5 rounded-xl border text-sm font-medium transition ${
                        selectedTimeSlot === slot 
                          ? 'bg-[#352A24] text-[#F8F5EF] border-[#352A24] shadow' 
                          : 'bg-[#F8F5EF] text-[#352A24] border-[#E8DCCB] hover:bg-[#E8DCCB]/40'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <div className="bg-[#E8DCCB]/30 p-4 rounded-2xl border border-[#E8DCCB] text-xs text-[#352A24] space-y-1 mt-4">
                  <span className="font-semibold block">Selected Schedule Summary:</span>
                  <p className="text-[#A99A8A]">
                    {selectedDate ? selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'No date selected'} at {selectedTimeSlot}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button 
                variant="outline" 
                onClick={() => setStep(1)}
                className="border-[#E8DCCB] text-[#352A24]"
              >
                Back
              </Button>
              <Button 
                onClick={() => setStep(3)}
                className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] px-8 py-3 rounded-full font-medium"
              >
                Continue to Contact Details
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Contact Details & Confirmation */}
        {step === 3 && (
          <form onSubmit={handleConfirmBooking} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Full Name *</Label>
                <Input 
                  required 
                  value={clientName} 
                  onChange={e => setClientName(e.target.value)}
                  placeholder="Enter your full name"
                  className="border-[#E8DCCB] bg-[#F8F5EF]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Phone Number (WhatsApp) *</Label>
                <Input 
                  required 
                  value={clientPhone} 
                  onChange={e => setClientPhone(e.target.value)}
                  placeholder="+62 812-xxxx-xxxx"
                  className="border-[#E8DCCB] bg-[#F8F5EF]"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Email Address</Label>
                <Input 
                  type="email"
                  value={clientEmail} 
                  onChange={e => setClientEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="border-[#E8DCCB] bg-[#F8F5EF]"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-[#352A24]">Special Notes / Skin Concerns (Optional)</Label>
                <Textarea 
                  value={notes} 
                  onChange={e => setNotes(e.target.value)}
                  placeholder="E.g., sensitive rosacea on cheeks, prefer extra gentle extraction..."
                  className="border-[#E8DCCB] bg-[#F8F5EF]"
                />
              </div>
            </div>

            {/* Summary Box */}
            <div className="bg-[#E8DCCB]/30 p-6 rounded-2xl border border-[#E8DCCB] space-y-4">
              <h4 className="font-serif text-lg font-bold text-[#352A24]">Booking Summary</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#A99A8A] block">Treatment</span>
                  <span className="font-semibold text-[#352A24]">{selectedTreatment.name}</span>
                </div>
                <div>
                  <span className="text-[#A99A8A] block">Duration & Price</span>
                  <span className="font-semibold text-[#352A24]">{selectedTreatment.durationMinutes} mins — Rp {selectedTreatment.price.toLocaleString('id-ID')}</span>
                </div>
                <div>
                  <span className="text-[#A99A8A] block">Date & Time</span>
                  <span className="font-semibold text-[#352A24]">{selectedDate?.toLocaleDateString()} at {selectedTimeSlot}</span>
                </div>
                <div>
                  <span className="text-[#A99A8A] block">Specialist</span>
                  <span className="font-semibold text-[#352A24]">{selectedTherapist ? selectedTherapist.name : "Best Available Expert"}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button 
                type="button"
                variant="outline" 
                onClick={() => setStep(2)}
                className="border-[#E8DCCB] text-[#352A24]"
              >
                Back
              </Button>
              <Button 
                type="submit"
                className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] px-8 py-4 rounded-full font-medium text-base shadow-lg"
              >
                Confirm & Secure Appointment
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
