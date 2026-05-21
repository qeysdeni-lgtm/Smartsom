import React, { useState } from "react";
import { 
  Heart, Trophy, FolderHeart, Video, FileText, Upload, 
  Trash2, Play, CheckCircle, ShieldCheck, Download, Award 
} from "lucide-react";
import { AITool, Course } from "../types";
import { INITIAL_TOOLS, INITIAL_COURSES } from "../data";

interface UserDashboardProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  enrolledCourses: string[];
  completedLessons: string[];
  generatedScripts: any[];
  onClearScripts: () => void;
  onNavigateToTab: (tab: string) => void;
}

export default function UserDashboard({
  favorites,
  onToggleFavorite,
  enrolledCourses,
  completedLessons,
  generatedScripts,
  onClearScripts,
  onNavigateToTab,
}: UserDashboardProps) {

  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; date: string }>>([
    { name: "my_first_landing_page.html", size: "14.2 KB", date: "May 20, 2026" },
    { name: "smarsom_logo_blueprint.png", size: "512 KB", date: "May 19, 2026" }
  ]);

  const favTools = INITIAL_TOOLS.filter(tool => favorites.includes(tool.id));
  const activeEnrolled = INITIAL_COURSES.filter(c => enrolledCourses.includes(c.id));

  // File drag-and-drop handling
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files) as File[];
      const newFiles = files.map(f => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        date: "Just Now"
      }));
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const files = Array.from(e.target.files) as File[];
      const newFiles = files.map(f => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        date: "Just Now"
      }));
      setUploadedFiles([...uploadedFiles, ...newFiles]);
    }
  };

  const deleteFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="user-dashboard-wrapper">
      
      {/* Title block */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Student Workspace</h1>
          <p className="text-xs text-gray-400 mt-1">Track your progress, saved scripts, favorited tools, and submit assignments.</p>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#121c15] border border-emerald-900/30 text-emerald-400 px-4 py-2 rounded-2xl text-xs font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Profile Status: Active Learner</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core items (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Courses Progress cards */}
          <div className="bg-[#111] border border-gray-900 rounded-3xl p-6 space-y-4">
            <h2 className="text-base font-display font-extrabold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Enrolled Courses & Certifications</span>
            </h2>

            {activeEnrolled.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeEnrolled.map(course => {
                  const doneCount = course.lessons.filter(l => completedLessons.includes(l.id)).length;
                  const ratio = doneCount / course.lessons.length;
                  const percent = Math.round(ratio * 100);

                  return (
                    <div 
                      key={course.id}
                      onClick={() => onNavigateToTab("academy")}
                      className="bg-[#161616] border border-gray-950 p-4 rounded-2xl flex flex-col justify-between hover:border-blue-900/40 transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="text-[9px] bg-blue-950 text-blue-300 font-mono px-2 py-0.5 rounded uppercase">
                          {course.level}
                        </span>
                        <h3 className="font-display font-semibold text-xs text-white mt-2 leading-relaxed">{course.title}</h3>
                      </div>

                      <div className="mt-5 space-y-1">
                        <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                          <span>Syllabus: {percent}%</span>
                          <span>{doneCount}/{course.lessons.length} lessons</span>
                        </div>
                        <div className="w-full bg-[#222] h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full" style={{ width: `${percent}%` }}></div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6 bg-[#161616] rounded-2xl text-xs text-gray-500">
                <p>You haven't enrolled in any academy classes yet.</p>
                <button 
                  onClick={() => onNavigateToTab("academy")} 
                  className="text-blue-400 font-bold mt-2 hover:underline cursor-pointer"
                >
                  Browse Academy Courses →
                </button>
              </div>
            )}
          </div>

          {/* Generated Video scripts history */}
          <div className="bg-[#111] border border-gray-900 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-display font-extrabold text-white flex items-center gap-2">
                <Video className="w-5 h-5 text-purple-400" />
                <span>Saved Somali AI Video Scripts ({generatedScripts.length})</span>
              </h2>

              {generatedScripts.length > 0 && (
                <button
                  onClick={onClearScripts}
                  className="text-[9px] font-mono text-red-400 hover:text-red-300 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {generatedScripts.length > 0 ? (
              <div className="space-y-3">
                {generatedScripts.map((scr) => (
                  <div 
                    key={scr.id}
                    className="bg-[#161616] border border-gray-950 rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white max-w-sm truncate">{scr.title}</h4>
                        <span className="text-[8px] bg-purple-950 text-purple-300 font-mono px-1.5 py-0.5 rounded">
                          {scr.videoRatio}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1 lines-2 max-w-xl italic font-sans leading-relaxed">
                        "{scr.script.substring(0, 160)}..."
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        onNavigateToTab("generator");
                        alert(`Shayga "${scr.title}" waxaa lagu furay qolka video-generator.`);
                      }}
                      className="bg-[#222] hover:bg-[#333] p-2 text-gray-300 font-bold rounded-lg border border-gray-800 cursor-pointer text-xs shrink-0"
                    >
                      Load Generator
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 bg-[#161616] rounded-2xl text-xs text-gray-500">
                <p>No video scripts generated yet.</p>
                <button 
                  onClick={() => onNavigateToTab("generator")} 
                  className="text-purple-400 font-bold mt-2 hover:underline cursor-pointer"
                >
                  Generate First Somali Video →
                </button>
              </div>
            )}
          </div>

          {/* Draggable File homework upload dropzone */}
          <div className="bg-[#111] border border-gray-900 rounded-3xl p-6 space-y-6">
            
            <div>
              <h2 className="text-base font-display font-extrabold text-white flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-500" />
                <span>Upload Custom Homework & Code files</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">Submit your coding projects to Eng. Mohamed's instructor team for manual review.</p>
            </div>

            {/* Drag drop canvas */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all relative ${
                dragActive 
                  ? "border-blue-500 bg-blue-950/20" 
                  : "border-gray-800 bg-[#161616]"
              }`}
              id=" Homework-dropzone-canvas"
            >
              <Upload className="w-8 h-8 text-gray-500 mx-auto mb-3" />
              <p className="text-xs text-gray-300">Drag & Drop HTML, CSS, JS code files or CapCut templates here</p>
              <p className="text-[10px] text-gray-500 mt-1 font-mono">Max size 20MB per attachment</p>

              <div className="mt-4">
                <label className="bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 px-4 py-2.5 rounded-xl text-xs text-white font-bold cursor-pointer transition-all inline-block">
                  Browse Files
                  <input
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* List uploaded attachments */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Completed upload assets ({uploadedFiles.length})</span>
                
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {uploadedFiles.map((file, idx) => (
                    <div 
                      key={idx}
                      className="bg-[#151515] border border-gray-950 px-4 py-3 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4.5 h-4.5 text-blue-500 shrink-0" />
                        <div className="truncate">
                          <p className="font-semibold text-gray-200 truncate">{file.name}</p>
                          <p className="text-[9px] text-gray-500 font-mono mt-0.5">{file.size} • uploaded {file.date}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => deleteFile(idx)}
                        className="text-gray-500 hover:text-red-400 p-1.5 rounded transition-colors cursor-pointer"
                        title="Delete file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Sidebar panels (1/3 width) */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Favorite bookmarks */}
          <div className="bg-[#111] border border-gray-900 rounded-3xl p-5 space-y-4">
            <h2 className="text-sm font-display font-bold text-white flex items-center gap-2">
              <FolderHeart className="w-4 h-4 text-purple-400" />
              <span>Favorite AI bookmarks ({favTools.length})</span>
            </h2>

            {favTools.length > 0 ? (
              <div className="space-y-2.5">
                {favTools.map(tool => (
                  <div 
                    key={tool.id}
                    className="bg-[#161616] border border-gray-950 p-3 rounded-xl flex items-center justify-between text-xs hover:bg-[#181818]"
                  >
                    <div>
                      <h4 className="font-bold text-white">{tool.name}</h4>
                      <p className="text-[8px] text-gray-500 font-mono mt-0.5 uppercase tracking-wide">{tool.category}</p>
                    </div>

                    <button
                      onClick={() => onToggleFavorite(tool.id)}
                      className="text-gray-500 hover:text-red-400 p-1 cursor-pointer"
                      title="Unfavorite"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500 text-center py-4">No tools bookmarked yet.</p>
            )}
          </div>

          {/* Certifications collection list */}
          <div className="bg-gradient-to-br from-blue-950/20 to-purple-950/20 border border-blue-900/10 rounded-3xl p-5 flex flex-col items-center text-center space-y-4">
            <div className="w-12 h-14 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-sm text-white">Exportable Credentials</h3>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">Each class you master yields a verified graduation stamp certified by Eng. Mohamed Muhammad Abdi.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
