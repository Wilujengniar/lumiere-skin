import React, { useState } from "react";
import { useApp, Treatment } from "@/context/AppContext";
import { 
  ShieldAlert, Calendar, Users, DollarSign, Plus, Edit, Trash2, 
  CheckCircle2, XCircle, Clock, Sparkles, AlertCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const AdminDashboard: React.FC = () => {
  const { 
    treatments, bookings, updateBookingStatus, 
    addTreatment, updateTreatment, deleteTreatment 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'analytics' | 'bookings' | 'treatments'>('analytics');
  
  // New treatment state
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Anti-Aging & Glow");
  const [newPrice, setNewPrice] = useState("1000000");
  const [newDuration, setNewDuration] = useState("60");
  const [newShortDesc, setNewShortDesc] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newImage, setNewImage] = useState("https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000");

  const totalRevenue = bookings
    .filter(b => b.status === 'completed' || b.status === 'confirmed')
    .reduce((acc, b) => acc + b.priceSnapshot, 0);

  const totalBookingsCount = bookings.length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const completedCount = bookings.filter(b => b.status === 'completed').length;

  const handleCreateTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    addTreatment({
      name: newName,
      slug: newName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: newCategory,
      shortDescription: newShortDesc,
      description: newDesc,
      benefits: ["Instant cellular rejuvenation", "Deep hydration & barrier restoration", "Radiant luminosity"],
      durationMinutes: Number(newDuration),
      price: Number(newPrice),
      image: newImage,
      preparation: "Standard clinic preparation applies.",
      aftercare: "Wear SPF 50 daily.",
      isActive: true,
      isFeatured: false
    });
    setIsAdding(false);
    setNewName("");
    setNewShortDesc("");
    setNewDesc("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Clinic Administration</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#352A24]">Admin Management Portal</h1>
          <p className="text-[#A99A8A] text-sm">Monitor appointments, manage treatment catalogs, and track clinical analytics.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#FFFFFF] p-1.5 rounded-full border border-[#E8DCCB]">
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'analytics' ? 'bg-[#352A24] text-[#F8F5EF]' : 'text-[#352A24] hover:bg-[#E8DCCB]/40'}`}
          >
            Analytics
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'bookings' ? 'bg-[#352A24] text-[#F8F5EF]' : 'text-[#352A24] hover:bg-[#E8DCCB]/40'}`}
          >
            Appointments ({bookings.length})
          </button>
          <button 
            onClick={() => setActiveTab('treatments')}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition ${activeTab === 'treatments' ? 'bg-[#352A24] text-[#F8F5EF]' : 'text-[#352A24] hover:bg-[#E8DCCB]/40'}`}
          >
            Treatments ({treatments.length})
          </button>
        </div>
      </div>

      {/* ANALYTICS TAB */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-[#A99A8A]">
                <span className="text-xs uppercase tracking-wider">Total Revenue</span>
                <DollarSign className="w-5 h-5 text-[#B99A65]" />
              </div>
              <span className="font-serif text-3xl font-bold text-[#352A24] block">
                Rp {totalRevenue.toLocaleString('id-ID')}
              </span>
              <span className="text-xs text-emerald-600 font-medium">+18.4% from last month</span>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-[#A99A8A]">
                <span className="text-xs uppercase tracking-wider">Total Bookings</span>
                <Calendar className="w-5 h-5 text-[#B99A65]" />
              </div>
              <span className="font-serif text-3xl font-bold text-[#352A24] block">
                {totalBookingsCount}
              </span>
              <span className="text-xs text-[#A99A8A]">Across all suites</span>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-[#A99A8A]">
                <span className="text-xs uppercase tracking-wider">Pending Approvals</span>
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <span className="font-serif text-3xl font-bold text-[#352A24] block">
                {pendingCount}
              </span>
              <span className="text-xs text-amber-600 font-medium">Requires attention</span>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm space-y-2">
              <div className="flex items-center justify-between text-[#A99A8A]">
                <span className="text-xs uppercase tracking-wider">Completed Sessions</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="font-serif text-3xl font-bold text-[#352A24] block">
                {completedCount}
              </span>
              <span className="text-xs text-emerald-600 font-medium">99.2% satisfaction</span>
            </div>
          </div>

          <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#E8DCCB] space-y-6">
            <h3 className="font-serif text-2xl font-bold text-[#352A24]">Recent Clinic Activity</h3>
            <div className="space-y-4">
              {bookings.slice(0, 5).map(b => (
                <div key={b.id} className="flex items-center justify-between p-4 bg-[#F8F5EF] rounded-2xl border border-[#E8DCCB]">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#352A24] text-[#C5A880] flex items-center justify-center font-serif font-bold">
                      {b.userName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#352A24]">{b.userName}</h4>
                      <p className="text-xs text-[#A99A8A]">{b.treatmentName} • {b.date} at {b.timeSlot}</p>
                    </div>
                  </div>
                  <Badge className="capitalize bg-[#C5A880] text-[#352A24]">{b.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BOOKINGS MANAGEMENT TAB */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#352A24]">Client Appointment Approvals</h3>
            <span className="text-xs text-[#A99A8A]">{bookings.length} total bookings</span>
          </div>

          <div className="space-y-4">
            {bookings.map(b => (
              <div key={b.id} className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E8DCCB] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#A99A8A]">ID: {b.id}</span>
                    <Badge className={`capitalize ${
                      b.status === 'confirmed' ? 'bg-emerald-600 text-white' : 
                      b.status === 'pending' ? 'bg-amber-600 text-white' : 
                      b.status === 'completed' ? 'bg-blue-600 text-white' : 'bg-red-600 text-white'
                    }`}>
                      {b.status}
                    </Badge>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#352A24]">{b.treatmentName}</h4>
                  <p className="text-xs text-[#A99A8A]">
                    Client: <span className="font-semibold text-[#352A24]">{b.userName}</span> ({b.userPhone}) • Date: {b.date} at {b.timeSlot} • Specialist: {b.therapistName}
                  </p>
                  {b.notes && <p className="text-xs text-[#A99A8A] italic">Note: "{b.notes}"</p>}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {b.status === 'pending' && (
                    <>
                      <Button 
                        size="sm" 
                        onClick={() => updateBookingStatus(b.id, 'confirmed')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs"
                      >
                        Confirm Booking
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => updateBookingStatus(b.id, 'rejected', 'Time slot fully booked')}
                        className="border-red-200 text-red-600 hover:bg-red-50 rounded-full text-xs"
                      >
                        Reject
                      </Button>
                    </>
                  )}
                  {b.status === 'confirmed' && (
                    <Button 
                      size="sm" 
                      onClick={() => updateBookingStatus(b.id, 'completed')}
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs"
                    >
                      Mark Completed
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TREATMENTS CATALOG MANAGEMENT TAB */}
      {activeTab === 'treatments' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#352A24]">Treatment Catalog Management</h3>
            <Dialog open={isAdding} onOpenChange={setIsAdding}>
              <DialogTrigger asChild>
                <Button className="bg-[#352A24] text-[#F8F5EF] rounded-full">
                  <Plus className="w-4 h-4 mr-2" /> Add New Treatment
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#F8F5EF] border-[#E8DCCB] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="font-serif text-xl font-bold text-[#352A24]">Add New Treatment Protocol</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateTreatment} className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#352A24]">Treatment Name *</Label>
                    <Input required value={newName} onChange={e => setNewName(e.target.value)} placeholder="E.g., 24K Diamond Infusion" className="bg-white border-[#E8DCCB]" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#352A24]">Category *</Label>
                    <Input required value={newCategory} onChange={e => setNewCategory(e.target.value)} placeholder="Anti-Aging & Glow" className="bg-white border-[#E8DCCB]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-[#352A24]">Price (IDR) *</Label>
                      <Input required type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)} className="bg-white border-[#E8DCCB]" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-[#352A24]">Duration (Minutes) *</Label>
                      <Input required type="number" value={newDuration} onChange={e => setNewDuration(e.target.value)} className="bg-white border-[#E8DCCB]" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#352A24]">Short Description *</Label>
                    <Input required value={newShortDesc} onChange={e => setNewShortDesc(e.target.value)} placeholder="Brief summary..." className="bg-white border-[#E8DCCB]" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#352A24]">Full Description *</Label>
                    <Textarea required value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Detailed protocol description..." className="bg-white border-[#E8DCCB]" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#352A24]">Image URL *</Label>
                    <Input required value={newImage} onChange={e => setNewImage(e.target.value)} className="bg-white border-[#E8DCCB]" />
                  </div>
                  <Button type="submit" className="w-full bg-[#352A24] text-[#F8F5EF] rounded-full">
                    Save New Treatment
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map(t => (
              <div key={t.id} className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-sm flex flex-col">
                <div className="aspect-[16/10] relative">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#352A24] text-[#F8F5EF]">{t.category}</Badge>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#A99A8A]">
                    <span>{t.durationMinutes} mins</span>
                    <span className="font-serif font-bold text-[#352A24] text-base">Rp {t.price.toLocaleString('id-ID')}</span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#352A24]">{t.name}</h4>
                  <p className="text-xs text-[#A99A8A] line-clamp-2 flex-grow">{t.shortDescription}</p>
                  <div className="pt-4 border-t border-[#F8F5EF] flex items-center justify-between">
                    <span className="text-xs text-emerald-600 font-medium">Active Protocol</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => deleteTreatment(t.id)}
                      className="border-red-200 text-red-600 hover:bg-red-50 rounded-full text-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
