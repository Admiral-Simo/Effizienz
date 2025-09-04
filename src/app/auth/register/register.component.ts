import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import {Router, RouterLink} from '@angular/router';
// Import Angular Material Modules
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern('^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&+=])(?=\\S+$).{8,}$')
      ]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }
    this.authService.register(this.registerForm.value).subscribe({
      next: (response) => {
        this.successMessage = `${response.message} Please check your email to verify your account.`;
        this.errorMessage = '';
        this.registerForm.reset();
        // Optionally redirect after a few seconds
        setTimeout(() => this.router.navigate(['/auth/login']), 5000);
      },
      error: (err) => {
        // Handle specific error messages from the backend
        if (err.error && err.error.details) {
          this.errorMessage = err.error.details;
        } else if (err.error && err.error.errors) {
          const errorKeys = Object.keys(err.error.errors);
          this.errorMessage = err.error.errors[errorKeys[0]];
        } else {
          this.errorMessage = 'An unexpected error occurred.';
        }
        this.successMessage = '';
      }
    });
  }
}
