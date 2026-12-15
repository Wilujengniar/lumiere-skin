import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { 
  Sparkles, Calendar, User, ShieldAlert, LogOut, Phone, MapPin, Clock, 
  Menu, X, ChevronRight, Stethoscope, Award, HeartHandshake, BookOpen, MessageSquare, CheckCircle2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const Navbar: React.FC = () => {
  const { currentUser, userRole, loginAsRole, logout } = useApp();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E8DCCB] transition-all">
      {/* Top Bar */}
      <div className="bg-[#352A24] text-[#F8F5EF] text-xs py-2 px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#C5A880]" /> Senopati Luxury Suite, Jakarta Selatan</span>
          <span className="hidden md:flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#C5A880]" /> Daily 09:00 - 20:00 WIB</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline text-[#C5A880] font-medium">Experience Luxury Skincare</span>
          <div className="flex items-center gap-2 bg-[#42342c] px-2 py-0.5 rounded text-[11px]">
            <span className="text-[#A99A8A]">Role Switcher:</span>
            <button 
              onClick={() => loginAsRole('customer')} 
              className={`px-1.5 py-0.5 rounded transition ${userRole === 'customer' ? 'bg-[#C5A880] text-[#352A24] font-bold' : 'text-white hover:text-[#C5A880]'}`}
            >
              Client
            </button>
            <button 
              onClick={() => loginAsRole('therapist')} 
              className={`px-1.5 py-0.5 rounded transition ${userRole === 'therapist' ? 'bg-[#C5A880] text-[#352A24] font-bold' : 'text-white hover:text-[#C5A880]'}`}
            >
              Therapist
            </button>
            <button 
              onClick={() => loginAsRole('admin')} 
              className={`px-1.5 py-0.5 rounded transition ${userRole === 'admin' ? 'bg-[#C5A880] text-[#352A24] font-bold' : 'text-white hover:text-[#C5A880]'}`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-[#352A24] text-[#C5A880] flex items-center justify-center font-serif text-xl tracking-wider shadow-md group-hover:bg-[#C5A880] group-hover:text-[#352A24] transition-colors duration-300">
            L
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-[0.18em] text-[#352A24] block">LUMIÈRE</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A99A8A] font-sans block -mt-1">Skin Clinic & Spa</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center space-x-8 font-sans text-sm font-medium text-[#352A24]">
          <Link to="/" className="hover:text-[#C5A880] transition">Home</Link>
          <Link to="/treatments" className="hover:text-[#C5A880] transition">Treatments</Link>
          <Link to="/skin-quiz" className="hover:text-[#C5A880] transition flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#C5A880]" /> Skin Quiz
          </Link>
          <Link to="/experts" className="hover:text-[#C5A880] transition">Our Experts</Link>
          <Link to="/journal" className="hover:text-[#C5A880] transition">Journal</Link>
          <Link to="/about" className="hover:text-[#C5A880] transition">About Us</Link>
          <Link to="/contact" className="hover:text-[#C5A880] transition">Contact</Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => navigate('/book')}
            className="hidden sm:flex bg-[#352A24] hover:bg-[#4a3b33] text-[#F8F5EF] font-medium tracking-wide px-5 py-2.5 rounded-full shadow-sm items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#C5A880]" />
            Book Appointment
          </Button>

          {/* User Profile / Dashboard Menu */}
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 p-1.5 rounded-full hover:bg-[#E8DCCB]/50 transition border border-[#E8DCCB]">
                  <Avatar className="w-9 h-9 border border-[#C5A880]">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback className="bg-[#352A24] text-[#C5A880] font-serif">
                      {currentUser.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline text-xs font-semibold text-[#352A24] pr-2">
                    {currentUser.name.split(" ")[0]}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-[#F8F5EF] border-[#E8DCCB] text-[#352A24]">
                <DropdownMenuLabel className="font-serif font-bold text-[#352A24]">
                  {currentUser.name}
                  <span className="block text-[11px] font-sans font-normal text-[#A99A8A] capitalize">
                    Role: {userRole}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[#E8DCCB]" />
                
                {userRole === 'customer' && (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/customer/dashboard')} className="cursor-pointer hover:bg-[#E8DCCB]/40">
                      <User className="w-4 h-4 mr-2 text-[#C5A880]" /> My Dashboard & Bookings
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/customer/profile')} className="cursor-pointer hover:bg-[#E8DCCB]/40">
                      <Calendar className="w-4 h-4 mr-2 text-[#C5A880]" /> Profile & Preferences
                    </DropdownMenuItem>
                  </>
                )}

                {userRole === 'admin' && (
                  <DropdownMenuItem onClick={() => navigate('/admin/dashboard')} className="cursor-pointer hover:bg-[#E8DCCB]/40">
                    <ShieldAlert className="w-4 h-4 mr-2 text-[#C5A880]" /> Admin Management Portal
                  </DropdownMenuItem>
                )}

                {userRole === 'therapist' && (
                  <DropdownMenuItem onClick={() => navigate('/therapist/dashboard')} className="cursor-pointer hover:bg-[#E8DCCB]/40">
                    <Stethoscope className="w-4 h-4 mr-2 text-[#C5A880]" /> Therapist Schedule & Assigned
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator className="bg-[#E8DCCB]" />
                <DropdownMenuItem onClick={logout} className="cursor-pointer text-red-600 hover:bg-red-50">
                  <LogOut className="w-4 h-4 mr-2" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              variant="outline" 
              onClick={() => loginAsRole('customer')}
              className="border-[#C5A880] text-[#352A24] hover:bg-[#C5A880]/10"
            >
              Sign In
            </Button>
          )}

          {/* Mobile Menu Trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden text-[#352A24]">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#F8F5EF] border-[#E8DCCB] text-[#352A24] w-80">
              <div className="flex flex-col h-full py-6">
                <div className="flex items-center justify-between mb-8 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#352A24] text-[#C5A880] flex items-center justify-center font-serif text-lg">
                      L
                    </div>
                    <span className="font-serif text-xl font-bold tracking-widest">LUMIÈRE</span>
                  </div>
                </div>

                <div className="flex flex-col space-y-4 font-sans text-base font-medium px-2">
                  <SheetClose asChild><Link to="/" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">Home</Link></SheetClose>
                  <SheetClose asChild><Link to="/treatments" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">Treatments Catalog</Link></SheetClose>
                  <SheetClose asChild><Link to="/skin-quiz" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB] flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C5A880]" /> AI Skin Quiz & Routine</Link></SheetClose>
                  <SheetClose asChild><Link to="/experts" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">Our Experts</Link></SheetClose>
                  <SheetClose asChild><Link to="/journal" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">Journal & Articles</Link></SheetClose>
                  <SheetClose asChild><Link to="/about" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">About Us</Link></SheetClose>
                  <SheetClose asChild><Link to="/contact" className="hover:text-[#C5A880] transition py-2 border-b border-[#E8DCCB]">Contact & Location</Link></SheetClose>
                </div>

                <div className="mt-auto px-2 pt-6">
                  <SheetClose asChild>
                    <Button 
                      onClick={() => navigate('/book')}
                      className="w-full bg-[#352A24] hover:bg-[#4a3b33] text-[#F8F5EF] py-3 rounded-full flex items-center justify-center gap-2 shadow"
                    >
                      <Calendar className="w-4 h-4 text-[#C5A880]" />
                      Book Appointment Now
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#352A24] text-[#F8F5EF] pt-16 pb-12 border-t border-[#4a3b33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-full bg-[#C5A880] text-[#352A24] flex items-center justify-center font-serif text-xl font-bold">
              L
            </div>
            <span className="font-serif text-2xl font-bold tracking-[0.18em]">LUMIÈRE</span>
          </div>
          <p className="text-[#A99A8A] text-sm leading-relaxed mb-6">
            Your Skin, Our Expertise. Combining clinical dermatology with botanical luxury for pristine, radiant complexions in Jakarta.
          </p>
          <div className="flex items-center space-x-3 text-[#C5A880]">
            <span className="text-xs uppercase tracking-widest text-[#A99A8A]">Follow Us:</span>
            <a href="#instagram" className="hover:text-white transition">Instagram</a>
            <span>•</span>
            <a href="#whatsapp" className="hover:text-white transition">WhatsApp</a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-[#C5A880] mb-6 tracking-wide">Quick Navigation</h4>
          <ul className="space-y-3 text-sm text-[#A99A8A]">
            <li><Link to="/treatments" className="hover:text-white transition">Signature Treatments</Link></li>
            <li><Link to="/skin-quiz" className="hover:text-white transition">AI Skin Diagnostic Quiz</Link></li>
            <li><Link to="/experts" className="hover:text-white transition">Our Expert Dermatologists</Link></li>
            <li><Link to="/journal" className="hover:text-white transition">Skincare Journal & Tips</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Our Clinic</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-[#C5A880] mb-6 tracking-wide">Treatment Categories</h4>
          <ul className="space-y-3 text-sm text-[#A99A8A]">
            <li><Link to="/treatments?cat=Anti-Aging+%26+Glow" className="hover:text-white transition">Anti-Aging & Gold Infusion</Link></li>
            <li><Link to="/treatments?cat=Hydration+%26+Cleansing" className="hover:text-white transition">Hydra-Infusion & Detox</Link></li>
            <li><Link to="/treatments?cat=Acne+%26+Clarifying" className="hover:text-white transition">Acne & Barrier Repair</Link></li>
            <li><Link to="/treatments?cat=Pigmentation+%26+Brightening" className="hover:text-white transition">White Orchid Brightening</Link></li>
            <li><Link to="/treatments?cat=Sensitive+%26+Calming" className="hover:text-white transition">Velvet Soothing Calming</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-semibold text-[#C5A880] mb-6 tracking-wide">Visit Our Sanctuary</h4>
          <ul className="space-y-3 text-sm text-[#A99A8A]">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-1" />
              <span>Jl. Senopati Raya No. 45, Kebayoran Baru, Jakarta Selatan 12190</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
              <span>+62 21 5558 9922 / +62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C5A880] shrink-0" />
              <span>Open Daily: 09:00 - 20:00 WIB</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 border-t border-[#4a3b33] flex flex-col sm:flex-row items-center justify-between text-xs text-[#A99A8A]">
        <p>&copy; {new Date().getFullYear()} Lumière Skin Clinic & Spa. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 sm:mt-0">
          <Link to="/contact" className="hover:text-white transition">Privacy Policy</Link>
          <Link to="/contact" className="hover:text-white transition">Terms of Service</Link>
          <Link to="/contact" className="hover:text-white transition">Medical Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#352A24] font-sans selection:bg-[#C5A880] selection:text-[#352A24] flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
