import { StudentProfile } from '../types';

const PROFILE_STORAGE_KEY = 'afrika_geo_student_profile_v1';
const THEME_STORAGE_KEY = 'afrika_geo_theme_v1';

export const DEFAULT_PROFILE: StudentProfile = {
  name: '7-sinf o‘quvchisi',
  gradeClass: '7-"A" sinf',
  school: 'Umumta’lim maktabi',
  completedTopics: [],
  bookmarkedTopics: [],
  lastTopicId: 1,
  miniTestsPassed: [],
  testHistory: [],
  gameScores: {
    findCountryBest: 0,
    capitalQuizBest: 0,
    riversFinderBest: 0,
    desertsQuizBest: 0,
    zoneSortingBest: 0,
    geoTriviaBest: 0,
  },
  totalPoints: 0,
};

export function loadStudentProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      gameScores: {
        ...DEFAULT_PROFILE.gameScores,
        ...(parsed.gameScores ?? {}),
      },
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
      bookmarkedTopics: Array.isArray(parsed.bookmarkedTopics) ? parsed.bookmarkedTopics : [],
      miniTestsPassed: Array.isArray(parsed.miniTestsPassed) ? parsed.miniTestsPassed : [],
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : [],
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveStudentProfile(profile: StudentProfile): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function loadThemePreference(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota errors safely
  }
}
