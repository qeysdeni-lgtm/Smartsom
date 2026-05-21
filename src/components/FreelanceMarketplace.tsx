import React, { useState } from "react";
import { 
  Users, Briefcase, Star, DollarSign, ArrowUpRight, 
  Search, ShieldAlert, PlusCircle, CheckCircle, Send, MessageSquare 
} from "lucide-react";
import { Freelancer, JobListing } from "../types";
import { INITIAL_FREELANCERS, INITIAL_JOBS } from "../data";

interface FreelanceMarketplaceProps {
  onOpenMohamed: () => void;
}

export default function FreelanceMarketplace({ onOpenMohamed }: FreelanceMarketplaceProps) {
  
  const [freelancers, setFreelancers] = useState<Freelancer[]>(INITIAL_FREELANCERS);
  const [jobs, setJobs] = useState<JobListing[]>(INITIAL_JOBS);
  const [filterTech, setFilterTech] = useState<string>("all");
  const [searchWord, setSearchWord] = useState("");

  // Job post modal states
  const [showPostJob, setShowPostJob] = useState(false);
  const [postedJobDone, setPostedJobDone] = useState(false);
  const [jobData, setJobData] = useState({
    title: "",
    budget: "",
    level: "Intermediate" as any,
    category: "Coding",
    description: "",
    duration: "1 Week"
  });

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newJob: JobListing = {
      id: `job-${Date.now()}`,
      title: jobData.title,
      budget: jobData.budget.startsWith("$") ? jobData.budget : `$${jobData.budget}`,
      level: jobData.level,
      category: jobData.category,
      description: jobData.description,
      duration: jobData.duration,
      applicantCount: 0,
      datePosted: "Just Now"
    };

    setJobs([newJob, ...jobs]);
    setPostedJobDone(true);
    setTimeout(() => {
      setPostedJobDone(false);
      setShowPostJob(false);
      setJobData({ title: "", budget: "", level: "Intermediate", category: "Coding", description: "", duration: "1 Week" });
    }, 3000);
  };

  const filteredFreelancers = freelancers.filter(f => {
    if (filterTech === "all") return true;
    return f.skills.some(skill => skill.toLowerCase().includes(filterTech.toLowerCase()));
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="freelance-marketplace-portal">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Freelance Marketplace</h1>
          <p className="text-xs text-gray-400 mt-1">Hire vetted local Somali developers, editors, and prompt creators instantly.</p>
        </div>

        <button
          onClick={() => setShowPostJob(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 text-white px-5 py-3 rounded-xl text-xs font-semibold cursor-pointer select-none"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post an Assignment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Freelancers profiles list (2/3 size) */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="flex items-center justify-between border-b border-gray-900 pb-3">
            <h2 className="text-sm font-mono text-gray-400">Featured Active Talent Profiles</h2>
            <div className="flex gap-2 text-[10px]">
              <button 
                onClick={() => setFilterTech("all")} 
                className={`px-2.5 py-1 rounded cursor-pointer ${filterTech === "all" ? "bg-gray-800 text-white" : "text-gray-500"}`}
              >
                All
              </button>
              <button 
                onClick={() => setFilterTech("React")} 
                className={`px-2.5 py-1 rounded cursor-pointer ${filterTech === "React" ? "bg-gray-800 text-white" : "text-gray-500"}`}
              >
                React
              </button>
              <button 
                onClick={() => setFilterTech("Logo")} 
                className={`px-2.5 py-1 rounded cursor-pointer ${filterTech === "Logo" ? "bg-gray-800 text-white" : "text-gray-500"}`}
              >
                Design
              </button>
              <button 
                onClick={() => setFilterTech("CapCut")} 
                className={`px-2.5 py-1 rounded cursor-pointer ${filterTech === "CapCut" ? "bg-gray-800 text-white" : "text-gray-500"}`}
              >
                Video
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredFreelancers.map((free) => (
              <div 
                key={free.id}
                className="bg-[#111] border border-gray-900 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-900/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${free.avatarColor} flex items-center justify-center font-display font-bold text-white`}>
                        {free.name.substring(0, 2)}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">{free.name}</h3>
                        <p className="text-[11px] text-gray-500 mt-0.5">{free.title}</p>
                      </div>
                    </div>

                    <span className="text-[11px] text-amber-500 flex items-center gap-0.5 font-semibold">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{free.rating}</span>
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {free.skills.map((skill, si) => (
                      <span key={si} className="text-[9px] bg-[#161616] text-gray-400 px-2 py-0.5 rounded border border-gray-900 font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-900 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-gray-500">Rate:</span>
                    <strong className="text-white ml-1 font-mono">{free.rate}</strong>
                  </div>

                  <button
                    onClick={onOpenMohamed}
                    className="bg-[#1a1a1a] hover:bg-[#222] border border-gray-800 text-blue-300 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Hire via Support</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Jobs bulletin board column (1/3 size) */}
        <div className="lg:col-span-1 space-y-6">
          <div className="border-b border-gray-900 pb-3 flex items-center justify-between">
            <h2 className="text-sm font-mono text-gray-400">Open Jobs bulletin</h2>
            <span className="text-[10px] bg-red-950/40 border border-red-900/30 text-red-400 px-2.5 py-0.5 rounded-full font-mono">
              {jobs.length} Active
            </span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {jobs.map((job) => (
              <div 
                key={job.id}
                className="bg-[#0c0c0c] border border-gray-900 rounded-xl p-4 space-y-3 hover:bg-[#111] transition-all"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-display font-semibold text-xs text-white leading-normal truncate max-w-[70%]">{job.title}</h3>
                    <span className="text-xs text-emerald-400 font-bold font-mono shrink-0">{job.budget}</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 mt-1 font-mono">
                    <span>{job.category}</span>
                    <span>{job.duration}</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed lines-2">
                  {job.description}
                </p>

                <div className="flex justify-between items-center pt-2.5 border-t border-gray-950 text-[10px]">
                  <span className="text-[#666] font-mono">{job.applicantCount} Proposals submitted</span>
                  <button
                    onClick={() => {
                      alert(`Waqti kooban kadib, waxaad awoodi doontaa inaad proposal u dirto barnaamijka: "${job.title}". Wixii faahfaahin ah kala xiriir Support-ka.`);
                    }}
                    className="text-blue-400 hover:text-blue-300 font-bold cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>

      {/* POPUP: POST A JOB FORM */}
      {showPostJob && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#111] border border-gray-900 max-w-md w-full rounded-2xl overflow-hidden p-6 relative">
            
            <h3 className="text-lg font-display font-bold text-white mb-4">Post new Custom Work Contract</h3>

            <form onSubmit={handlePostJobSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 font-mono">Job Title / Project Name</label>
                <input
                  type="text"
                  required
                  value={jobData.title}
                  onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
                  placeholder="e.g. Build React Dashboard"
                  className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-mono">Budget (e.g. $200)</label>
                  <input
                    type="text"
                    required
                    value={jobData.budget}
                    onChange={(e) => setJobData({ ...jobData, budget: e.target.value })}
                    placeholder="$200"
                    className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-mono">Estimated Duration</label>
                  <input
                    type="text"
                    required
                    value={jobData.duration}
                    onChange={(e) => setJobData({ ...jobData, duration: e.target.value })}
                    placeholder="2 Weeks"
                    className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1 font-mono">Description of Tasks & Skills required</label>
                <textarea
                  rows={3}
                  required
                  value={jobData.description}
                  onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
                  placeholder="Need an editor with CapCut skills to compile Shorts with dynamic caption edits..."
                  className="w-full bg-[#181818] border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowPostJob(false)}
                  className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-400 border border-gray-850 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Publish Job Card
                </button>
              </div>

            </form>

            {postedJobDone && (
              <div className="absolute inset-0 bg-[#111] flex flex-col items-center justify-center p-6 text-center z-10 animate-fade-in">
                <CheckCircle className="w-12 h-12 text-emerald-400 mb-3" />
                <h4 className="font-bold text-white text-base">Job Posted Successfully!</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-xs leading-relaxed">Ardayda iyo Freelancers-ka SMARSOM ayaa heli doona ogeysiis ku saabsan shaqadaada dhawaan.</p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
