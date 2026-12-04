export type UserRole = 'employee' | 'manager' | 'hr' | 'ceo';

export type Division =
  | 'Human Resources'
  | 'Technology'
  | 'Marketing'
  | 'Finance'
  | 'Operations'
  | 'Business Development'
  | 'Corporate Communication';

export type Competency =
  // Hard Skills
  | 'AI & Big Data'
  | 'Cybersecurity'
  | 'Internet of Things'
  | 'Data Analytics'
  // Soft Skills
  | 'Time Management'
  | 'Communication Skills'
  | 'Lobbying & Negotiation';

export type CourseCategory = 'Hard Skills' | 'Soft Skills';

export type CourseDifficulty = 'Pemula' | 'Menengah' | 'Lanjutan';

export interface CourseModule {
  id: string;
  title: string;
  durationMinutes: number;
  contentType: 'text' | 'practical' | 'quiz' | 'summary';
  content: string;
  keyPoints?: string[];
  practicalTask?: {
    taskPrompt: string;
    sampleAnswer: string;
  };
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  competency: Competency;
  description: string;
  learningObjectives: string[];
  estimatedDurationHours: number;
  difficulty: CourseDifficulty;
  format: string;
  iconName: string;
  modules: CourseModule[];
  prerequisites?: string;
  completionCriteria: string;
  enrolledCount: number;
  rating: number;
}

export interface AchievementItem {
  id: 'monthly_learner' | 'consistent_learner' | 'learning_champion' | 'skill_explorer';
  title: string;
  code: string;
  badgeName: string;
  icon: string;
  color: string;
  description: string;
  criteria: string;
}

export interface EmployeeAchievement {
  achievementId: 'monthly_learner' | 'consistent_learner' | 'learning_champion' | 'skill_explorer';
  dateEarned: string;
  notes?: string;
}

export interface ActiveSession {
  courseId: string;
  startTime: string; // ISO
  currentDurationSeconds: number;
  lastTick: number;
}

export interface Employee {
  id: string; // e.g. "EMP-001"
  name: string;
  email: string;
  role: UserRole;
  division: Division;
  jobTitle: string;
  avatarUrl: string;
  joinDate: string;
  monthlyTargetCourses: number;
  monthlyTargetHours: number;
  completedCourseIds: string[];
  inProgressCourseIds: string[];
  totalLearningHours: number;
  monthlyLearningHours: number;
  weeklyLearningHours: number;
  achievementsEarned: EmployeeAchievement[];
  activeSession?: ActiveSession | null;
  activityStatus: 'Sedang Belajar' | 'Selesai' | 'Tidak Aktif';
}

export interface LearningSessionRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  division: Division;
  courseId: string;
  courseTitle: string;
  startTime: string;
  endTime?: string;
  durationMinutes: number;
  status: 'Sedang Belajar' | 'Selesai' | 'Tidak Aktif';
  date: string;
}

export interface MonthlyCompanyTarget {
  targetCourses: number;
  targetHours: number;
  period: string; // e.g. "November 2026"
  updatedBy: string;
  updatedAt: string;
}

export interface IDPRecommendationCourse {
  title: string;
  competency: string;
  reason: string;
  timelineWeek: string;
}

export interface IndividualDevelopmentPlan {
  id: string;
  employeeId: string;
  goal: string;
  targetCompetencies: string[];
  recommendedCourses: IDPRecommendationCourse[];
  expectedOutcomes: string[];
  actionPlanSteps: string[];
  createdAt: string;
  status: 'Draft' | 'Disetujui' | 'Sedang Berjalan';
}
