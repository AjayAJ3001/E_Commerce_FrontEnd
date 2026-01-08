import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartModalService } from '../../services/cart-modal.service';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login-modal',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login-modal.html',
    styleUrl: './login-modal.css'
})
export class LoginModalComponent {
    loginForm: FormGroup;
    isVisible$: Observable<boolean>;
    isLoginMode = true;
    showPassword = false;

    countries = [
        { name: 'Bangladesh', code: 'BD' },
        { name: 'India', code: 'IN' },
        { name: 'United States', code: 'US' },
        { name: 'United Kingdom', code: 'UK' }
    ];

    constructor(
        private fb: FormBuilder,
        private cartModalService: CartModalService,
        private authService: AuthService,
        private router: Router
    ) {
        this.isVisible$ = this.cartModalService.loginModal$;

        this.loginForm = this.fb.group({
            name: [''],
            country: [''],
            phone: [''],
            email: ['', [Validators.required]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    toggleMode() {
        this.isLoginMode = !this.isLoginMode;
        const nameControl = this.loginForm.get('name');
        const countryControl = this.loginForm.get('country');
        const phoneControl = this.loginForm.get('phone');

        if (!this.isLoginMode) {
            nameControl?.setValidators([Validators.required]);
            countryControl?.setValidators([Validators.required]);
            phoneControl?.setValidators([Validators.required]);
        } else {
            nameControl?.clearValidators();
            countryControl?.clearValidators();
            phoneControl?.clearValidators();
        }

        nameControl?.updateValueAndValidity();
        countryControl?.updateValueAndValidity();
        phoneControl?.updateValueAndValidity();
    }

    togglePassword() {
        this.showPassword = !this.showPassword;
    }

    close() {
        this.cartModalService.hideLoginModal();
    }

    onSubmit() {
        if (this.loginForm.valid) {
            const { name, email, password, country, phone } = this.loginForm.value;

            if (this.isLoginMode) {
                const success = this.authService.login(email, password);
                if (success) {
                    this.close();
                } else {
                    alert('Invalid credentials');
                }
            } else {
                // Extended registration with new fields
                const success = this.authService.register(name || 'User', email, password, country, phone);
                if (success) {
                    this.close();
                }
            }
        } else {
            this.loginForm.markAllAsTouched();
        }
    }
}
