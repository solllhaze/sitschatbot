export type NavTab = 'home' | 'chat' | 'explore' | 'profile';

export type CampusName = 'Digos Main Campus' | 'Sta. Cruz Campus' | 'Sulop Campus';

export type ProgramCode = 'BSIT' | 'DIT' | 'ACT';

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  followUpQuestions?: string[];
  isError?: boolean;
}

export interface QuickActionItem {
  id: string;
  category: 'membership' | 'activities' | 'clearance' | 'organization';
  title: string;
  shortDescription: string;
  promptQuestion: string;
  subtopics: {
    label: string;
    question: string;
  }[];
}

export interface StudentProfile {
  campus: CampusName;
  program: ProgramCode;
  yearLevel: string;
  membershipStatus: 'Regular Member' | 'Prospective Member' | 'Officer';
}

export interface ChatbotRequestPayload {
  message: string;
  history: ChatMessageItem[];
  studentProfile?: StudentProfile;
  sessionId: string;
}

export interface ChatbotResponsePayload {
  text: string;
  followUpQuestions?: string[];
}

export interface ChatbotEngine {
  sendMessage(payload: ChatbotRequestPayload): Promise<ChatbotResponsePayload>;
  resetSession(sessionId: string): Promise<void>;
}
