import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuizService } from '../../core/quiz.service';

@Component({
  standalone: true,
  selector: 'app-register-page',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="two-col">
    <!-- 左：登録済クイズ一覧 -->
    <section class="left">
      <div class="section-title">登録済クイズ</div>
      <div class="list" *ngIf="quizzes.length; else empty">
        <div class="item" *ngFor="let q of quizzes">
          <div class="qline">
            <span class="qtext">{{q.question}}</span>
          </div>
          <div class="meta">答え: {{q.answer}} / 作成者: {{q.author || '—'}}</div>
          <button class="danger" (click)="remove(q.id)">削除</button>
        </div>
      </div>
      <ng-template #empty>
        <div class="muted">まだクイズがありません。</div>
      </ng-template>
      <button class="ghost" (click)="clearAll()" [disabled]="!quizzes.length">全消去</button>
    </section>

    <!-- 右：登録フォーム -->
    <section class="right">
      <div class="section-title">クイズ登録</div>
      <form (ngSubmit)="add()" #f="ngForm" class="form">
        <label>問題文
          <textarea [(ngModel)]="form.question" name="question" required rows="4" placeholder="例）富士山の標高は？"></textarea>
        </label>
        <label>正答
          <input [(ngModel)]="form.answer" name="answer" required placeholder="例）3776m">
        </label>
        <label>作成者（任意）
          <input [(ngModel)]="form.author" name="author" placeholder="例）Ken">
        </label>
        <div class="actions">
          <button type="submit" [disabled]="!f.form.valid">追加</button>
          <button type="button" class="ghost" (click)="reset()">クリア</button>
        </div>
      </form>
    </section>
  </div>
  `,
  styles: [`
    .two-col{ display:grid; grid-template-columns: 1fr 1.6fr; gap:16px; align-items:start; }
    .left, .right{ background:#fff; border:1px solid #e5e7eb; border-radius:12px; padding:16px; }
    @media (max-width: 960px){ .two-col{ grid-template-columns: 1fr; } }

    .item{ border:1px solid #e5e7eb; border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:6px; }
    .qline{ display:flex; gap:8px; align-items:center; }
    .qid{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color:#6b7280; }
    .qtext{ font-weight:600; }
    .meta{ color:#6b7280; font-size:12px; }
    .danger{ background:#fee2e2; border:1px solid #fecaca; padding:6px 10px; border-radius:8px; }
    .ghost{ background:#fff; border:1px solid #e5e7eb; padding:6px 10px; border-radius:8px; margin-top:8px; }
    .muted{ color:#6b7280; }

    .form{ display:flex; flex-direction:column; gap:12px; }
    textarea, input{ width:100%; padding:8px; border:1px solid #d1d5db; border-radius:8px; }
    .actions{ display:flex; gap:8px; }
    button{ padding:8px 12px; border-radius:8px; border:1px solid #e5e7eb; }
  `]
})
export class RegisterPageComponent {
  // quizzes は getter にして、DI 後（= コンストラクタ実行後）にアクセスされるようにする
  get quizzes() {
    return this.quizService.quizzes();
  }

  form = {
    question: '',
    answer: '',
    author: ''
  };

  constructor(private quizService: QuizService){}

  add(){
    const { question, answer, author } = this.form;
    this.quizService.addQuiz({
      question: question.trim(),
      answer: answer.trim(),
      author: author.trim() || undefined
    });
    this.reset();
  }

  remove(id: string){
    this.quizService.removeQuiz(id);
  }

  clearAll(){
    this.quizService.clearAll();
  }

  reset(){ this.form = { question: '', answer: '', author: '' }; }
}
