import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Search, Clock, ChevronRight, Sparkles, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export const TreatmentsPage: React.FC = () => {
  const { treatments } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("cat");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");

  const categories = ["All", "Anti-Aging & Glow", "Hydration & Cleansing", "Acne & Clarifying", "Pigmentation & Brightening", "Sensitive & Calming"];

  const filtered = treatments.filter(t => {
    if (!t.isActive) return false;
    const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Bespoke Catalog</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">Facial & Skincare Treatments</h1>
        <p className="text-[#A99A8A] text-lg font-light">
          Each protocol is meticulously formulated to restore your skin's lipid barrier, boost cellular vitality, and deliver pristine luminosity.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-[#FFFFFF] p-4 rounded-2xl border border-[#E8DCCB] shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A99A8A]" />
          <Input 
            type="text"
            placeholder="Search treatments (e.g. gold, acne, hydrate)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-[#E8DCCB] focus-visible:ring-[#B99A65] bg-[#F8F5EF]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-[#B99A65] shrink-0 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition ${
                selectedCategory === cat 
                  ? 'bg-[#352A24] text-[#F8F5EF] shadow' 
                  : 'bg-[#F8F5EF] text-[#352A24] hover:bg-[#E8DCCB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-[#FFFFFF] rounded-3xl border border-[#E8DCCB]">
          <Sparkles className="w-12 h-12 text-[#B99A65] mx-auto mb-4 opacity-50" />
          <h3 className="font-serif text-2xl font-bold text-[#352A24] mb-2">No Treatments Found</h3>
          <p className="text-[#A99A8A] text-sm mb-6">Try searching with different keywords or selecting another category.</p>
          <Button onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="bg-[#352A24] text-[#F8F5EF]">
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((treatment) => (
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
      )}
    </div>
  );
};
