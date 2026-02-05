
export enum Role {
  USER = 'Regular User',
  ADMIN = 'Admin User',
}

export enum Team {
  MONITORING = 'Monitoring',
  DEFENSE = 'Defense',
  CONTENT = 'Content',
}

export enum Module {
  UAT = 'UAT',
  MONITORING = 'Monitoring',
}

export interface User {
  id: string;
  email: string;
  username: string;
  password?: string; // Should not be sent to client in real app
  lastName: string;
  firstName: string;
  middleInitial?: string;
  address: string;
  birthday: string; // YYYY-MM-DD
  team: Team;
  role: Role;
  profilePhotoUrl: string;
}

export enum QuestionType {
  TEXT = 'text',
  SCREENSHOT = 'screenshot',
  URL = 'url',
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  points: number;
  module: Module;
}

export interface Answer {
  questionId: string;
  value: string | File; // File for screenshot uploads
}

export interface Submission {
  id: string;
  userId: string;
  timestamp: string; // ISO 8601
  answers: Answer[];
  totalPoints: number;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    recipientId: string; // or 'group' for group messages
    content: string;
    timestamp: string;
}
