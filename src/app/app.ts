import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, ToastModule],
  template: `
  <p-toast />
  <router-outlet></router-outlet>
  `,
})
export class App {
  protected readonly title = signal('codescript-manufacturers-frontend');
}
