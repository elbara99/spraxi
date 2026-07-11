export type LessonStatus =
  | 'uploading'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed';

export interface GrammarRule {
  id: string;
  title: string;
  explanation: string;
  position: number;
}

export interface VocabularyItem {
  id: string;
  german: string;
  arabic: string;
  english: string;
  position: number;
}

export interface TeacherNote {
  id: string;
  content: string;
  position: number;
}

export interface LessonResult {
  id: string;
  lessonId: string;
  title: string;
  summary: string;
  grammar: GrammarRule[];
  vocabulary: VocabularyItem[];
  teacherNotes: TeacherNote[];
  createdAt: string;
}

export interface Lesson {
  id: string;
  userId: string;
  status: LessonStatus;
  originalFilename: string;
  audioDurationSeconds: number | null;
  createdAt: string;
  updatedAt: string;
  result?: LessonResult;
}
