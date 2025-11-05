import { Component } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule, ProgressSpinnerModule],
  template: `
    <div class="spinner-container">
      <p-progressSpinner strokeWidth="4" class="custom-spinner"></p-progressSpinner>
      <p><ng-content></ng-content></p>
    </div>
  `,
  styles: [`
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 40vh;
      gap: 1rem;
    }

    .custom-spinner {
      width: 3rem;
      height: 3rem;
    }
  `]
})
export class LoadingSpinnerComponent {}
