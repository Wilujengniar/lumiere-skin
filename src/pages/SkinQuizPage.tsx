import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Sparkles, ArrowRight, CheckCircle2, RefreshCw, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const SkinQuizPage: React.FC = () => {
  const { treatments } = useApp();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    skinType: "",
    primaryConcern: "",
    sensitivity: ""
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    {
      id: "skinType",
      title: "How would you describe your skin type?",
      options: [
        { label: "Dry & Dehydrated", desc: "Feels tight, lacks plumpness, occasional flaking" },
        { label: "Oily & Congested", desc: "Excess shine in T-zone, enlarged pores, prone to blackheads" },
        { label: "Combination", desc: "Oily T-zone with dry or normal cheeks" },
        { label: "Sensitive & Reactive", desc: "Easily reddened, reacts to weather and skincare products" }
      ]
    },
    {
      id: "primaryConcern",
      title: "What is your primary skincare goal?",
      options: [
        { label: "Anti-Aging & Firming", desc: "Reducing fine lines, restoring collagen elasticity and contour" },
        { label: "Deep Hydration & Glow", desc: "Achieving glass-skin luminosity and intensive moisture" },
        { label: "Acne & Barrier Repair", desc: "Clearing breakouts, soothing inflammation and rebuilding barrier" },
        { label: "Pigmentation & Brightening", desc: "Fading dark spots, sun damage and evening skin tone" }
      ]
    },
    {
      id: "sensitivity",
      title: "How does your skin react to active ingredients or climate changes?",
      options: [
        { label: "Resilient & Strong", desc: "Handles retinols, acids, and treatments without irritation" },
        { label: "Mildly Sensitive", desc: "Occasional stinging with high-strength acids" },
        { label: "Highly Sensitive", desc: "Requires fragrance-free, hypoallergenic care and cooling protocols" }
      ]
    }
  ];

  const handleSelectOption = (questionId: string, value: string) => {
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const getRecommendedTreatment = () => {
    if (answers.primaryConcern.includes("Anti-Aging")) return treatments[0];
    if (answers.primaryConcern.includes("Hydration")) return treatments[1];
    if (answers.primaryConcern.includes("Acne")) return treatments[2];
    if (answers.primaryConcern.includes("Pigmentation")) return treatments[3];
    return treatments[0];
  };

  const recommended = getRecommendedTreatment();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">AI Skin Diagnostic</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">Personalized Skin Analysis</h1>
        <p className="text-[#A99A8A] text-lg font-light max-w-xl mx-auto">
          Answer 3 quick questions to receive a custom medical-grade routine and recommended treatment from our clinic experts.
        </p>
      </div>

      <div className="bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E8DCCB] shadow-sm">
        {!isCompleted ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between text-xs font-semibold text-[#A99A8A] uppercase tracking-wider">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% Completed</span>
            </div>

            <div className="w-full bg-[#E8DCCB]/40 h-2 rounded-full overflow-hidden">
              <div className="bg-[#B99A65] h-full transition-all duration-300" style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}></div>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#352A24] pt-4">
              {questions[currentStep].title}
            </h3>

            <div className="grid grid-cols-1 gap-4 pt-2">
              {questions[currentStep].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(questions[currentStep].id, opt.label)}
                  className="p-6 rounded-2xl border border-[#E8DCCB] hover:border-[#B99A65] hover:bg-[#E8DCCB]/20 text-left transition flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-[#352A24] text-lg group-hover:text-[#B99A65] transition">{opt.label}</h4>
                    <p className="text-sm text-[#A99A8A]">{opt.desc}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-[#E8DCCB] flex items-center justify-center text-[#B99A65] group-hover:bg-[#B99A65] group-hover:text-[#F8F5EF] transition">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>

            {currentStep > 0 && (
              <div className="pt-4">
                <Button 
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="border-[#E8DCCB] text-[#352A24]"
                >
                  Previous Question
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#E8DCCB]/50 text-[#B99A65] flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#352A24]">Your Custom Skin Diagnosis</h3>
              <p className="text-[#A99A8A] text-sm">
                Based on your profile ({answers.skinType} • {answers.primaryConcern}), our dermatology algorithms recommend the following protocol.
              </p>
            </div>

            {/* Recommended Treatment Card */}
            <div className="bg-[#E8DCCB]/20 p-6 sm:p-8 rounded-3xl border border-[#E8DCCB] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={recommended.image} alt={recommended.name} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-7 space-y-4">
                <Badge className="bg-[#352A24] text-[#F8F5EF] text-xs">Top Recommended Protocol</Badge>
                <h4 className="font-serif text-2xl font-bold text-[#352A24]">{recommended.name}</h4>
                <p className="text-sm text-[#A99A8A]">{recommended.shortDescription}</p>
                <div className="flex items-center gap-4 text-xs font-semibold text-[#352A24]">
                  <span>Duration: {recommended.durationMinutes} mins</span>
                  <span>•</span>
                  <span>Investment: Rp {recommended.price.toLocaleString('id-ID')}</span>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={() => navigate(`/book?treatment=${recommended.id}`)}
                    className="bg-[#352A24] hover:bg-[#B99A65] text-[#F8F5EF] hover:text-[#352A24] rounded-full px-6"
                  >
                    Book Recommended Treatment
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => { setCurrentStep(0); setIsCompleted(false); }}
                    className="border-[#E8DCCB] text-[#352A24] rounded-full"
                  >
                    Retake Quiz
                  </Button>
                </div>
              </div>
            </div>

            {/* Daily Skincare Routine Suggestion */}
            <div className="space-y-4 pt-4">
              <h4 className="font-serif text-xl font-bold text-[#352A24]">Recommended Daily At-Home Regimen</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="bg-[#F8F5EF] p-5 rounded-2xl border border-[#E8DCCB] space-y-2">
                  <span className="text-xs font-semibold text-[#B99A65] uppercase">Step 1: Cleanse</span>
                  <h5 className="font-serif font-bold text-[#352A24]">Gentle Botanical Cleanser</h5>
                  <p className="text-xs text-[#A99A8A]">Soothes while removing micro-pollutants without stripping moisture barrier.</p>
                </div>
                <div className="bg-[#F8F5EF] p-5 rounded-2xl border border-[#E8DCCB] space-y-2">
                  <span className="text-xs font-semibold text-[#B99A65] uppercase">Step 2: Infuse</span>
                  <h5 className="font-serif font-bold text-[#352A24]">Hyaluronic Orchid Serum</h5>
                  <p className="text-xs text-[#A99A8A]">Multi-depth hydration locks in cellular moisture for all-day glass glow.</p>
                </div>
                <div className="bg-[#F8F5EF] p-5 rounded-2xl border border-[#E8DCCB] space-y-2">
                  <span className="text-xs font-semibold text-[#B99A65] uppercase">Step 3: Protect</span>
                  <h5 className="font-serif font-bold text-[#352A24]">Mineral Velvet SPF 50+</h5>
                  <p className="text-xs text-[#A99A8A]">Broad-spectrum defense against UVA/UVB and urban blue light radiation.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
