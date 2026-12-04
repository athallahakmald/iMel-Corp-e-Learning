import { AchievementItem } from '../types';

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'monthly_learner',
    title: 'Monthly Learner',
    code: 'ACH-ML',
    badgeName: 'Monthly Target Master',
    icon: 'CheckCircle2',
    color: '#16A36A',
    description: 'Diberikan ketika karyawan berhasil menyelesaikan target pembelajaran bulanan (minimal target materi dan jam belajar terpenuhi).',
    criteria: 'Menyelesaikan minimal 4 materi pelatihan dan mencapai minimal 8 jam belajar dalam bulan berjalan.',
  },
  {
    id: 'consistent_learner',
    title: 'Consistent Learner',
    code: 'ACH-CL',
    badgeName: 'Streak Champion',
    icon: 'Flame',
    color: '#F0A43A',
    description: 'Diberikan ketika karyawan memenuhi target aktivitas pembelajaran mingguan selama empat minggu berturut-turut tanpa jeda.',
    criteria: 'Mencatat aktivitas sesi pembelajaran valid minimal 1.5 jam setiap minggu selama 4 minggu beruntun.',
  },
  {
    id: 'learning_champion',
    title: 'Learning Champion',
    code: 'ACH-LC',
    badgeName: 'Corporate Top Learner',
    icon: 'Award',
    color: '#246BCE',
    description: 'Diberikan kepada karyawan dengan pencapaian jam belajar atau materi tertinggi dalam periode berjalan.',
    criteria: 'Mencapai total jam belajar di atas 15 jam dan memimpin perolehan kompetensi di divisinya.',
  },
  {
    id: 'skill_explorer',
    title: 'Skill Explorer',
    code: 'ACH-SE',
    badgeName: 'Multi-Competence Explorer',
    icon: 'Compass',
    color: '#35B6C9',
    description: 'Diberikan ketika karyawan berhasil menyelesaikan materi dari minimal tiga kompetensi yang berbeda.',
    criteria: 'Menyelesaikan tuntas materi dari sekurang-kurangnya 3 kompetensi (misal: AI, Data Analytics, dan Time Management).',
  },
];
