import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer class="footer">
    <small>© {{year}} Sakura Company</small>
  </footer>
  `,
  styles: [`
    .footer{
      margin-top:auto; padding:12px 20px; border-top:1px solid #e5e7eb; color:#6b7280;
      background:#fff;
    }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}
