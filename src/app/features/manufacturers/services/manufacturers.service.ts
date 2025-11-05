import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../environment';
import { ApiResponse } from '../../../shared/interfaces/api.response';
import { ManufacturerResponse } from '../models/manufacturer.response';

@Injectable({
  providedIn: 'root',
})
export class ManufacturersService {
  private readonly apiUrl = environment.apiUrl + '/manufacturers';
  private readonly http = inject(HttpClient);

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
      error: (err) => {
        this.error.set(err.message || 'Error al cargar manufacturers');
        this.loading.set(false);
      },
    });
  }
}
