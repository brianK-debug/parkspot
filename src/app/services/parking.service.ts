import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parking } from '../models/parking.model';

@Injectable({
  providedIn: 'root'
})
export class ParkingService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/parking';

  locations = signal(0);
  freeSpaces = signal(0);
  occupiedSpaces = signal(0);
  
  parkingList = signal<any[]>([]);
  filteredParking = signal<any[]>([]);

  loadParkingList(): void {
    this.getAll().subscribe({
      next: (data: any) => {
        console.log('Service loaded:', data?.length, 'items');
        this.parkingList.set(data || []);
        this.filteredParking.set(data || []);
      },
      error: (err) => console.error('Error loading parking data', err)
    });
  }

  loadDashboardData(): void {
    this.getAll().subscribe({
      next: (data: any) => {
        if (data && data.length > 0) {
          this.locations.set(data.length);
          this.freeSpaces.set(data.reduce((sum: number, p: any) => sum + (p.occupancy?.total?.free || 0), 0));
          this.occupiedSpaces.set(data.reduce((sum: number, p: any) => sum + (p.occupancy?.total?.occupied || 0), 0));
        }
      },
      error: (err) => console.error('Error loading dashboard data', err)
    });
  }

  getAll(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getById(id: number | string): Observable<Parking> {
    return this.http.get<Parking>(`${this.apiUrl}/${id}`);
  }

  create(parking: Parking): Observable<Parking> {
    return this.http.post<Parking>(this.apiUrl, parking);
  }

  update(id: number | string, parking: Parking): Observable<Parking> {
    return this.http.put<Parking>(`${this.apiUrl}/${id}`, parking);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}