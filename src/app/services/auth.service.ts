import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
    id: number;
    name: string;
    email: string;
    country?: string;
    phone?: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject: BehaviorSubject<User | null>;
    public currentUser$: Observable<User | null>;

    constructor() {
        const storedUser = localStorage.getItem('currentUser');
        this.currentUserSubject = new BehaviorSubject<User | null>(
            storedUser ? JSON.parse(storedUser) : null
        );
        this.currentUser$ = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    public get isLoggedIn(): boolean {
        return !!this.currentUserValue;
    }

    login(email: string, password: string): boolean {
        // Simple mock authentication - in production, call backend API
        if (email && password) {
            const user: User = {
                id: 1,
                name: email.split('@')[0],
                email: email
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return true;
        }
        return false;
    }

    register(name: string, email: string, password: string, country?: string, phone?: string): boolean {
        // Simple mock registration
        if (name && email && password) {
            const user: User = {
                id: Date.now(),
                name: name,
                email: email,
                country: country,
                phone: phone
            };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            return true;
        }
        return false;
    }

    logout(): void {
        localStorage.removeItem('currentUser');
        this.currentUserSubject.next(null);
    }
}
