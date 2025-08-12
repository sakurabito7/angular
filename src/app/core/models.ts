export interface Quiz {
    id: string;          // UUID
    question: string;
    answer: string;
    author?: string;
    createdAt: string;   // ISO
  }
  
  export interface AnswerRecord {
    id: string;          // UUID
    quizId: string;
    question: string;
    yourAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    answeredAt: string;  // ISO
  }
  