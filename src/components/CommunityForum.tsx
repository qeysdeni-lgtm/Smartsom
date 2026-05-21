import React, { useState } from "react";
import { MessageSquare, ArrowUp, Send, Heart, User, Filter, AlertTriangle, MessageCircle, PlusCircle } from "lucide-react";
import { Discussion } from "../types";
import { INITIAL_DISCUSSIONS } from "../data";

export default function CommunityForum() {
  const [discussions, setDiscussions] = useState<Discussion[]>(INITIAL_DISCUSSIONS);
  const [activeCategory, setActiveCategory] = useState<"all" | "General" | "Questions" | "Prompts" | "Help">("all");
  
  // Selection / thread detail state
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [newCommentBody, setNewCommentBody] = useState("");

  // Post publisher state
  const [showPublisher, setShowPublisher] = useState(false);
  const [publisherData, setPublisherData] = useState({
    title: "",
    body: "",
    category: "Questions" as any
  });

  // Upvote thread
  const handleUpvote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDiscussions(discussions.map(disc => {
      if (disc.id === id) {
        return { ...disc, votes: disc.votes + 1 };
      }
      return disc;
    }));
  };

  // Submit comment reply
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentBody.trim() || !selectedThreadId) return;

    setDiscussions(discussions.map(disc => {
      if (disc.id === selectedThreadId) {
        return {
          ...disc,
          replies: [
            ...disc.replies,
            {
              author: "Local Student (Me)",
              body: newCommentBody,
              date: "Just Now"
            }
          ]
        };
      }
      return disc;
    }));

    setNewCommentBody("");
  };

  // Publish new thread
  const handlePublishThread = (e: React.FormEvent) => {
    e.preventDefault();
    const newThread: Discussion = {
      id: `disc-${Date.now()}`,
      title: publisherData.title,
      body: publisherData.body,
      author: "Student Builder",
      date: new Date().toLocaleDateString(),
      votes: 1,
      category: publisherData.category,
      replies: []
    };

    setDiscussions([newThread, ...discussions]);
    setShowPublisher(false);
    setPublisherData({ title: "", body: "", category: "Questions" });
    setSelectedThreadId(newThread.id);
  };

  const filteredThreads = discussions.filter(disc => {
    return activeCategory === "all" || disc.category === activeCategory;
  });

  const activeThread = discussions.find(disc => disc.id === selectedThreadId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="community-forum-portal">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">AI & Tech Help Forum</h1>
          <p className="text-xs text-gray-400 mt-1">Discuss coding bugs, share Leonardo prompts, and ask mentors for advice.</p>
        </div>

        <button
          onClick={() => setShowPublisher(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 text-white px-5 py-3 rounded-xl text-xs font-semibold cursor-pointer select-none"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          <span>Start New Discussion</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left category toolbar filter (1/4 size) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-[#111] border border-gray-900 rounded-2xl p-5">
            <h3 className="text-xs font-mono text-[#555] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Filter className="w-3.5 h-3.5" />
              <span>Channels</span>
            </h3>

            <div className="space-y-1.5 text-xs">
              {["all", "General", "Questions", "Prompts", "Help"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat as any);
                    setSelectedThreadId(null);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
                    activeCategory === cat 
                      ? "bg-blue-950/40 text-blue-300 font-semibold border-l-2 border-blue-500" 
                      : "text-gray-400 hover:bg-[#151515] hover:text-white"
                  }`}
                >
                  {cat === "all" ? "🌐 Global Hub" : `# ${cat}`}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-purple-950/10 border border-purple-900/20 p-4 rounded-2xl">
            <h4 className="text-xs text-purple-400 font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>Helpful Rules</span>
            </h4>
            <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">
              Always be respectful. Copy code blocks cleanly using backticks. Sharing your specific error log is the fastest way to get helpful guides!
            </p>
          </div>
        </div>

        {/* Discussions Listing / Detail content column (3/4 size) */}
        <div className="lg:col-span-3">
          
          {activeThread ? (
            /* Selected Thread Detail view with expandable replies */
            <div className="bg-[#111] border border-gray-900 rounded-3xl p-6 sm:p-8 space-y-6">
              
              <button
                onClick={() => setSelectedThreadId(null)}
                className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1"
              >
                ← Return to Channels list
              </button>

              <div className="border-b border-gray-950 pb-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-blue-950 text-blue-300 font-mono px-2 py-0.5 rounded border border-blue-900/30">
                    #{activeThread.category}
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono">{activeThread.date}</span>
                </div>

                <h2 className="text-xl font-display font-bold text-white tracking-tight leading-snug">
                  {activeThread.title}
                </h2>

                <div className="flex items-center gap-1.5 text-xs text-blue-400 font-semibold pt-1">
                  <User className="w-3.5 h-3.5 text-blue-500" />
                  <span>Posted by {activeThread.author}</span>
                </div>
              </div>

              {/* Thread body */}
              <p className="text-sm text-gray-300 leading-relaxed max-w-2xl whitespace-pre-line bg-[#0c0c0c] border border-gray-950 p-4 rounded-xl">
                {activeThread.body}
              </p>

              {/* Comments / Replies checklist */}
              <div className="space-y-4 pt-4 border-t border-gray-950">
                <h3 className="text-xs text-purple-400 font-mono uppercase flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4" />
                  <span>Replies ({activeThread.replies.length})</span>
                </h3>

                <div className="space-y-3">
                  {activeThread.replies.map((rep, ri) => (
                    <div key={ri} className="bg-[#141414] border border-gray-950 p-4 rounded-xl text-xs space-y-2">
                      <div className="flex justify-between items-center text-gray-500 font-mono text-[10px]">
                        <strong className="text-blue-400">{rep.author}</strong>
                        <span>{rep.date}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed font-sans">{rep.body}</p>
                    </div>
                  ))}
                </div>

                {/* Submit New Comment reply */}
                <form onSubmit={handleSubmitComment} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    required
                    value={newCommentBody}
                    onChange={(e) => setNewCommentBody(e.target.value)}
                    placeholder="Qor jawaabtaada halkaan..."
                    className="flex-1 bg-[#151515] border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </form>

              </div>

            </div>
          ) : (
            /* Threads lists */
            <div className="space-y-4">
              {filteredThreads.length > 0 ? (
                filteredThreads.map((disc) => (
                  <div
                    key={disc.id}
                    onClick={() => setSelectedThreadId(disc.id)}
                    className="bg-[#111]/80 hover:bg-[#111] border border-gray-900 rounded-2xl p-5 flex items-start gap-4 transition-all cursor-pointer hover:border-blue-900/30"
                  >
                    {/* Upvote score button */}
                    <button
                      onClick={(e) => handleUpvote(disc.id, e)}
                      className="flex flex-col items-center p-2.5 bg-[#151515] rounded-xl border border-gray-800 text-gray-400 hover:text-white transition-colors cursor-pointer select-none"
                    >
                      <ArrowUp className="w-4 h-4 text-gray-500 hover:text-blue-400" />
                      <span className="text-[11px] font-bold font-mono mt-1 text-white">{disc.votes}</span>
                    </button>

                    {/* Meta info of thread */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                        <span>Posted by {disc.author} in <span className="text-purple-400">#{disc.category}</span></span>
                        <span>{disc.date}</span>
                      </div>

                      <h3 className="font-display font-semibold text-sm sm:text-base text-gray-100 mt-2 truncate max-w-xl">
                        {disc.title}
                      </h3>

                      <p className="text-xs text-gray-400 lines-2 mt-1">{disc.body}</p>

                      <div className="flex items-center gap-3 mt-4 text-[11px] text-gray-500 font-mono">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                          <span>{disc.replies.length} replies</span>
                        </span>
                      </div>
                    </div>

                  </div>
                ))
              ) : (
                <div className="bg-[#111]/40 border border-gray-900 rounded-3xl p-20 text-center text-gray-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-white font-semibold">Channel is empty</p>
                  <p className="text-xs mt-1">Be the first to start a conversation in this area!</p>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* POPUP: START NEW DISCUSSION */}
      {showPublisher && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-900 max-w-md w-full rounded-2xl overflow-hidden p-6 relative">
            
            <h3 className="text-lg font-display font-bold text-white mb-4">Start New Tech Discussion</h3>

            <form onSubmit={handlePublishThread} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 font-mono">Discussion Title</label>
                <input
                  type="text"
                  required
                  value={publisherData.title}
                  onChange={(e) => setPublisherData({ ...publisherData, title: e.target.value })}
                  placeholder="e.g. Sida loo xaliyo Flexbox bug"
                  className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1 font-mono">Channel</label>
                <select
                  value={publisherData.category}
                  onChange={(e) => setPublisherData({ ...publisherData, category: e.target.value as any })}
                  className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none"
                >
                  <option value="Questions">Questions</option>
                  <option value="Prompts">Prompts</option>
                  <option value="General">General</option>
                  <option value="Help">Help</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-mono">Detailed Body Context</label>
                <textarea
                  rows={4}
                  required
                  value={publisherData.body}
                  onChange={(e) => setPublisherData({ ...publisherData, body: e.target.value })}
                  className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none"
                  placeholder="Describe your question or share your prompt settings..."
                ></textarea>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPublisher(false)}
                  className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-400 border border-gray-850 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Publish Discussion
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
