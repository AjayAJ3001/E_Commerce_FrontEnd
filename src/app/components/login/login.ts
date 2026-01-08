import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class LoginComponent {
    isLoginMode = true;

    // Login fields
    loginEmail = '';
    loginPassword = '';

    // Register fields
    registerName = '';
    registerEmail = '';
    registerPassword = '';
    registerConfirmPassword = '';

    constructor(
        private authService: AuthService,
        private router: Router,
        private toastService: ToastService
    ) { }

    toggleMode() {
        this.isLoginMode = !this.isLoginMode;
    }

    onLogin() {
        if (!this.loginEmail || !this.loginPassword) {
            this.toastService.show('Please fill in all fields', 'error');
            return;
        }

        const success = this.authService.login(this.loginEmail, this.loginPassword);

        if (success) {
            this.toastService.show('Login successful!', 'success');

            // Redirect to return URL or home
            const returnUrl = localStorage.getItem('returnUrl') || '/';
            localStorage.removeItem('returnUrl');
            this.router.navigate([returnUrl]);
        } else {
            this.toastService.show('Invalid credentials', 'error');
        }
    }

    onRegister() {
        if (!this.registerName || !this.registerEmail || !this.registerPassword) {
            this.toastService.show('Please fill in all fields', 'error');
            return;
        }

        if (this.registerPassword !== this.registerConfirmPassword) {
            this.toastService.show('Passwords do not match', 'error');
            return;
        }

        if (this.registerPassword.length < 6) {
            this.toastService.show('Password must be at least 6 characters', 'error');
            return;
        }

        const success = this.authService.register(
            this.registerName,
            this.registerEmail,
            this.registerPassword
        );

        if (success) {
            this.toastService.show('Registration successful!', 'success');

            // Redirect to return URL or home
            const returnUrl = localStorage.getItem('returnUrl') || '/';
            localStorage.removeItem('returnUrl');
            this.router.navigate([returnUrl]);
        } else {
            this.toastService.show('Registration failed', 'error');
        }
    }
}
