export interface AITool {
  id: string;
  name: string;
  description: string;
  descriptionSo: string;
  category: "video" | "image" | "chat" | "voice" | "coding" | "resources";
  rating: number;
  isFree: boolean;
  link: string;
  badge: "High Trending" | "Somali-Friendly" | "Popular" | "Essential" | "Free Access";
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  completed?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  descriptionSo: string;
  category: "coding" | "ai" | "marketing" | "editing";
  lessons: Lesson[];
  level: "Beginner" | "Intermediate" | "Advanced";
  instructor: string;
  duration: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  titleSo: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  summary: string;
  summarySo: string;
  content: string;
}

export interface Freelancer {
  id: string;
  name: string;
  title: string;
  rating: number;
  completedJobs: number;
  rate: string;
  skills: string[];
  avatarColor: string;
  isFeatured: boolean;
  contact: string;
}

export interface JobListing {
  id: string;
  title: string;
  budget: string;
  level: "Beginner" | "Intermediate" | "Expert";
  category: string;
  description: string;
  duration: string;
  applicantCount: number;
  datePosted: string;
}

export interface Discussion {
  id: string;
  title: string;
  body: string;
  author: string;
  date: string;
  votes: number;
  category: "General" | "Questions" | "Prompts" | "Help";
  replies: Array<{
    author: string;
    body: string;
    date: string;
  }>;
}

export interface UserProgress {
  enrolledCourses: string[]; // Course IDs
  completedLessons: string[]; // Lesson IDs
  favorites: string[]; // Tool IDs
  generatedScripts: Array<{
    id: string;
    prompt: string;
    title: string;
    script: string;
    storyboard: Array<{ scene: number; description: string; audio: string }>;
    voiceName: string;
    videoRatio: string;
    createdAt: string;
  }>;
  certificationCount: number;
}
