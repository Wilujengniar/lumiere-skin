import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApp, Booking } from "@/context/AppContext";
import { Calendar, Clock, User, CheckCircle2, Star, ShieldCheck, ArrowRight, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const CustomerDashboard: React.FC = () => {
  const { currentUser, bookings, updateBookingStatus, addReview } = useApp();
  const [searchParams] = useSearchParams();
  const successId = searchParams.get("success");

  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");

  const userBookings = bookings.filter(b => b.userId === currentUser?.id || b.userEmail === currentUser?.email);
  const activeBookings = userBookings.filter(b => ['pending', 'confirmed', 'checked_in', 'in_progress'].includes(b.status));
  const pastBookings = userBookings.filter(b => ['completed', 'rejected', 'cancelled'].includes(b.status));

  const handleReviewSubmit = (booking: Booking) => {
    addReview({
      bookingId: booking.id,
      userName: currentUser?.name || "Client",
      treatmentName: booking.treatmentName,
      rating,
      comment
    });
    setReviewBookingId(null);
    setComment("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      {successId && (
        <div className="bg-[#E8DCCB]/50 border border-[#B99A65] p-6 rounded-3xl flex items-center gap-4 text-[#352A24]">
          <CheckCircle2 className="w-8 h-8 text-[#B99A65] shrink-0" />
          <div>
            <h3 className="font-serif font-bold text-lg">Appointment Successfully Created! (ID: {successId})</h3>
            <p className="text-sm text-[#A99A8A]">Your reservation has been received. Our clinic concierge will review and confirm your slot shortly.</p>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Client Portal</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Welcome back, {currentUser?.name || "Client"}</h1>
          <p className="text-[#A99A8A] text-sm">Manage your upcoming facial appointments, review history, and skincare preferences.</p>
        </div>
        <Link to="/book">
          <Button className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] rounded-full px-6">
            <Calendar className="w-4 h-4 mr-2" /> Book New Treatment
          </Button>
        </Link>
      </div>

      {/* Active Bookings Section */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#352A24]">Active Appointments</h2>
        {activeBookings.length === 0 ? (
          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] text-center space-y-3">
            <p className="text-sm text-[#A99A8A]">You have no active appointments at the moment.</p>
            <Link to="/book">
              <Button size="sm" className="bg-[#352A24] text-[#F8F5EF]">Schedule a Treatment</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeBookings.map((b) => (
              <div key={b.id} className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className={`capitalize ${
                    b.status === 'confirmed' ? 'bg-emerald-600 text-white' : 
                    b.status === 'pending' ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'
                  }`}>
                    {b.status.replace('_', ' ')}
                  </Badge>
                  <span className="text-xs font-mono text-[#A99A8A]">ID: {b.id}</span>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-[#352A24]">{b.treatmentName}</h3>
                  <p className="text-xs text-[#B99A65] mt-1">Specialist: {b.therapistName}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-[#352A24] bg-[#F8F5EF] p-4 rounded-2xl border border-[#E8DCCB]">
                  <div>
                    <span className="text-[#A99A8A] block">Date & Time</span>
                    <span className="font-semibold">{b.date} at {b.timeSlot}</span>
                  </div>
                  <div>
                    <span className="text-[#A99A8A] block">Investment</span>
                    <span className="font-semibold">Rp {b.priceSnapshot.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {b.notes && (
                  <p className="text-xs text-[#A99A8A] italic">Note: "{b.notes}"</p>
                )}

                <div className="pt-2 flex justify-end gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'cancelled')}
                    className="border-red-200 text-red-600 hover:bg-red-50 text-xs rounded-full"
                  >
                    Cancel Booking
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Bookings & History Section */}
      <div className="space-y-6 pt-6">
        <h2 className="font-serif text-2xl font-bold text-[#352A24]">Past Appointments & History</h2>
        {pastBookings.length === 0 ? (
          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] text-center">
            <p className="text-sm text-[#A99A8A]">No past appointment history available.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pastBookings.map((b) => (
              <div key={b.id} className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif font-bold text-[#352A24] text-lg">{b.treatmentName}</h3>
                    <Badge variant="outline" className="border-[#E8DCCB] text-[#352A24] capitalize text-[11px]">{b.status}</Badge>
                  </div>
                  <p className="text-xs text-[#A99A8A]">{b.date} at {b.timeSlot} • Specialist: {b.therapistName}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-serif font-bold text-[#352A24]">Rp {b.priceSnapshot.toLocaleString('id-ID')}</span>
                  {b.status === 'completed' && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="bg-[#C5A880] text-[#352A24] text-xs rounded-full">
                          <Star className="w-3.5 h-3.5 mr-1 fill-current" /> Leave Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-[#F8F5EF] border-[#E8DCCB]">
                        <DialogHeader>
                          <DialogTitle className="font-serif text-xl font-bold text-[#352A24]">Review Your Treatment</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label className="text-xs font-semibold text-[#352A24]">Rating (1 to 5 Stars)</Label>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setRating(star)}
                                  className={`w-10 h-10 rounded-full border flex items-center justify-center font-bold transition ${
                                    rating >= star ? 'bg-[#C5A880] text-[#352A24] border-[#C5A880]' : 'border-[#E8DCCB] text-[#A99A8A]'
                                  }`}
                                >
                                  {star}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-semibold text-[#352A24]">Your Feedback</Label>
                            <Textarea 
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              placeholder="How was your experience at Lumière Skin?"
                              className="border-[#E8DCCB] bg-white"
                            />
                          </div>
                          <Button 
                            onClick={() => handleReviewSubmit(b)}
                            className="w-full bg-[#352A24] text-[#F8F5EF] rounded-full"
                          >
                            Submit Review
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
