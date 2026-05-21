import { useState } from "react";
import { BookOpen, Calendar, User, ArrowLeft, Heart, Compass, Search } from "lucide-react";
import { NewsArticle } from "../types";
import { INITIAL_NEWS } from "../data";

export default function AINews() {
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchWord, setSearchWord] = useState("");

  const filteredNews = news.filter(art => 
    art.title.toLowerCase().includes(searchWord.toLowerCase()) ||
    art.titleSo.toLowerCase().includes(searchWord.toLowerCase()) ||
    art.summary.toLowerCase().includes(searchWord.toLowerCase())
  );

  const activeArticle = news.find(art => art.id === selectedArticleId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="ai-news-portal">
      
      {activeArticle ? (
        /* Detailed View */
        <div className="max-w-3xl mx-auto space-y-6">
          <button
            onClick={() => setSelectedArticleId(null)}
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </button>

          <div className="space-y-3">
            <span className="text-[10px] bg-blue-950 text-blue-300 font-mono px-3 py-1 rounded-full border border-blue-900/30 uppercase">
              {activeArticle.category}
            </span>
            <h1 className="text-2xl sm:text-3.5xl font-display font-bold text-white tracking-tight leading-snug">
              {activeArticle.title}
            </h1>
            <p className="text-sm font-sans text-blue-300 italic">"{activeArticle.titleSo}"</p>

            <div className="flex flex-wrap gap-4 text-xs text-gray-500 font-mono pt-3 border-y border-gray-950 py-3">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{activeArticle.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span>By {activeArticle.author}</span>
              </span>
              <span>•</span>
              <span>{activeArticle.readTime}</span>
            </div>
          </div>

          {/* Article Full Content Prose */}
          <div className="prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed font-sans space-y-4">
            <p className="font-bold text-white text-base leading-relaxed mb-6 bg-gradient-to-r from-blue-950/20 to-purple-950/20 border border-blue-900/10 p-4 rounded-xl">
              {activeArticle.summarySo}
            </p>
            <p className="whitespace-pre-line">{activeArticle.content}</p>
          </div>
        </div>
      ) : (
        /* Grid Articles List */
        <div className="space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI & Tech News Blog</h1>
              <p className="text-xs text-gray-400 mt-1">Daily tech reviews, prompts advice, and regional Somali industry reports.</p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchWord}
                onChange={(e) => setSearchWord(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-[#111] border border-gray-900 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Layout List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((art) => (
              <div 
                key={art.id}
                onClick={() => setSelectedArticleId(art.id)}
                className="bg-[#111] border border-gray-900 rounded-3xl overflow-hidden p-5 space-y-4 flex flex-col justify-between cursor-pointer hover:border-blue-900/30 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                    <span>{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="font-display font-semibold text-base text-white mt-3 leading-snug group-hover:text-blue-400 transition-colors">
                    {art.title}
                  </h3>
                  
                  <p className="text-xs text-gray-300 italic font-mono mt-1 lines-1">"{art.titleSo}"</p>

                  <p className="text-xs text-gray-400 mt-3 sm:mt-4 leading-relaxed lines-3">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-950 flex items-center justify-between text-xs text-blue-400 font-semibold font-mono">
                  <span>Read Article</span>
                  <BookOpen className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
