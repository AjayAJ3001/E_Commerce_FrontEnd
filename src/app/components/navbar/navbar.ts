import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { WishlistService } from '../../services/wishlist.service';
import { AuthService, User } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

import { CartModalService } from '../../services/cart-modal.service';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  @Output() categorySelected = new EventEmitter<string>();
  @Output() searchQuery = new EventEmitter<string>();

  searchText = '';
  cartItemCount$: Observable<number>;
  wishlistCount$: Observable<number>;
  currentUser$: Observable<User | null>;
  currentLocation: string = 'Locating...';

  categories = [
    { name: 'All', value: '' },
    { name: 'Fruits', value: 'fruits' },
    { name: 'Vegetables', value: 'vegetables' },
    { name: 'Electronics', value: 'electronics' },
    { name: 'Clothing', value: 'clothing' },
    { name: 'Books', value: 'books' },
    { name: 'Home & Garden', value: 'home-garden' },
    { name: 'Sports', value: 'sports' },
    { name: 'Beauty', value: 'beauty' },
    { name: 'Medicine', value: 'medicine' },
    { name: 'Grocery', value: 'grocery' },
    { name: 'Snacks', value: 'snacks' },
    { name: 'Offers', value: 'offers' }
  ];

  activeCategory = '';

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private authService: AuthService,
    private toastService: ToastService,
    private router: Router,
    private cartModalService: CartModalService,
    private http: HttpClient
  ) {
    this.cartItemCount$ = new Observable(observer => {
      this.cartService.cartItems$.subscribe(items => {
        const count = items.reduce((total, item) => total + item.quantity, 0);
        observer.next(count);
      });
    });

    this.wishlistCount$ = this.wishlistService.getWishlistCount();
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit() {
    this.fetchUserLocation();
  }

  fetchUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          this.getAddressFromCoords(latitude, longitude);
        },
        (error) => {
          console.error('Location error:', error);
          this.currentLocation = 'Select Location';
        }
      );
    } else {
      this.currentLocation = 'Select Location';
    }
  }

  getAddressFromCoords(lat: number, lon: number) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
    this.http.get(url).subscribe(
      (data: any) => {
        const address = data.address;
        const city = address.city || address.town || address.village || address.county;
        const country = address.country;
        if (city && country) {
          this.currentLocation = `${city}, ${country}`;
        } else {
          this.currentLocation = data.display_name.split(',').slice(0, 2).join(',');
        }
      },
      () => {
        this.currentLocation = 'Unknown Location';
      }
    );
  }

  openCart() {
    this.cartModalService.openSideCart();
  }

  openWishlist() {
    this.cartModalService.openSideWishlist();
  }

  openLoginModal() {
    this.cartModalService.showLoginModal();
  }

  selectCategory(category: string) {
    this.activeCategory = category;
    this.categorySelected.emit(category);
  }

  onSearch() {
    this.searchQuery.emit(this.searchText);
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  isDropdownOpen = false;

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  // Close dropdown when clicking outside (handled in template by backdrop or specific logic if needed, but simple toggle for now)

  logout() {
    this.isDropdownOpen = false;
    this.authService.logout();
    this.toastService.show('Logged out successfully', 'info');
    this.router.navigate(['/']);
  }
}
