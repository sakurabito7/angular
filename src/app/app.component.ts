import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header.component';
import { FooterComponent } from './shared/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main class="main">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    :host{ display:flex; min-height:100dvh; flex-direction:column; background:#f9fafb; }
    .main{ width:min(1200px, 100%); margin:16px auto; padding:0 16px; flex:1; }
  `]
})
export class AppComponent {}
