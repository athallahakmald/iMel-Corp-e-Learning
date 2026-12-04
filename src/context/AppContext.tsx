import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Employee,
  Course,
  LearningSessionRecord,
  MonthlyCompanyTarget,
  IndividualDevelopmentPlan,
  ActiveSession,
  Division,
  Competency,
} from '../types';
import { INITIAL_EMPLOYEES } from '../data/employees';
import { INITIAL_COURSES } from '../data/courses';
import { ACHIEVEMENTS_LIST } from '../data/achievements';

const STORAGE_KEYS = {
  EMPLOYEES: 'ilearn_employees_v1',
  COURSES: 'ilearn_courses_v1',
  CURRENT_USER_ID: 'ilearn_current_user_id_v1',
  COMPANY_TARGET: 'ilearn_company_target_v1',
  SESSIONS: 'ilearn_sessions_v1',
  IDP_LIST: 'ilearn_idp_list_v1',
};

const DEFAULT_COMPANY_TARGET: MonthlyCompanyTarget = {
  targetCourses: 4,
  targetHours: 8.0,
  period: 'November 2026',
  updatedBy: 'Maya Anggraini (HR Admin)',
  updatedAt: '2026-10-31',
};

interface AppContextType {
  employees: Employee[];
  courses: Course[];
  currentUser: Employee;
  companyTarget: MonthlyCompanyTarget;
  learningSessions: LearningSessionRecord[];
  idpList: IndividualDevelopmentPlan[];
  activeCourseId: string | null;
  activeSessionDuration: number; // in seconds
  notification: { message: string; type: 'success' | 'info' | 'warning' } | null;
  setNotification: (notif: { message: string; type: 'success' | 'info' | 'warning' } | null) => void;
  setCurrentUserById: (employeeId: string) => void;
  startCourseSession: (courseId: string) => void;
  completeCourseSession: (courseId: string) => void;
  pauseOrStopCurrentSession: () => void;
  addCourse: (course: Course) => void;
  updateCourse: (courseId: string, updated: Partial<Course>) => void;
  deleteCourse: (courseId: string) => void;
  addEmployee: (emp: Partial<Employee>) => void;
  updateEmployee: (empId: string, updated: Partial<Employee>) => void;
  updateCompanyTarget: (targetCourses: number, targetHours: number) => void;
  saveIDP: (idp: IndividualDevelopmentPlan) => void;
  resetAllData: () => void;
  // Computed helpers
  getDivisionMetrics: (division?: Division) => any;
  getAllDivisionsMetrics: () => any[];
  getWeeklyTrendData: () => any[];
  getCourseById: (courseId: string) => Course | undefined;
  getEmployeeById: (empId: string) => Employee | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load employees from localStorage or default
  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
      return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
    } catch {
      return INITIAL_EMPLOYEES;
    }
  });

  // Load courses
  const [courses, setCourses] = useState<Course[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COURSES);
      return saved ? JSON.parse(saved) : INITIAL_COURSES;
    } catch {
      return INITIAL_COURSES;
    }
  });

  // Current active user ID
  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
      return saved || 'EMP-001'; // Alex Pratama (Employee) by default
    } catch {
      return 'EMP-001';
    }
  });

  // Company target
  const [companyTarget, setCompanyTarget] = useState<MonthlyCompanyTarget>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPANY_TARGET);
      return saved ? JSON.parse(saved) : DEFAULT_COMPANY_TARGET;
    } catch {
      return DEFAULT_COMPANY_TARGET;
    }
  });

  // Learning sessions
  const [learningSessions, setLearningSessions] = useState<LearningSessionRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (saved) return JSON.parse(saved);
    } catch {}
    // Seed initial session records based on active employees
    return [
      {
        id: 'sess-01',
        employeeId: 'EMP-001',
        employeeName: 'Alex Pratama',
        division: 'Marketing',
        courseId: 'crs-ai-02',
        courseTitle: 'Generative AI untuk Produktivitas Kerja',
        startTime: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
        durationMinutes: 32,
        status: 'Sedang Belajar',
        date: '2026-10-31',
      },
      {
        id: 'sess-02',
        employeeId: 'EMP-005',
        employeeName: 'Maya Anggraini',
        division: 'Human Resources',
        courseId: 'crs-neg-04',
        courseTitle: 'Conflict Resolution',
        startTime: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
        durationMinutes: 18,
        status: 'Sedang Belajar',
        date: '2026-10-31',
      },
      {
        id: 'sess-03',
        employeeId: 'EMP-007',
        employeeName: 'Budi Santoso',
        division: 'Technology',
        courseId: 'crs-ai-03',
        courseTitle: 'Dasar-Dasar Machine Learning',
        startTime: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        durationMinutes: 45,
        status: 'Sedang Belajar',
        date: '2026-10-31',
      },
      {
        id: 'sess-04',
        employeeId: 'EMP-011',
        employeeName: 'Hendra Kusuma',
        division: 'Marketing',
        courseId: 'crs-ai-02',
        courseTitle: 'Generative AI untuk Produktivitas Kerja',
        startTime: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        durationMinutes: 15,
        status: 'Sedang Belajar',
        date: '2026-10-31',
      },
      {
        id: 'sess-05',
        employeeId: 'EMP-016',
        employeeName: 'Mira Lestari',
        division: 'Finance',
        courseId: 'crs-neg-01',
        courseTitle: 'Dasar-Dasar Negosiasi',
        startTime: new Date(Date.now() - 22 * 60 * 1000).toISOString(),
        durationMinutes: 22,
        status: 'Sedang Belajar',
        date: '2026-10-31',
      },
      {
        id: 'sess-06',
        employeeId: 'EMP-002',
        employeeName: 'Sarah Wijaya',
        division: 'Human Resources',
        courseId: 'crs-ai-05',
        courseTitle: 'Responsible AI di Lingkungan Kerja',
        startTime: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
        endTime: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        durationMinutes: 90,
        status: 'Selesai',
        date: '2026-10-31',
      },
    ];
  });

  // IDPs
  const [idpList, setIdpList] = useState<IndividualDevelopmentPlan[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.IDP_LIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Active session ticker
  const currentUser = employees.find((e) => e.id === currentUserId) || employees[0];
  const activeCourseId = currentUser?.activeSession?.courseId || null;
  const [activeSessionDuration, setActiveSessionDuration] = useState<number>(
    currentUser?.activeSession?.currentDurationSeconds || 0
  );

  // Auto-dismiss notification after 4s
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
  }, [currentUserId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPANY_TARGET, JSON.stringify(companyTarget));
  }, [companyTarget]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(learningSessions));
  }, [learningSessions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.IDP_LIST, JSON.stringify(idpList));
  }, [idpList]);

  // Real-time ticking interval for active learning session
  useEffect(() => {
    if (!currentUser?.activeSession) {
      setActiveSessionDuration(0);
      return;
    }

    // Set initial duration
    setActiveSessionDuration(currentUser.activeSession.currentDurationSeconds);

    const interval = setInterval(() => {
      setActiveSessionDuration((prev) => {
        const next = prev + 1;
        // Every 30 seconds update state to persist
        if (next % 30 === 0) {
          setEmployees((prevEmps) =>
            prevEmps.map((emp) => {
              if (emp.id === currentUser.id && emp.activeSession) {
                return {
                  ...emp,
                  activeSession: {
                    ...emp.activeSession,
                    currentDurationSeconds: next,
                    lastTick: Date.now(),
                  },
                };
              }
              return emp;
            })
          );
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentUser?.id, currentUser?.activeSession?.courseId]);

  // Switch demo persona
  const setCurrentUserById = (empId: string) => {
    const target = employees.find((e) => e.id === empId);
    if (target) {
      setCurrentUserId(empId);
      setNotification({
        message: `Beralih ke akun ${target.name} (${target.role.toUpperCase()} - ${target.division})`,
        type: 'info',
      });
    }
  };

  // Helper: check and award achievements
  const evaluateAchievements = (emp: Employee, currentCoursesList: Course[]): Employee => {
    const earnedIds = new Set(emp.achievementsEarned.map((a) => a.achievementId));
    const newEarned = [...emp.achievementsEarned];
    let justAwardedTitle = '';

    // 1. Monthly Learner: monthly courses >= monthlyTargetCourses && monthlyHours >= monthlyTargetHours
    if (!earnedIds.has('monthly_learner')) {
      if (
        emp.completedCourseIds.length >= emp.monthlyTargetCourses &&
        emp.monthlyLearningHours >= emp.monthlyTargetHours
      ) {
        newEarned.push({
          achievementId: 'monthly_learner',
          dateEarned: new Date().toISOString().split('T')[0],
          notes: `Menyelesaikan ${emp.completedCourseIds.length} materi dan ${emp.monthlyLearningHours.toFixed(1)} jam belajar`,
        });
        justAwardedTitle = 'Monthly Learner';
      }
    }

    // 2. Consistent Learner: weekly learning >= 2.0 hrs or >= 4 completions
    if (!earnedIds.has('consistent_learner')) {
      if (emp.weeklyLearningHours >= 2.0 && emp.totalLearningHours >= 12.0) {
        newEarned.push({
          achievementId: 'consistent_learner',
          dateEarned: new Date().toISOString().split('T')[0],
          notes: 'Aktivitas belajar konsisten selama 4 minggu berturut-turut',
        });
        if (!justAwardedTitle) justAwardedTitle = 'Consistent Learner';
      }
    }

    // 3. Learning Champion: >= 15 hours total
    if (!earnedIds.has('learning_champion')) {
      if (emp.totalLearningHours >= 15.0) {
        newEarned.push({
          achievementId: 'learning_champion',
          dateEarned: new Date().toISOString().split('T')[0],
          notes: `Mencapai akumulasi ${emp.totalLearningHours.toFixed(1)} jam pembelajaran korporat`,
        });
        if (!justAwardedTitle) justAwardedTitle = 'Learning Champion';
      }
    }

    // 4. Skill Explorer: completed courses from >= 3 distinct competencies
    if (!earnedIds.has('skill_explorer')) {
      const completedCourses = currentCoursesList.filter((c) => emp.completedCourseIds.includes(c.id));
      const distinctCompetencies = new Set(completedCourses.map((c) => c.competency));
      if (distinctCompetencies.size >= 3) {
        newEarned.push({
          achievementId: 'skill_explorer',
          dateEarned: new Date().toISOString().split('T')[0],
          notes: `Menyelesaikan materi lintas ${distinctCompetencies.size} kompetensi berbeda`,
        });
        if (!justAwardedTitle) justAwardedTitle = 'Skill Explorer';
      }
    }

    if (justAwardedTitle) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    }

    return {
      ...emp,
      achievementsEarned: newEarned,
    };
  };

  // Start learning a course
  const startCourseSession = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const newActiveSession: ActiveSession = {
      courseId,
      startTime: new Date().toISOString(),
      currentDurationSeconds: 0,
      lastTick: Date.now(),
    };

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id === currentUser.id) {
          const inProgress = emp.inProgressCourseIds.includes(courseId)
            ? emp.inProgressCourseIds
            : [...emp.inProgressCourseIds, courseId];

          return {
            ...emp,
            inProgressCourseIds: inProgress,
            activeSession: newActiveSession,
            activityStatus: 'Sedang Belajar',
          };
        }
        return emp;
      })
    );

    // Add session record
    const newSessionRecord: LearningSessionRecord = {
      id: `sess-${Date.now()}`,
      employeeId: currentUser.id,
      employeeName: currentUser.name,
      division: currentUser.division,
      courseId,
      courseTitle: course.title,
      startTime: new Date().toISOString(),
      durationMinutes: 1,
      status: 'Sedang Belajar',
      date: new Date().toISOString().split('T')[0],
    };

    setLearningSessions((prev) => [newSessionRecord, ...prev]);

    setNotification({
      message: `Sesi belajar dimulai: "${course.title}". Waktu pembelajaran aktif berjalan!`,
      type: 'success',
    });
  };

  // Pause or Stop session
  const pauseOrStopCurrentSession = () => {
    if (!currentUser?.activeSession) return;
    const sessionCourse = courses.find((c) => c.id === currentUser.activeSession?.courseId);

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id === currentUser.id) {
          return {
            ...emp,
            activeSession: null,
            activityStatus: 'Tidak Aktif',
          };
        }
        return emp;
      })
    );

    setLearningSessions((prev) =>
      prev.map((s) => {
        if (s.employeeId === currentUser.id && s.status === 'Sedang Belajar') {
          return {
            ...s,
            endTime: new Date().toISOString(),
            status: 'Tidak Aktif',
          };
        }
        return s;
      })
    );

    setNotification({
      message: `Sesi materi "${sessionCourse?.title || 'Pembelajaran'}" dijeda. Progres Anda tersimpan.`,
      type: 'info',
    });
  };

  // Complete a course
  const completeCourseSession = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const addedHours = course.estimatedDurationHours || 2.0;

    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id === currentUser.id) {
          const completed = emp.completedCourseIds.includes(courseId)
            ? emp.completedCourseIds
            : [...emp.completedCourseIds, courseId];
          const inProgress = emp.inProgressCourseIds.filter((id) => id !== courseId);
          const totalHours = Math.round((emp.totalLearningHours + addedHours) * 10) / 10;
          const monthlyHours = Math.round((emp.monthlyLearningHours + addedHours) * 10) / 10;
          const weeklyHours = Math.round((emp.weeklyLearningHours + addedHours) * 10) / 10;

          const updatedEmp: Employee = {
            ...emp,
            completedCourseIds: completed,
            inProgressCourseIds: inProgress,
            totalLearningHours: totalHours,
            monthlyLearningHours: monthlyHours,
            weeklyLearningHours: weeklyHours,
            activeSession: null,
            activityStatus: 'Selesai',
          };

          return evaluateAchievements(updatedEmp, courses);
        }
        return emp;
      })
    );

    // Update learning session log
    setLearningSessions((prev) =>
      prev.map((s) => {
        if (s.employeeId === currentUser.id && s.courseId === courseId) {
          return {
            ...s,
            endTime: new Date().toISOString(),
            status: 'Selesai',
            durationMinutes: Math.round(addedHours * 60),
          };
        }
        return s;
      })
    );

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
      });
    } catch (e) {}

    setNotification({
      message: `Selamat! Anda berhasil menyelesaikan materi "${course.title}". +${addedHours} jam belajar ditambahkan!`,
      type: 'success',
    });
  };

  // Course management (HR)
  const addCourse = (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
    setNotification({
      message: `Materi baru "${newCourse.title}" berhasil ditambahkan ke katalog iLearn.`,
      type: 'success',
    });
  };

  const updateCourse = (courseId: string, updated: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, ...updated } : c))
    );
    setNotification({
      message: `Materi pembelajaran berhasil diperbarui.`,
      type: 'success',
    });
  };

  const deleteCourse = (courseId: string) => {
    const target = courses.find((c) => c.id === courseId);
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    setNotification({
      message: `Materi "${target?.title || courseId}" telah dihapus dari katalog.`,
      type: 'warning',
    });
  };

  // Employee management (HR)
  const addEmployee = (empData: Partial<Employee>) => {
    const newEmp: Employee = {
      id: `EMP-${String(employees.length + 1).padStart(3, '0')}`,
      name: empData.name || 'Karyawan Baru',
      email: empData.email || 'karyawan.baru@imelcorp.com',
      role: empData.role || 'employee',
      division: empData.division || 'Technology',
      jobTitle: empData.jobTitle || 'Associate Staff',
      avatarUrl:
        empData.avatarUrl ||
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
      joinDate: new Date().toISOString().split('T')[0],
      monthlyTargetCourses: companyTarget.targetCourses,
      monthlyTargetHours: companyTarget.targetHours,
      completedCourseIds: [],
      inProgressCourseIds: [],
      totalLearningHours: 0,
      monthlyLearningHours: 0,
      weeklyLearningHours: 0,
      achievementsEarned: [],
      activityStatus: 'Tidak Aktif',
      activeSession: null,
    };

    setEmployees((prev) => [...prev, newEmp]);
    setNotification({
      message: `Karyawan ${newEmp.name} (${newEmp.division}) berhasil ditambahkan ke sistem.`,
      type: 'success',
    });
  };

  const updateEmployee = (empId: string, updated: Partial<Employee>) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === empId ? { ...e, ...updated } : e))
    );
    setNotification({
      message: `Data karyawan berhasil diperbarui.`,
      type: 'success',
    });
  };

  // Company target update (HR)
  const updateCompanyTarget = (targetCourses: number, targetHours: number) => {
    const updated: MonthlyCompanyTarget = {
      targetCourses,
      targetHours,
      period: companyTarget.period,
      updatedBy: `${currentUser.name} (${currentUser.role.toUpperCase()})`,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setCompanyTarget(updated);

    // Apply to all employees' monthly targets
    setEmployees((prev) =>
      prev.map((e) => ({
        ...e,
        monthlyTargetCourses: targetCourses,
        monthlyTargetHours: targetHours,
      }))
    );

    setNotification({
      message: `Target pembelajaran bulanan korporat diperbarui: ${targetCourses} materi & ${targetHours} jam.`,
      type: 'success',
    });
  };

  // Save IDP
  const saveIDP = (idp: IndividualDevelopmentPlan) => {
    setIdpList((prev) => {
      const idx = prev.findIndex((item) => item.id === idp.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = idp;
        return copy;
      }
      return [idp, ...prev];
    });
    setNotification({
      message: 'Individual Development Plan (IDP) berhasil disimpan dan diperbarui!',
      type: 'success',
    });
  };

  // Reset to default mock data
  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEYS.EMPLOYEES);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.COMPANY_TARGET);
    localStorage.removeItem(STORAGE_KEYS.SESSIONS);
    localStorage.removeItem(STORAGE_KEYS.IDP_LIST);
    setEmployees(INITIAL_EMPLOYEES);
    setCourses(INITIAL_COURSES);
    setCompanyTarget(DEFAULT_COMPANY_TARGET);
    setCurrentUserId('EMP-001');
    setNotification({
      message: 'Seluruh data prototype berhasil direset ke kondisi awal.',
      type: 'info',
    });
  };

  // Computed metrics for divisions
  const getDivisionMetrics = (div?: Division) => {
    const list = div ? employees.filter((e) => e.division === div) : employees;
    const totalCount = list.length;
    const activeLearners = list.filter((e) => e.activityStatus === 'Sedang Belajar' || e.monthlyLearningHours > 0).length;
    const participationRate = totalCount > 0 ? Math.round((activeLearners / totalCount) * 100) : 0;
    const totalHours = Math.round(list.reduce((acc, curr) => acc + curr.totalLearningHours, 0) * 10) / 10;
    const totalMonthlyHours = Math.round(list.reduce((acc, curr) => acc + curr.monthlyLearningHours, 0) * 10) / 10;
    const avgHoursPerActive = activeLearners > 0 ? Math.round((totalMonthlyHours / activeLearners) * 10) / 10 : 0;
    const totalCoursesCompleted = list.reduce((acc, curr) => acc + curr.completedCourseIds.length, 0);
    const avgCoursesPerEmployee = totalCount > 0 ? Math.round((totalCoursesCompleted / totalCount) * 10) / 10 : 0;
    const metTargetCount = list.filter(
      (e) => e.completedCourseIds.length >= e.monthlyTargetCourses && e.monthlyLearningHours >= e.monthlyTargetHours
    ).length;
    const targetAchievementRate = totalCount > 0 ? Math.round((metTargetCount / totalCount) * 100) : 0;

    return {
      divisionName: div || 'Perusahaan',
      totalEmployees: totalCount,
      activeLearners,
      participationRate,
      totalHours,
      totalMonthlyHours,
      avgHoursPerActive,
      totalCoursesCompleted,
      avgCoursesPerEmployee,
      metTargetCount,
      targetAchievementRate,
    };
  };

  const getAllDivisionsMetrics = () => {
    const DIVISIONS: Division[] = [
      'Technology',
      'Human Resources',
      'Marketing',
      'Finance',
      'Operations',
      'Business Development',
      'Corporate Communication',
    ];

    return DIVISIONS.map((div) => getDivisionMetrics(div)).sort(
      (a, b) => b.participationRate - a.participationRate || b.totalMonthlyHours - a.totalMonthlyHours
    );
  };

  const getWeeklyTrendData = () => {
    // Dynamically calculate 4-week trend
    const activeCount = employees.filter((e) => e.monthlyLearningHours > 0).length;
    const currentWeekHours = Math.round(employees.reduce((acc, e) => acc + e.weeklyLearningHours, 0) * 10) / 10;

    return [
      { week: 'Minggu 1 (01-07 Okt)', sessions: 48, activeEmployees: 22, totalHours: 42.5 },
      { week: 'Minggu 2 (08-14 Okt)', sessions: 62, activeEmployees: 26, totalHours: 54.0 },
      { week: 'Minggu 3 (15-21 Okt)', sessions: 79, activeEmployees: 28, totalHours: 68.5 },
      { week: 'Minggu 4 (22-31 Okt)', sessions: Math.round(activeCount * 3.2), activeEmployees: activeCount, totalHours: currentWeekHours },
    ];
  };

  const getCourseById = (courseId: string) => courses.find((c) => c.id === courseId);
  const getEmployeeById = (empId: string) => employees.find((e) => e.id === empId);

  return (
    <AppContext.Provider
      value={{
        employees,
        courses,
        currentUser,
        companyTarget,
        learningSessions,
        idpList,
        activeCourseId,
        activeSessionDuration,
        notification,
        setNotification,
        setCurrentUserById,
        startCourseSession,
        completeCourseSession,
        pauseOrStopCurrentSession,
        addCourse,
        updateCourse,
        deleteCourse,
        addEmployee,
        updateEmployee,
        updateCompanyTarget,
        saveIDP,
        resetAllData,
        getDivisionMetrics,
        getAllDivisionsMetrics,
        getWeeklyTrendData,
        getCourseById,
        getEmployeeById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
