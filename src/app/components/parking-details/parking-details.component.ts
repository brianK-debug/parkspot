import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ParkingService } from '../../services/parking.service';
import { Parking } from '../../models/parking.model';

@Component({
  selector: 'app-parking-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4" *ngIf="parking">
      <h2 class="mb-4">{{ parking.name }}</h2>
      
      <div class="row">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Basic Information</h5>
            </div>
            <div class="card-body">
              <p><strong>ID:</strong> {{ parking.id }}</p>
              <p><strong>Type:</strong> {{ parking.type }}</p>
              <p><strong>Status:</strong> 
                <span [class]="parking.status === 'Opened' ? 'badge bg-success' : 'badge bg-danger'">
                  {{ parking.status }}
                </span>
              </p>
              <p><strong>Provider:</strong> {{ parking.provider }}</p>
              <p><strong>Address:</strong> {{ parking.address || 'N/A' }}</p>
              <p><strong>UFID:</strong> {{ parking.ufid }}</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Occupancy</h5>
            </div>
            <div class="card-body">
              <p><strong>Free Spaces:</strong> {{ parking.occupancy.total.free }}</p>
              <p><strong>Occupied Spaces:</strong> {{ parking.occupancy.total.occupied }}</p>
              <p><strong>Total Capacity:</strong> {{ parking.occupancy.total.free + parking.occupancy.total.occupied }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-3">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Opening Hours</h5>
            </div>
            <div class="card-body">
              <p><strong>Monday:</strong> {{ parking.openingHours.monday }}</p>
              <p><strong>Tuesday:</strong> {{ parking.openingHours.tuesday }}</p>
              <p><strong>Wednesday:</strong> {{ parking.openingHours.wednesday }}</p>
              <p><strong>Thursday:</strong> {{ parking.openingHours.thursday }}</p>
              <p><strong>Friday:</strong> {{ parking.openingHours.friday }}</p>
              <p><strong>Saturday:</strong> {{ parking.openingHours.saturday }}</p>
              <p><strong>Sunday:</strong> {{ parking.openingHours.sunday }}</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Payment & Accessibility</h5>
            </div>
            <div class="card-body">
              <p><strong>Cash:</strong> {{ parking.payment.cash ? 'Yes' : 'No' }}</p>
              <p><strong>Card:</strong> {{ parking.payment.card ? 'Yes' : 'No' }}</p>
              <p><strong>SMS:</strong> {{ parking.payment.sms ? 'Yes' : 'No' }}</p>
              <p><strong>24/7 Nonstop:</strong> {{ parking.nonstop ? 'Yes' : 'No' }}</p>
              <hr>
              <p><strong>Disabled Access:</strong> {{ parking.accessibility.disabled ? 'Yes' : 'No' }}</p>
              <p><strong>LPG Allowed:</strong> {{ parking.accessibility.lpgAllowed ? 'Yes' : 'No' }}</p>
              <p><strong>Max Height:</strong> {{ parking.accessibility.maxHeight }} cm</p>
              <p><strong>Max Width:</strong> {{ parking.accessibility.maxWidth }} cm</p>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-3">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Nearby POI</h5>
            </div>
            <div class="card-body">
              <p><strong>Metro Station:</strong> {{ parking.poi.metroStation ? 'Yes' : 'No' }}</p>
              <p><strong>Train Station:</strong> {{ parking.poi.trainStation ? 'Yes' : 'No' }}</p>
              <p><strong>Bus Station:</strong> {{ parking.poi.busStation ? 'Yes' : 'No' }}</p>
              <p><strong>Tram Station:</strong> {{ parking.poi.tramStation ? 'Yes' : 'No' }}</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-header bg-dark text-white">
              <h5 class="mb-0">Accessories</h5>
            </div>
            <div class="card-body">
              <p><strong>Covered:</strong> {{ parking.accessories.covered ? 'Yes' : 'No' }}</p>
              <p><strong>Barrier:</strong> {{ parking.accessories.barrier ? 'Yes' : 'No' }}</p>
              <p><strong>CCTV:</strong> {{ parking.accessories.cctv ? 'Yes' : 'No' }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-3">
        <a routerLink="/parking" class="btn btn-secondary">Back to List</a>
      </div>
    </div>
  `
})
export class ParkingDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private parkingService = inject(ParkingService);
  
  parking: Parking | null = null;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.parkingService.getById(id).subscribe({
        next: (data) => this.parking = data,
        error: (err) => console.error('Error loading parking details', err)
      });
    }
  }
}