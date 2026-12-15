import React, { useState } from "react";
import { useApp, Booking } from "@/context/AppContext";
import { Stethoscope, Calendar, CheckCircle2, Clock, User, Sparkles, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const TherapistDashboard: React.FC = () => {
  const { currentUser, bookings, updateBookingStatus } = useApp();
  const [notesMap, setNotesMap] = useState<{ [key: string]: string }>({});

  // Filter bookings assigned to current therapist or all if generic
  const assignedBookings = bookings.filter(b => 
    b.therapistName.includes("Elena") || b.therapistId === currentUser?.id || b.status === 'confirmed' || b.status === 'in_progress'
  );

  const handleUpdateNotes = (bookingId: string) => {
    toast.success(`Clinical notes updated for booking ${bookingId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Specialist Portal</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">
            Dr. / Esthetician Dashboard ({currentUser?.name || "Elena Vanya"})
          </h1>
          <p className="text-[#A99A8A] text-sm">Review your daily schedule, update client treatment progress, and record skin assessment notes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
          <span className="text-xs text-[#A99A8A] uppercase tracking-wider">Today's Sessions</span>
          <span className="font-serif text-3xl font-bold text-[#352A24] block">4 Appointments</span>
          <span className="text-xs text-[#B99A65] font-medium">Senopati Suite 2</span>
        </div>
        <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
          <span className="text-xs text-[#A99A8A] uppercase tracking-wider">Patient Satisfaction</span>
          <span className="font-serif text-3xl font-bold text-[#352A24] block">4.95 ⭐</span>
          <span className="text-xs text-emerald-600 font-medium">289 verified reviews</span>
        </div>
        <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
          <span className="text-xs text-[#A99A8A] uppercase tracking-wider">Status</span>
          <span className="font-serif text-3xl font-bold text-emerald-600 block">Available</span>
          <span className="text-xs text-[#A99A8A]">Active duty today</span>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#352A24]">Assigned Client Treatments</h2>
        {assignedBookings.length === 0 ? (
          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] text-center">
            <p className="text-sm text-[#A99A8A]">No assigned treatments found for today.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {assignedBookings.map(b => (
              <div key={b.id} className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#A99A8A]">ID: {b.id}</span>
                      <Badge className="capitalize bg-[#C5A880] text-[#352A24]">{b.status}</Badge>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#352A24]">{b.treatmentName}</h3>
                    <p className="text-xs text-[#A99A8A]">
                      Client: <span className="font-semibold text-[#352A24]">{b.userName}</span> ({b.userPhone}) • {b.date} at {b.timeSlot}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {b.status === 'confirmed' && (
                      <Button 
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'in_progress')}
                        className="bg-[#352A24] text-[#F8F5EF] rounded-full text-xs"
                      >
                        Start Session
                      </Button>
                    )}
                    {b.status === 'in_progress' && (
                      <Button 
                        size="sm"
                        onClick={() => updateBookingStatus(b.id, 'completed')}
                        className="bg-emerald-600 text-white rounded-full text-xs"
                      >
                        Complete Session
                      </Button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#F8F5EF]">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#352A24] uppercase tracking-wider">Client Skin Notes</span>
                    <p className="text-sm text-[#A99A8A] bg-[#F8F5EF] p-4 rounded-2xl border border-[#E8DCCB]">
                      {b.notes || "No specific notes provided by client. Standard skin barrier protocol recommended."}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#352A24] uppercase tracking-wider">Post-Treatment Esthetician Notes</span>
                    <Textarea 
                      placeholder="Record skin reaction, hydration level, or home care recommendations..."
                      value={notesMap[b.id] || ""}
                      onChange={e => setNotesMap({ ...notesMap, [b.id]: e.target.value })}
                      className="bg-[#F8F5EF] border-[#E8DCCB] text-sm"
                    />
                    <Button 
                      size="sm"
                      onClick={() => handleUpdateNotes(b.id)}
                      className="bg-[#C5A880] text-[#352A24] hover:bg-[#b0936b] rounded-full text-xs mt-2"
                    >
                      Save Clinical Notes
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
