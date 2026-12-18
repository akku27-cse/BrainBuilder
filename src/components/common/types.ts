export interface Quiz {
  statement: string;
  answer: string;
  distractors: string[];
}

export interface TopicData {
  section?: string;
  icon: string;
  description: string;
  syntax: string;
  example: string;
  output: string;
  explanation: string;
  notes: string;
  question: string;
  challenge: string;
  prediction: string;
  quiz: Quiz;
  difficulty: string;
}

export interface PracticeProblem {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  category: string;
  solution: string;
  explanation: string;
  kind?: string;
  starter?: string;
  expected?: string;
  quiz?: Quiz;
  topic?: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface InterviewQuestion {
  id: number;
  question: string;
  answer: string;
  difficulty: Difficulty;
  topic?: string;
  kind?: 'Concept' | 'Predict';
  code?: string;
  output?: string;
}
