import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../environment';
import { ApiResponse } from '../../../shared/interfaces/api.response';
import { ManufacturerResponse } from '../models/manufacturer.response';
import { MessageService } from 'primeng/api';
import { ErrorResponse } from '../../../shared/interfaces/error.response';

@Injectable({
  providedIn: 'root',
})
export class ManufacturersService {
  private readonly apiUrl = environment.apiUrl + '/manufacturers';
  private readonly http = inject(HttpClient);
  private readonly messageService = inject(MessageService);

  manufacturers = signal<ManufacturerResponse[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  getManufacturers(): void {
    this.loading.set(true);
    this.http.get<ApiResponse<ManufacturerResponse>>(this.apiUrl).subscribe({
      next: (res) => {
        this.manufacturers.set(res.results);
        console.log(this.manufacturers());
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        const errorResponse = err.error as ErrorResponse;
        this.messageService.add({ severity: 'error', summary: 'Error', detail: errorResponse.message });
        this.loading.set(false);
        this.error.set(errorResponse.message);
      },
    });
  }
}
