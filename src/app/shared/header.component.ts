import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <header class="header">
    <div class="brand">🧠 Quiz App</div>
    <nav class="menu">
      <a routerLink="/register" routerLinkActive="active">クイズ登録</a>
      <a routerLink="/play" routerLinkActive="active">クイズ出題</a>
    </nav>
  </header>
  `,
  styles: [`
    .header{
      display:flex; align-items:center; justify-content:space-between;
      padding:12px 20px; border-bottom:1px solid #e5e7eb; background:#fff;
      position:sticky; top:0; z-index:10;
    }
    .brand{ font-weight:700; }
    .menu{ display:flex; gap:16px; }
    .menu a{ text-decoration:none; color:#374151; padding:6px 10px; border-radius:8px; }
    .menu a.active, .menu a:hover{ background:#f3f4f6; }
  `]
})
export class HeaderComponent {}
