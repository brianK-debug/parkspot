import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" routerLink="/dashboard">
          <img src="logo.jpeg" alt="Logo" style="height: 40px; width: auto;">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/dashboard">Dashboard</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/parking">Parking List</a>
            </li>
          </ul>
          <ul class="navbar-nav ms-auto">
            @if (isLoggedIn()) {
              <li class="nav-item">
                <a class="nav-link" routerLink="/add">Add Parking</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" (click)="logout()" href="#" style="cursor: pointer;">Logout</a>
              </li>
            } @else {
              <li class="nav-item">
                <a class="nav-link" routerLink="/login">Login</a>
              </li>
            }
          </ul>
        </div>
      </div>
    </nav>
  `,
  styles: []
})
export class NavbarComponent {
  private router = inject(Router);

  isLoggedIn(): boolean {
    return !!localStorage.getItem('isLoggedIn');
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}