import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ParkingService } from '../../services/parking.service';

@Component({
  selector: 'app-parking-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4">Parking List</h2>
      
      <div class="row mb-3">
        <div class="col-md-4">
          <input type="text" class="form-control" placeholder="Search by name..." [(ngModel)]="searchTerm" (keyup)="filterParking()">
        </div>
        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="statusFilter" (change)="filterParking()">
            <option value="">All Status</option>
            <option value="Opened">Opened</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="typeFilter" (change)="filterParking()">
            <option value="">All Types</option>
            <option value="OnStreet">OnStreet</option>
            <option value="OffStreet">OffStreet</option>
          </select>
        </div>
        <div class="col-md-2">
          <button class="btn btn-secondary" (click)="clearFilters()">Clear</button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-striped table-hover">
          <thead class="table-dark">
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Free Spaces</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (item of items(); track item.id || $index) {
              <tr>
                <td>{{ item.name }}</td>
                <td>{{ item.type }}</td>
                <td>
                  <span [class]="item.status === 'Opened' ? 'badge bg-success' : 'badge bg-danger'">
                    {{ item.status }}
                  </span>
                </td>
                <td>{{ item.occupancy?.total?.free || 0 }}</td>
                <td>
                  <a [routerLink]="['/parking', item.id]" class="btn btn-sm btn-info me-1">View</a>
                  @if (isLoggedIn()) {
                    <a [routerLink]="['/edit', item.id]" class="btn btn-sm btn-warning me-1">Edit</a>
                    <button class="btn btn-sm btn-danger" (click)="deleteParking(item.id)">Delete</button>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class ParkingListComponent implements OnInit {
  private parkingService = inject(ParkingService);
  
  searchTerm = '';
  statusFilter = '';
  typeFilter = '';
  
  items = this.parkingService.filteredParking;

  ngOnInit(): void {
    this.parkingService.loadParkingList();
  }

  filterParking(): void {
    const allData = this.parkingService.parkingList() || [];
    const filtered = allData.filter((p: any) => {
      const matchesSearch = !this.searchTerm || (p.name && p.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
      const matchesStatus = !this.statusFilter || p.status === this.statusFilter;
      const matchesType = !this.typeFilter || p.type === this.typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
    this.parkingService.filteredParking.set(filtered);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.typeFilter = '';
    this.parkingService.filteredParking.set(this.parkingService.parkingList() || []);
  }

  deleteParking(id: number): void {
    if (confirm('Are you sure you want to delete this parking?')) {
      this.parkingService.delete(id).subscribe({
        next: () => {
          this.parkingService.loadParkingList();
        },
        error: (err) => console.error('Error deleting parking', err)
      });
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('isLoggedIn');
  }
}