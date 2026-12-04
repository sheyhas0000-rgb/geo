export type AppSection =
  | 'home'
  | 'topics'
  | 'map'
  | 'tests'
  | 'games'
  | 'encyclopedia'
  | 'glossary'
  | 'profile'
  | 'teacher';

export interface TopicTerm {
  term: string;
  definition: string;
}

export interface TopicMiniQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface TopicSectionBlock {
  heading: string;
  paragraphs: string[];
  keyPoints?: string[];
}

export interface Topic {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  readTimeMinutes: number;
  image?: string;
  imageCaption?: string;
  diagramType:
    | 'extreme-points'
    | 'explorers-timeline'
    | 'geology-minerals'
    | 'relief-profile'
    | 'climate-symmetry'
    | 'rivers-comparison'
    | 'natural-zones'
    | 'biosphere-layers'
    | 'demographics'
    | 'ecology-balance';
  sections: TopicSectionBlock[];
  terms: TopicTerm[];
  facts: string[];
  summary: string;
  miniTest: TopicMiniQuestion[];
}

export type AfricaRegion =
  | 'Shimoliy Afrika'
  | 'G‘arbiy Afrika'
  | 'Markaziy Afrika'
  | 'Sharqiy Afrika'
  | 'Janubiy Afrika';

export interface AfricanCountry {
  isoNumeric: string;
  nameUz: string;
  nameEn: string;
  capitalUz: string;
  region: AfricaRegion;
  areaKm2: number;
  populationMln: number;
  locationDesc: string;
  funFact: string;
  coords: [number, number]; // [lon, lat] capital or center
}

export interface MapGeographicFeature {
  id: string;
  type: 'river' | 'lake' | 'mountain' | 'desert';
  nameUz: string;
  subtitle: string;
  coords: [number, number]; // label / marker [lon, lat]
  pathCoords?: [number, number][]; // for rivers
  radiusKm?: number;
  metrics: { label: string; value: string }[];
  description: string;
}

export type TestDifficulty = 'oson' | 'orta' | 'qiyin';

export interface TestQuestion {
  id: number;
  difficulty: TestDifficulty;
  topicId: number;
  topicTitle: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface EncyclopediaItem {
  id: string;
  title: string;
  category: 'Cho‘llar' | 'Daryo va sharsharalar' | 'Ko‘llar' | 'Tog‘lar' | 'Orol va qo‘riqxonalar' | 'Hayvonot dunyosi';
  subtitle: string;
  image?: string;
  visualTheme: 'sand' | 'water' | 'forest' | 'mountain' | 'savanna';
  coords: [number, number];
  countryIds?: string[];
  specs: { label: string; value: string }[];
  description: string[];
  funFact: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'Geografik o‘rin va relyef' | 'Iqlim va suvlar' | 'Tabiat va ekologiya' | 'Aholi va xo‘jalik';
  definition: string;
  example: string;
}

export interface TestAttemptRecord {
  id: string;
  dateIso: string;
  difficulty: TestDifficulty | 'aralash';
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  grade: number;
  durationSec: number;
}

export interface GameScores {
  findCountryBest: number;
  capitalQuizBest: number;
  riversFinderBest: number;
  desertsQuizBest: number;
  zoneSortingBest: number;
  geoTriviaBest: number;
}

export interface StudentProfile {
  name: string;
  gradeClass: string;
  school: string;
  completedTopics: number[];
  bookmarkedTopics: number[];
  lastTopicId: number | null;
  miniTestsPassed: number[];
  testHistory: TestAttemptRecord[];
  gameScores: GameScores;
  totalPoints: number;
}
