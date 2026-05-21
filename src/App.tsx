import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AIDirectory from "./components/AIDirectory";
import AIAcademy from "./components/AIAcademy";
import AIAnimations from "./components/AIAnimations";
import AIVideoGenerator from "./components/AIVideoGenerator";
import FreelanceMarketplace from "./components/FreelanceMarketplace";
import AINews from "./components/AINews";
import CommunityForum from "./components/CommunityForum";
import UserDashboard from "./components/UserDashboard";
import AboutMohamed from "./components/AboutMohamed";

export default function App() {
  const [isPending, startTransition] = useTransition();
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [mohamedOpen, setMohamedOpen] = useState<boolean>(false);

  // Global user learning states
  const [favorites, setFavorites] = useState<string[]>([" Leonardo AI", " ChatGPT"]);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>(["html-css"]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [unlockedCertifications, setUnlockedCertifications] = useState<number>(0);
  const [generatedScripts, setGeneratedScripts] = useState<any[]>([]);

  // Deep category link routing from landing hero
  const [initialCategoryFilter, setInitialCategoryFilter] = useState<string | null>(null);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleEnroll = (courseId: string) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses((prev) => [...prev, courseId]);
    }
  };

  const handleToggleLesson = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const incrementCertifications = () => {
    setUnlockedCertifications((prev) => prev + 1);
  };

  const handleSaveVideoScript = (newScript: any) => {
    setGeneratedScripts((prev) => [newScript, ...prev]);
  };

  const handleClearScripts = () => {
    setGeneratedScripts([]);
  };

  // Safe routing from home category card
  const handleExploreToolsWithFilter = (categoryFilter?: string) => {
    if (categoryFilter) {
      setInitialCategoryFilter(categoryFilter);
    } else {
      setInitialCategoryFilter(null);
    }
    startTransition(() => {
      setCurrentTab("tools");
    });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-gray-200 font-sans" id="applet-main-container">
      
      {/* Top Header */}
      <Navbar
        currentTab={mohamedOpen ? "" : currentTab}
        setCurrentTab={(tab) => {
          setMohamedOpen(false);
          startTransition(() => {
            setCurrentTab(tab);
          });
        }}
        onOpenMohamed={() => setMohamedOpen(true)}
        unlockedCertifications={unlockedCertifications}
      />

      {/* Main viewport rendering with fluid transition */}
      <main className="pb-16 min-h-[calc(100vh-4rem)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={mohamedOpen ? "mohamed-about" : currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {mohamedOpen ? (
              <AboutMohamed onBackToHome={() => setMohamedOpen(false)} />
            ) : (
              (() => {
                switch (currentTab) {
                  case "home":
                    return (
                      <Hero
                        onExploreTools={handleExploreToolsWithFilter}
                        onStartLearning={() => setCurrentTab("academy")}
                        onOpenMohamed={() => setMohamedOpen(true)}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                      />
                    );
                  case "tools":
                    return (
                      <AIDirectory
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        initialCategoryFromHome={initialCategoryFilter}
                        onClearCategoryFromHome={() => setInitialCategoryFilter(null)}
                      />
                    );
                  case "academy":
                    return (
                      <AIAcademy
                        enrolledCourses={enrolledCourses}
                        completedLessons={completedLessons}
                        onEnroll={handleEnroll}
                        onToggleLesson={handleToggleLesson}
                        onAddCertification={incrementCertifications}
                        certificationCount={unlockedCertifications}
                      />
                    );
                  case "animations":
                    return <AIAnimations />;
                  case "generator":
                    return (
                      <AIVideoGenerator 
                        onSaveScript={handleSaveVideoScript} 
                      />
                    );
                  case "marketplace":
                    return (
                      <FreelanceMarketplace 
                        onOpenMohamed={() => setMohamedOpen(true)} 
                      />
                    );
                  case "news":
                    return <AINews />;
                  case "forum":
                    return <CommunityForum />;
                  case "dashboard":
                    return (
                      <UserDashboard
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        enrolledCourses={enrolledCourses}
                        completedLessons={completedLessons}
                        generatedScripts={generatedScripts}
                        onClearScripts={handleClearScripts}
                        onNavigateToTab={(tab) => setCurrentTab(tab)}
                      />
                    );
                  default:
                    return (
                      <Hero
                        onExploreTools={handleExploreToolsWithFilter}
                        onStartLearning={() => setCurrentTab("academy")}
                        onOpenMohamed={() => setMohamedOpen(true)}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                      />
                    );
                }
              })()
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
