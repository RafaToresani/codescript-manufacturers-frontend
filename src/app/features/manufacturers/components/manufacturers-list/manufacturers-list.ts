import { Component, computed, inject, signal } from '@angular/core';
import { ManufacturersService } from '../../services/manufacturers.service';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../../shared/components/card.component';
import { PaginatorModule } from 'primeng/paginator';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner.component';

@Component({
  selector: 'app-manufacturers-list',
  imports: [CardModule, CommonModule, CardComponent, PaginatorModule, LoadingSpinnerComponent],
  templateUrl: './manufacturers-lists.html',
  styles: [`
  section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 70vw;
    gap: 1rem;
    @media (max-width: 1280px) {
      grid-template-columns: repeat(2, 1fr);
      width: 90vw;
    }
    @media (max-width: 480px) {
      grid-template-columns: repeat(1, 1fr);
      width: 90vw;
    }
  }
  `]
})
export class ManufacturersList {

  private readonly manufacturersService = inject(ManufacturersService);

  manufacturers = this.manufacturersService.manufacturers;
  loading = this.manufacturersService.loading;
  error = this.manufacturersService.error;

  currentPage = signal(0);
  rowsPerPage = signal(9);

  paginatedManufacturers = computed(() => {
    const start = this.currentPage() * this.rowsPerPage();
    const end = start + this.rowsPerPage();
    return this.manufacturers().slice(start, end);
  });

  ngOnInit(): void {
    this.manufacturersService.getManufacturers();
  }

  onPageChange(event: any): void {
    this.currentPage.set(event.page);
    this.rowsPerPage.set(event.rows);
  }
}
