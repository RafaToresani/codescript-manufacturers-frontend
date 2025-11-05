import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule],
  template: `
  <router-outlet></router-outlet>
  `,
})
export class App {
  protected readonly title = signal('codescript-manufacturers-frontend');
}
