import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ParkingService } from '../../services/parking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4">Dashboard</h2>
      <div class="row">
        <div class="col-md-4">
          <div class="card bg-primary text-white">
            <div class="card-body">
              <h5 class="card-title">Total Parking Locations</h5>
              <p class="card-text display-4">{{ parkingService.locations() }}</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card bg-success text-white">
            <div class="card-body">
              <h5 class="card-title">Total Free Spaces</h5>
              <p class="card-text display-4">{{ parkingService.freeSpaces() }}</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card bg-warning text-white">
            <div class="card-body">
              <h5 class="card-title">Total Occupied Spaces</h5>
              <p class="card-text display-4">{{ parkingService.occupiedSpaces() }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-4">
        <a routerLink="/parking" class="btn btn-primary">View All Parking</a>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  parkingService = inject(ParkingService);

  ngOnInit(): void {
    this.parkingService.loadDashboardData();
  }
}