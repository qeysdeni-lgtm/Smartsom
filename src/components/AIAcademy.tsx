import { useState } from "react";
import { 
  Play, CheckCircle, Award, Sparkles, BookOpen, Clock, 
  ChevronDown, ChevronUp, User, Globe, Trophy, ExternalLink 
} from "lucide-react";
import { Course, Lesson } from "../types";
import { INITIAL_COURSES } from "../data";

interface AIAcademyProps {
  enrolledCourses: string[];
  completedLessons: string[];
  onEnroll: (courseId: string) => void;
  onToggleLesson: (lessonId: string) => void;
  onAddCertification: () => void;
  certificationCount: number;
}

export default function AIAcademy({
  enrolledCourses,
  completedLessons,
  onEnroll,
  onToggleLesson,
  onAddCertification,
  certificationCount,
}: AIAcademyProps) {
  
  const [activeCourseId, setActiveCourseId] = useState<string | null>(INITIAL_COURSES[0].id);
  const [studentName, setStudentName] = useState("");
  const [claimedCertificates, setClaimedCertificates] = useState<string[]>([]);
  const [showingCertificateOfCourse, setShowingCertificateOfCourse] = useState<string | null>(null);

  const getCourseCompletedCount = (course: Course) => {
    return course.lessons.filter(l => completedLessons.includes(l.id)).length;
  };

  const isCourseFinished = (course: Course) => {
    const finishedCount = getCourseCompletedCount(course);
    return finishedCount === course.lessons.length;
  };

  const handleClaimCertificate = (courseId: string) => {
    if (!studentName.trim()) {
      alert("Fadlan qor magacaaga rasmiga ah si loogu daabaco shahaadada!");
      return;
    }
    setClaimedCertificates([...claimedCertificates, courseId]);
    onAddCertification();
    setShowingCertificateOfCourse(courseId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="ai-academy-portal">
      
      {/* Title block */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <span className="text-[10px] bg-blue-950/40 text-blue-300 font-mono border border-blue-900/30 px-3 py-1 rounded-full uppercase tracking-wider">
          SMARSOM Virtual Learning Hub
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mt-3 tracking-tight">
          Learn Coding & AI Free
        </h1>
        <p className="text-sm text-gray-300 mt-2">
          Master HTML, CSS, JavaScript, React, and Prompt Engineering in Somali.
        </p>
      </div>

      {/* Grid: Courses list (Left) and active lecture playlist details (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Courses lists */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-sm font-mono text-gray-400 border-b border-gray-900 pb-2">Technical Core Curriculums</h2>

          {INITIAL_COURSES.map((course) => {
            const isEnrolled = enrolledCourses.includes(course.id);
            const finishedLessons = getCourseCompletedCount(course);
            const isFinished = isCourseFinished(course);
            const isActive = activeCourseId === course.id;

            return (
              <div
                key={course.id}
                onClick={() => setActiveCourseId(course.id)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  isActive 
                    ? "bg-[#111111] border-blue-900/60" 
                    : "bg-[#0c0c0c] border-gray-950 hover:bg-[#111]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] bg-gray-900 text-gray-400 font-mono px-2.5 py-0.5 rounded-full">
                    {course.level}
                  </span>
                  
                  {isFinished && (
                    <span className="text-[10px] bg-[#122216] text-emerald-400 font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Trophy className="w-3 h-3" />
                      <span>Finished</span>
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-sm text-white tracking-tight leading-snug">
                  {course.title}
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 lines-2 font-sans">
                  {course.descriptionSo}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-gray-400 font-mono pt-3 border-t border-gray-900">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    <span>{course.duration}</span>
                  </div>

                  {isEnrolled ? (
                    <div className="text-right text-[11px] text-blue-400">
                      <span>{finishedLessons}/{course.lessons.length} Completed</span>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnroll(course.id);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-3 py-1 rounded-lg cursor-pointer"
                    >
                      Enroll Free
                    </button>
                  )}
                </div>

                {isEnrolled && (
                  <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden mt-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all" 
                      style={{ width: `${(finishedLessons / course.lessons.length) * 100}%` }}
                    ></div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Right column: Active Course outline, lessons selection list & certificates claim */}
        <div className="lg:col-span-2">
          {activeCourseId ? (
            (() => {
              const currentCourse = INITIAL_COURSES.find(c => c.id === activeCourseId)!;
              const isEnrolled = enrolledCourses.includes(currentCourse.id);
              const isFinished = isCourseFinished(currentCourse);
              const finishedCount = getCourseCompletedCount(currentCourse);

              return (
                <div className="bg-[#111111] border border-gray-900 rounded-3xl p-6 sm:p-8 space-y-6">
                  
                  {/* Active Course Title Banner */}
                  <div className="border-b border-gray-900 pb-5">
                    <span className="text-xs text-purple-400 font-mono uppercase tracking-wider">{currentCourse.category} course</span>
                    <h2 className="text-2xl font-display font-bold text-white mt-1">{currentCourse.title}</h2>
                    <p className="text-sm text-gray-400 mt-2 font-mono flex items-center gap-1.5">
                      <User className="w-4 h-4 text-gray-500" />
                      <span>Instructor: <strong className="text-gray-300">{currentCourse.instructor}</strong></span>
                    </p>
                  </div>

                  {/* Syllabus descriptions */}
                  <div>
                    <h4 className="text-xs text-[#666] font-mono uppercase">What you will master:</h4>
                    <p className="text-sm text-gray-300 mt-1">{currentCourse.description}</p>
                    <p className="text-sm text-blue-300 font-sans italic mt-2">"{currentCourse.descriptionSo}"</p>
                  </div>

                  {/* Enroll checklist instruction / course finalized screen */}
                  {!isEnrolled ? (
                    <div className="bg-blue-950/20 border border-blue-900/30 rounded-2xl p-6 text-center space-y-4">
                      <BookOpen className="w-8 h-8 text-blue-400 mx-auto" />
                      <div>
                        <h4 className="font-bold text-white text-sm">Enrollment Required</h4>
                        <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1">Enroll to track your lesson progress, access our study materials and earn your certificate.</p>
                      </div>
                      <button
                        onClick={() => onEnroll(currentCourse.id)}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-xs px-6 py-3 rounded-xl hover:brightness-110 cursor-pointer transition-all"
                      >
                        Enroll in this Course Now
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      
                      {/* Active Syllabus list */}
                      <div className="flex justify-between items-center bg-[#151515] p-3 rounded-xl text-xs text-gray-400 border border-gray-900">
                        <span>Course Lessons & Video Lectures</span>
                        <span>{finishedCount} / {currentCourse.lessons.length} Done</span>
                      </div>

                      <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                        {currentCourse.lessons.map((lesson) => {
                          const isDone = completedLessons.includes(lesson.id);

                          return (
                            <div 
                              key={lesson.id}
                              className="bg-[#141414] border border-gray-950 hover:bg-[#181818] rounded-xl p-3.5 flex items-center justify-between gap-4 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => onToggleLesson(lesson.id)}
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                                    isDone 
                                      ? "bg-blue-600 border-blue-600 text-white" 
                                      : "border-gray-800 hover:border-gray-600 text-transparent"
                                  }`}
                                >
                                  <span>✓</span>
                                </button>
                                <div>
                                  <p className="text-xs text-gray-200 font-medium">{lesson.title}</p>
                                  <p className="text-[10px] text-gray-500 font-mono mt-0.5">{lesson.duration} mins</p>
                                </div>
                              </div>
                              <button
                                onClick={() => {
                                  // In real academy we open youtube or custom, here we simulate opening tutorial link
                                  alert(`Daawashada Lecture-ka: "${lesson.title}". Casharadaan waxay ku baxayaan af-Somali.`);
                                  if (!isDone) onToggleLesson(lesson.id);
                                }}
                                className="bg-[#1d1d1d] hover:bg-[#252525] border border-gray-800 text-[10px] text-gray-300 font-medium px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                              >
                                <Play className="w-3 h-3 text-blue-500 fill-current" />
                                <span>Play</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {/* CERTIFICATE CLAIM BLOCK */}
                      {isFinished && (
                        <div className="bg-[#121c15] border border-emerald-900/30 p-6 rounded-2xl space-y-4 shadow-xl animate-in fade-in duration-350">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-emerald-950 flex items-center justify-center border border-emerald-800/40">
                              <Trophy className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-white">Congratulations! Course Completed</h3>
                              <p className="text-xs text-gray-400 mt-1">You have mastered all study targets. Submit your name below to claim your digital certificate of accomplishment.</p>
                            </div>
                          </div>

                          {!claimedCertificates.includes(currentCourse.id) ? (
                            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                              <input
                                type="text"
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                placeholder="Your full name (e.g., Yahya Cali)"
                                className="flex-1 bg-[#181818] border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
                              />

                              <button
                                onClick={() => handleClaimCertificate(currentCourse.id)}
                                className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:brightness-110 text-white font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer transition-all shrink-0"
                              >
                                Generate Certificate
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <p className="text-xs text-emerald-400 font-mono">✓ Certificate issued and recorded under student name: <strong>{studentName}</strong></p>
                              
                              <button
                                onClick={() => setShowingCertificateOfCourse(currentCourse.id)}
                                className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold"
                              >
                                <span>Show My Graduation Certificate</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  )}

                </div>
              );
            })()
          ) : (
            <div className="bg-[#111]/40 border border-gray-900 rounded-3xl p-20 text-center text-gray-500">
              <BookOpen className="w-12 h-12 mx-auto mb-4" />
              <p className="text-white font-semibold">Select a course to view lessons</p>
            </div>
          )}
        </div>

      </div>

      {/* POPUP: DIGITAL CERTIFICATE GRAPHIC */}
      {showingCertificateOfCourse && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-[#0a0a0a] border-4 border-double border-yellow-600/40 rounded-3xl overflow-hidden p-6 sm:p-12 text-center relative shadow-2xl">
            
            {/* Fine print design borders */}
            <div className="absolute inset-4 border border-yellow-600/10 pointer-events-none rounded-2xl"></div>

            <button
              onClick={() => setShowingCertificateOfCourse(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white text-xs font-bold bg-[#181818] px-3 py-1.5 rounded-xl cursor-pointer"
            >
              Close Certificate
            </button>

            {/* Certificate Header logo */}
            <div className="mb-6">
              <span className="text-xs font-mono text-yellow-500 tracking-widest block uppercase">Certificate of Accomplishment</span>
              <span className="text-2xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mt-2 block">
                SMARSOM ACADEMY
              </span>
            </div>

            {/* Certifications main declaration */}
            <p className="text-xs text-gray-400 italic">This holds as formal declaration that</p>
            
            <h3 className="text-2xl sm:text-4xl font-display font-bold text-white mt-4 underline decoration-yellow-600/30 decoration-wavy">
              {studentName}
            </h3>

            <p className="text-xs text-gray-400 mt-4 leading-relaxed max-w-sm mx-auto">
              has completed all technical lessons, coursework, and practical code projects prescribed inside the intensive curriculum:
            </p>

            {/* Course Title */}
            <h4 className="text-lg sm:text-xl font-display font-semibold text-yellow-500 mt-3 max-w-xl mx-auto">
              {INITIAL_COURSES.find(c => c.id === showingCertificateOfCourse)?.title}
            </h4>

            {/* Verified detail parameters */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-900 pt-6 text-left max-w-md mx-auto">
              <div className="text-xs">
                <p className="text-[#666]">Authorized Seal ID:</p>
                <p className="font-mono text-white text-[11px] mt-0.5">SMR-CERT-{showingCertificateOfCourse.toUpperCase()}-{Math.floor(1000 + Math.random() * 9000)}</p>
              </div>
              <div className="text-xs text-right">
                <p className="text-[#666]">Issue Date:</p>
                <p className="font-mono text-white text-[11px] mt-0.5">May 21, 2026</p>
              </div>
            </div>

            {/* Signatures */}
            <div className="mt-8 flex justify-between items-end max-w-md mx-auto">
              <div className="text-left text-xs">
                <p className="text-white italic font-serif">M.M. Abdi</p>
                <p className="text-[#666] pt-1 mt-1 border-t border-gray-950 font-sans">Eng. Mohamed Muhammad Abdi</p>
                <p className="text-[10px] text-gray-500">Chief Technology Director</p>
              </div>

              <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full flex items-center justify-center p-[2.5px] shadow-lg">
                <div className="w-full h-full bg-[#0a0a0a] rounded-full flex items-center justify-center text-[8px] font-mono font-bold text-yellow-500 uppercase tracking-widest text-center">
                  Seal SMR
                </div>
              </div>
            </div>

            <p className="text-[9px] text-[#444] mt-8 font-mono">Verify and share this credential online. This certification represents fundamental competence in programming and digital integrations.</p>

          </div>
        </div>
      )}

    </div>
  );
}
