import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizService } from '../../core/quiz.service';
import { Quiz } from '../../core/models';

@Component({
  standalone: true,
  selector: 'app-play-page',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="two-col">
    <!-- 左：解答履歴 -->
    <section class="left">
      <div class="section-title">解答履歴</div>
      <div class="list" *ngIf="history.length; else nohist">
        <div class="rec" *ngFor="let r of history">
          <div class="row1">
            <span class="badge" [class.ok]="r.isCorrect" [class.ng]="!r.isCorrect">
              {{ r.isCorrect ? '正解' : '不正解' }}
            </span>
            <span class="time">{{ r.answeredAt | date:'yyyy/MM/dd HH:mm' }}</span>
          </div>
          <div class="q">{{ r.question }}</div>
          <div class="a">あなた: {{ r.yourAnswer }}</div>
          <div class="a">正解: {{ r.correctAnswer }}</div>
        </div>
      </div>
      <ng-template #nohist><div class="muted">まだ履歴がありません。</div></ng-template>
    </section>

    <!-- 右：出題 -->
    <section class="right">
      <div class="section-title">出題</div>

      <div *ngIf="current; else empty">
        <div class="card">
          <div class="q">{{ current.question }}</div>
          <form (ngSubmit)="submit()" #f="ngForm" class="form">
            <input [(ngModel)]="yourAnswer" name="yourAnswer" required placeholder="解答を入力"/>
            <div class="actions">
              <button type="submit" [disabled]="!f.form.valid">回答</button>
              <button type="button" class="ghost" (click)="next()">スキップ／次の問題</button>
            </div>
          </form>
          <div *ngIf="feedback" class="feedback" [class.ok]="feedback==='ok'" [class.ng]="feedback==='ng'">
            {{ feedback === 'ok' ? '正解！' : '残念、不正解。' }}
          </div>
        </div>
      </div>

      <ng-template #empty>
        <div class="muted">出題できるクイズがありません。まず「クイズ登録」で作成してください。</div>
      </ng-template>
    </section>
  </div>
  `,
  styles: [`
    .two-col{ display:grid; grid-template-columns: 1fr 1.6fr; gap:16px; align-items:start; }
    .left, .right{ background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:16px; }
    @media (max-width: 960px){ .two-col{ grid-template-columns: 1fr; } }

    .rec{ border:1px solid #e5e7eb; border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px; }
    .row1{ display:flex; align-items:center; gap:8px; }
    .badge{ font-size:12px; padding:2px 8px; border-radius:9999px; border:1px solid #e5e7eb; }
    .badge.ok{ background:#e0f2fe; border-color:#bae6fd; }
    .badge.ng{ background:#fee2e2; border-color:#fecaca; }
    .time{ color:#6b7280; font-size:12px; }
    .q{ font-weight:600; }
    .a{ color:#374151; font-size:14px; }

    .card{ display:flex; flex-direction:column; gap:12px; }
    .form{ display:flex; gap:8px; align-items:center; }
    input{ flex:1; padding:8px; border:1px solid #d1d5db; border-radius:8px; }
    .actions{ display:flex; gap:8px; }
    button{ padding:8px 12px; border-radius:8px; border:1px solid #e5e7eb; }
    .ghost{ background:#fff; }

    .feedback{ margin-top:6px; font-weight:600; }
    .feedback.ok{ color:#0284c7; }
    .feedback.ng{ color:#b91c1c; }

    .muted{ color:#6b7280; }
  `]
})
export class PlayPageComponent {
  // history も getter にして初期化順の問題を回避
  get history() {
    return this.quizService.history();
  }

  current?: Quiz;
  yourAnswer = '';
  feedback: 'ok' | 'ng' | '' = '';

  constructor(private quizService: QuizService){
    this.next();
  }

  submit(){
    if (!this.current) return;
    const isCorrect = this.normalize(this.yourAnswer) === this.normalize(this.current.answer);
    this.quizService.recordAnswer({
      quizId: this.current.id,
      question: this.current.question,
      yourAnswer: this.yourAnswer,
      correctAnswer: this.current.answer,
      isCorrect,
    });
    this.feedback = isCorrect ? 'ok' : 'ng';
  }

  next(){
    this.current = this.quizService.getRandomQuiz();
    this.yourAnswer = '';
    this.feedback = '';
  }

  private normalize(s: string){
    return (s ?? '').trim().replace(/\s+/g, '').toLowerCase();
  }
}
