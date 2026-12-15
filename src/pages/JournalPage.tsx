import React from "react";
import { Link, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const JournalPage: React.FC = () => {
  const { articles } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#B99A65] font-semibold">Skincare Education</span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#352A24]">The Lumière Journal</h1>
        <p className="text-[#A99A8A] text-lg font-light">
          Expert insights, dermatological science, and timeless rituals for maintaining a radiant complexion in tropical climates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art) => (
          <Link 
            key={art.id} 
            to={`/journal/${art.slug}`}
            className="bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-sm hover:shadow-xl transition-all flex flex-col group"
          >
            <div className="aspect-[16/10] relative overflow-hidden bg-[#E8DCCB]">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <Badge className="bg-[#352A24]/90 text-[#F8F5EF] border-0 text-[11px]">{art.category}</Badge>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-4 text-xs text-[#A99A8A] mb-3">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#B99A65]" /> {art.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#B99A65]" /> {art.readTime}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#352A24] mb-3 group-hover:text-[#B99A65] transition-colors">
                {art.title}
              </h3>
              <p className="text-sm text-[#A99A8A] line-clamp-3 mb-6 flex-grow">
                {art.excerpt}
              </p>
              <div className="pt-4 border-t border-[#F8F5EF] flex items-center justify-between text-xs font-semibold text-[#352A24]">
                <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#B99A65]" /> {art.author}</span>
                <span className="group-hover:translate-x-1 transition-transform text-[#B99A65]">Read Article &rarr;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { articles } = useApp();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-28 text-center space-y-6">
        <h2 className="font-serif text-3xl font-bold text-[#352A24]">Article Not Found</h2>
        <Link to="/journal"><Button className="bg-[#352A24] text-[#F8F5EF]">Back to Journal</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16 space-y-10">
      <Link to="/journal" className="inline-flex items-center gap-2 text-xs font-semibold text-[#A99A8A] hover:text-[#352A24] transition uppercase tracking-wider">
        <ArrowLeft className="w-4 h-4" /> Back to Journal
      </Link>

      <div className="space-y-6 text-center max-w-3xl mx-auto">
        <Badge className="bg-[#E8DCCB] text-[#352A24]">{article.category}</Badge>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#352A24] leading-tight">
          {article.title}
        </h1>
        <div className="flex items-center justify-center gap-6 text-xs text-[#A99A8A] pt-2">
          <span>By {article.author}</span>
          <span>•</span>
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
      </div>

      <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border border-[#E8DCCB]">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-lg max-w-none text-[#352A24] font-light space-y-6 leading-relaxed bg-[#FFFFFF] p-8 sm:p-12 rounded-3xl border border-[#E8DCCB]">
        <p className="text-xl font-serif italic text-[#B99A65] pb-4 border-b border-[#E8DCCB]">
          "{article.excerpt}"
        </p>
        <p>
          {article.content}
        </p>
        <p>
          At Lumière Skin, our clinical philosophy emphasizes gentle yet potent interventions that respect the delicate ecosystem of the human epidermis. Whether preparing for high-profile events or maintaining long-term skin vitality, understanding these foundational principles ensures enduring radiance.
        </p>
      </div>
    </div>
  );
};
