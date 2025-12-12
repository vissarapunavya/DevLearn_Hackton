
export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown content
  initialCode: string;
  language: string;
  hints?: string[]; // Array of hints for the student
  solution?: string; // The correct code solution
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  modules: Module[];
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface User {
  name: string;
  email: string;
  password?: string; // Optional for security when passing around app
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LEARNING = 'LEARNING',
  LIBRARY = 'LIBRARY',
}
