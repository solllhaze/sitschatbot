import type { QuickActionItem } from '../types/chatbot';

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'qa-membership',
    category: 'membership',
    title: 'Membership',
    shortDescription: 'Registration, membership fees, and requirements',
    promptQuestion: 'How do I become a SITS member?',
    subtopics: [
      { label: 'Registration', question: 'How do I become a SITS member?' },
      { label: 'Membership fees', question: 'What are the membership fees?' },
      { label: 'Requirements', question: 'What are the membership requirements?' },
    ],
  },
  {
    id: 'qa-activities',
    category: 'activities',
    title: 'Activities',
    shortDescription: 'Upcoming events, schedules, and participation guidelines',
    promptQuestion: 'What activities are coming up?',
    subtopics: [
      { label: 'Upcoming events', question: 'What activities are coming up?' },
      { label: 'Event schedules', question: 'When are the upcoming SITS event schedules?' },
      { label: 'Participation guidelines', question: 'How can I participate in SITS activities?' },
    ],
  },
  {
    id: 'qa-clearance',
    category: 'clearance',
    title: 'Clearance',
    shortDescription: 'Clearance requirements, attendance points, and payment options',
    promptQuestion: 'How does the clearance process work?',
    subtopics: [
      { label: 'Clearance requirements', question: 'How does the clearance process work?' },
      { label: 'Attendance points', question: 'How do attendance points affect clearance?' },
      { label: 'Sanctions and payment options', question: 'What are the clearance payment options?' },
    ],
  },
  {
    id: 'qa-organization',
    category: 'organization',
    title: 'Organization',
    shortDescription: 'About SITS, officers, committees, and contact information',
    promptQuestion: 'Who are the current SITS officers?',
    subtopics: [
      { label: 'About SITS', question: 'Tell me about SITS.' },
      { label: 'Officers', question: 'Who are the current SITS officers?' },
      { label: 'Committees', question: 'What are the SITS committees?' },
      { label: 'Contact information', question: 'How can I contact SITS?' },
    ],
  },
];

export const DEFAULT_SUGGESTED_QUESTIONS: string[] = [
  'How do I become a SITS member?',
  'What are the membership fees?',
  'What activities are coming up?',
  'How does the clearance process work?',
  'Who are the current SITS officers?',
];
