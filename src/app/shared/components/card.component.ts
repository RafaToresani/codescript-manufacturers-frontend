import { Component, Input, TemplateRef } from '@angular/core';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, CardModule],
  template: `
    <p-card
      [header]="header"
      [subheader]="subheader"
      [style]="{ width: width }"
    >
      <ng-container
        *ngIf="contentTemplate; else defaultContent"
        [ngTemplateOutlet]="contentTemplate"
        [ngTemplateOutletContext]="{ $implicit: data }"
      ></ng-container>

      <ng-template #defaultContent>
        <pre>{{ data | json }}</pre>
      </ng-template>
    </p-card>
  `,
})
export class CardComponent<T> {
  @Input() data!: T;
  @Input() header?: string;
  @Input() subheader?: string;
  @Input() width: string = '100%';
  @Input() contentTemplate?: TemplateRef<unknown>;
}
