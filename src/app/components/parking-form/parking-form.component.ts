import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ParkingService } from '../../services/parking.service';
import { Parking } from '../../models/parking.model';

@Component({
  selector: 'app-parking-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <h2 class="mb-4">{{ isEditMode ? 'Edit Parking' : 'Add New Parking' }}</h2>
      
      <form [formGroup]="parkingForm" (ngSubmit)="onSubmit()">
        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Name</label>
              <input type="text" class="form-control" formControlName="name">
              <div class="text-danger" *ngIf="parkingForm.get('name')?.touched && parkingForm.get('name')?.invalid">
                Name is required
              </div>
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Type</label>
              <select class="form-select" formControlName="type">
                <option value="OnStreet">OnStreet</option>
                <option value="OffStreet">OffStreet</option>
              </select>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Status</label>
              <select class="form-select" formControlName="status">
                <option value="Opened">Opened</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Provider</label>
              <input type="text" class="form-control" formControlName="provider">
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Free Spaces</label>
              <input type="number" class="form-control" formControlName="freeSpaces">
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="mb-3">
              <label class="form-label">Occupied Spaces</label>
              <input type="number" class="form-control" formControlName="occupiedSpaces">
            </div>
          </div>
        </div>

        <h5 class="mt-4">Opening Hours</h5>
        <div class="row">
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Monday</label>
              <input type="text" class="form-control" formControlName="monday" placeholder="09:00 – 18:00">
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Tuesday</label>
              <input type="text" class="form-control" formControlName="tuesday" placeholder="09:00 – 18:00">
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Wednesday</label>
              <input type="text" class="form-control" formControlName="wednesday" placeholder="09:00 – 18:00">
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Thursday</label>
              <input type="text" class="form-control" formControlName="thursday" placeholder="09:00 – 18:00">
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Friday</label>
              <input type="text" class="form-control" formControlName="friday" placeholder="09:00 – 18:00">
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Saturday</label>
              <input type="text" class="form-control" formControlName="saturday" placeholder="09:00 – 18:00">
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-4">
            <div class="mb-3">
              <label class="form-label">Sunday</label>
              <input type="text" class="form-control" formControlName="sunday" placeholder="09:00 – 18:00">
            </div>
          </div>
        </div>

        <h5 class="mt-4">Payment Methods</h5>
        <div class="row">
          <div class="col-md-4">
            <div class="mb-3">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" formControlName="cash">
                <label class="form-check-label">Cash</label>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" formControlName="card">
                <label class="form-check-label">Card</label>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" formControlName="sms">
                <label class="form-check-label">SMS</label>
              </div>
            </div>
          </div>
        </div>

        <h5 class="mt-4">Accessibility</h5>
        <div class="row">
          <div class="col-md-4">
            <div class="mb-3">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" formControlName="disabledAccess">
                <label class="form-check-label">Disabled Access</label>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="mb-3">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" formControlName="lpgAllowed">
                <label class="form-check-label">LPG Allowed</label>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" class="btn btn-primary mt-4" [disabled]="parkingForm.invalid">
          {{ isEditMode ? 'Update' : 'Create' }}
        </button>
        <a routerLink="/parking" class="btn btn-secondary mt-4 ms-2">Cancel</a>
      </form>
    </div>
  `
})
export class ParkingFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private parkingService = inject(ParkingService);
  
  isEditMode = false;
  parkingId: number | null = null;
  parkingForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    type: ['OnStreet'],
    status: ['Opened'],
    provider: ['İZELMAN A.Ş'],
    freeSpaces: [0],
    occupiedSpaces: [0],
    monday: ['09:00 – 18:00'],
    tuesday: ['09:00 – 18:00'],
    wednesday: ['09:00 – 18:00'],
    thursday: ['09:00 – 18:00'],
    friday: ['09:00 – 18:00'],
    saturday: ['09:00 – 18:00'],
    sunday: ['09:00 – 18:00'],
    cash: [false],
    card: [false],
    sms: [false],
    disabledAccess: [true],
    lpgAllowed: [true]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.parkingId = Number(id);
      this.loadParking(this.parkingId);
    }
  }

  loadParking(id: number): void {
    this.parkingService.getById(id).subscribe({
      next: (data) => {
        const p = data;
        this.parkingForm.patchValue({
          name: p.name,
          type: p.type,
          status: p.status,
          provider: p.provider,
          freeSpaces: p.occupancy?.total?.free || p.occupancy.total.free,
          occupiedSpaces: p.occupancy?.total?.occupied || p.occupancy.total.occupied,
          monday: p.openingHours.monday,
          tuesday: p.openingHours.tuesday,
          wednesday: p.openingHours.wednesday,
          thursday: p.openingHours.thursday,
          friday: p.openingHours.friday,
          saturday: p.openingHours.saturday,
          sunday: p.openingHours.sunday,
          cash: p.payment.cash,
          card: p.payment.card,
          sms: p.payment.sms,
          disabledAccess: p.accessibility.disabled,
          lpgAllowed: p.accessibility.lpgAllowed
        });
      },
      error: (err) => console.error('Error loading parking', err)
    });
  }

  onSubmit(): void {
    if (this.parkingForm.valid) {
      const formValue = this.parkingForm.value;
      const parking: Partial<Parking> = {
        name: formValue.name,
        type: formValue.type,
        status: formValue.status,
        provider: formValue.provider,
        openingHours: {
          monday: formValue.monday,
          tuesday: formValue.tuesday,
          wednesday: formValue.wednesday,
          thursday: formValue.thursday,
          friday: formValue.friday,
          saturday: formValue.saturday,
          sunday: formValue.sunday
        },
        payment: {
          cash: formValue.cash,
          card: formValue.card,
          sms: formValue.sms
        },
        accessibility: {
          lpgAllowed: formValue.lpgAllowed,
          disabled: formValue.disabledAccess,
          maxLength: 400,
          maxHeight: 0,
          maxWidth: 250
        },
        occupancy: {
          total: {
            free: formValue.freeSpaces,
            occupied: formValue.occupiedSpaces
          }
        }
      };

      if (this.isEditMode && this.parkingId) {
        this.parkingService.update(this.parkingId, parking as Parking).subscribe({
          next: () => this.router.navigate(['/parking']),
          error: (err) => console.error('Error updating parking', err)
        });
      } else {
        this.parkingService.create(parking as Parking).subscribe({
          next: () => this.router.navigate(['/parking']),
          error: (err) => console.error('Error creating parking', err)
        });
      }
    }
  }
}