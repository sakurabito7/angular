import { Injectable, signal, computed } from '@angular/core';
import { AnswerRecord, Quiz } from './models';

function uuid() {
  return crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now();
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  // メモリ保持（Signalベース）
  private _quizzes = signal<Quiz[]>([]);
  private _history = signal<AnswerRecord[]>([]);

  quizzes = computed(() => this._quizzes());
  history = computed(() => this._history());

  addQuiz(input: Omit<Quiz, 'id' | 'createdAt'>) {
    const q: Quiz = { ...input, id: uuid(), createdAt: new Date().toISOString() };
    this._quizzes.update(list => [q, ...list]);
  }

  removeQuiz(id: string) {
    this._quizzes.update(list => list.filter(q => q.id !== id));
  }

  clearAll() {
    this._quizzes.set([]);
    this._history.set([]);
  }

  // 出題用
  getRandomQuiz(): Quiz | undefined {
    const arr = this._quizzes();
    if (arr.length === 0) return undefined;
    const i = Math.floor(Math.random() * arr.length);
    return arr[i];
  }

  // 回答記録
  recordAnswer(entry: Omit<AnswerRecord, 'id' | 'answeredAt'>) {
    const rec: AnswerRecord = { ...entry, id: uuid(), answeredAt: new Date().toISOString() };
    this._history.update(list => [rec, ...list]);
  }
}
