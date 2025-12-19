import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  email: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/todos']);
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.email.trim()) {
      this.errorMessage = 'Veuillez entrer votre email';
      return;
    }

    if (this.authService.login(this.email)) {
      this.router.navigate(['/todos']);
    } else {
      this.errorMessage = 'Email invalide. Veuillez entrer un email valide.';
    }
  }
}
