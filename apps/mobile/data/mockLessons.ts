import type { Lesson, LessonResult } from '@/types/lesson';

export const mockLessonResult: LessonResult = {
  id: 'result-001',
  lessonId: 'lesson-001',
  title: 'Perfekt mit haben und sein',
  summary:
    'Das Perfekt ist eine Vergangenheitsform im Deutschen. Es wird mit einem Hilfsverb (haben oder sein) und dem Partizip II gebildet. In diesem Unterricht haben wir gelernt, wann man "haben" und wann man "sein" benutzt. In der Regel verwendet man "sein" mit Verben der Bewegung (gehen, fahren, fliegen) und Verben der Zustandsveränderung (aufwachen, einschlafen). Alle anderen Verben benutzen meistens "haben".',
  grammar: [
    {
      id: 'g-001',
      title: 'Perfekt mit "haben"',
      explanation:
        'Die meisten Verben bilden das Perfekt mit "haben". Das Schema ist: Subjekt + haben (konjugiert) + Partizip II.\n\nBeispiele:\n• Ich habe das Buch gelesen.\n• Er hat gestern gearbeitet.\n• Wir haben Deutsch gelernt.',
      position: 0,
    },
    {
      id: 'g-002',
      title: 'Perfekt mit "sein"',
      explanation:
        'Bewegungsverben und Zustandsänderungen bilden das Perfekt mit "sein". Wichtige Verben: gehen, kommen, fahren, fliegen, laufen, aufwachen, einschlafen, werden.\n\nBeispiele:\n• Ich bin nach Hause gegangen.\n• Sie ist früh aufgewacht.\n• Das Kind ist eingeschlafen.',
      position: 1,
    },
    {
      id: 'g-003',
      title: 'Partizip II bilden',
      explanation:
        'Regelmäßige Verben: ge- + Verbstamm + -t\n  lernen → gelernt\n  kaufen → gekauft\n\nUnregelmäßige Verben: ge- + Verbstamm + -en (oft mit Vokalwechsel)\n  gehen → gegangen\n  schreiben → geschrieben',
      position: 2,
    },
  ],
  vocabulary: [
    { id: 'v-001', german: 'besuchen', arabic: 'يزور', english: 'to visit', position: 0 },
    { id: 'v-002', german: 'aufwachen', arabic: 'يستيقظ', english: 'to wake up', position: 1 },
    { id: 'v-003', german: 'einschlafen', arabic: 'ينام / يغفو', english: 'to fall asleep', position: 2 },
    { id: 'v-004', german: 'das Partizip', arabic: 'اسم المفعول / الصفة الفعلية', english: 'the participle', position: 3 },
    { id: 'v-005', german: 'die Zustandsveränderung', arabic: 'تغيير الحالة', english: 'change of state', position: 4 },
    { id: 'v-006', german: 'das Hilfsverb', arabic: 'الفعل المساعد', english: 'the auxiliary verb', position: 5 },
  ],
  teacherNotes: [
    {
      id: 'n-001',
      content: 'Merkt euch: "sein" = Bewegung oder Zustandsänderung. Eselsbrücke: Wenn du den Ort wechselst oder deinen Zustand änderst, nimmst du "sein".',
      position: 0,
    },
    {
      id: 'n-002',
      content: '"Bleiben" (to stay) benutzt auch "sein", obwohl es keine Bewegung ausdrückt – Ausnahme!',
      position: 1,
    },
    {
      id: 'n-003',
      content: 'Nächste Stunde: Genitiv und Possessivpronomen im Perfekt. Bitte die Vokabeln von heute wiederholen.',
      position: 2,
    },
  ],
  createdAt: new Date('2026-07-10T10:00:00Z').toISOString(),
};

export const mockLessons: Lesson[] = [
  {
    id: 'lesson-001',
    userId: 'user-001',
    status: 'completed',
    originalFilename: 'German_A2_Stunde_12.mp3',
    audioDurationSeconds: 4980,
    createdAt: new Date('2026-07-10T09:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-10T10:00:00Z').toISOString(),
    result: mockLessonResult,
  },
  {
    id: 'lesson-002',
    userId: 'user-001',
    status: 'completed',
    originalFilename: 'German_A2_Stunde_11.mp3',
    audioDurationSeconds: 3600,
    createdAt: new Date('2026-07-08T09:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-08T10:00:00Z').toISOString(),
    result: {
      id: 'result-002',
      lessonId: 'lesson-002',
      title: 'Wechselpräpositionen',
      summary:
        'Wechselpräpositionen sind Präpositionen, die je nach Kontext den Dativ oder den Akkusativ verlangen. Mit dem Akkusativ beschreiben sie eine Richtung oder Bewegung zu einem Ziel. Mit dem Dativ beschreiben sie einen Ort oder Zustand.',
      grammar: [],
      vocabulary: [],
      teacherNotes: [],
      createdAt: new Date('2026-07-08T10:00:00Z').toISOString(),
    },
  },
  {
    id: 'lesson-003',
    userId: 'user-001',
    status: 'completed',
    originalFilename: 'German_A2_Stunde_10.mp3',
    audioDurationSeconds: 5400,
    createdAt: new Date('2026-07-05T09:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-05T10:30:00Z').toISOString(),
    result: {
      id: 'result-003',
      lessonId: 'lesson-003',
      title: 'Modalverben im Präteritum',
      summary: 'Die Modalverben können, müssen, dürfen, sollen, wollen und mögen im Präteritum.',
      grammar: [],
      vocabulary: [],
      teacherNotes: [],
      createdAt: new Date('2026-07-05T10:30:00Z').toISOString(),
    },
  },
];

export const mockUploadFile = {
  name: 'German_A2_Lesson_06.mp3',
  durationMinutes: 83,
  sizeLabel: '148 MB',
};
