import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { CartModalService } from '../../services/cart-modal.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  cartItems$;

  isLocationLoading = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router,
    private authService: AuthService,
    private cartModalService: CartModalService,
    private http: HttpClient
  ) {
    this.cartItems$ = this.cartService.cartItems$;
    this.checkoutForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  ngOnInit() {
    // scroll to top
    window.scrollTo(0, 0);
  }

  useCurrentLocation() {
    if (navigator.geolocation) {
      this.isLocationLoading = true;
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          this.getAddressFromCoords(latitude, longitude);
        },
        (error) => {
          this.isLocationLoading = false;
          alert('Could not fetch location. Please enter address manually.');
          console.error('Geolocation error:', error);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  }

  getAddressFromCoords(lat: number, lon: number) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    this.http.get(url).subscribe(
      (data: any) => {
        const address = data.address;

        // Construct address string
        const street = address.road || address.pedestrian || address.street || '';
        const houseNumber = address.house_number || '';
        const fullAddress = `${houseNumber} ${street}`.trim() || data.display_name.split(',')[0];

        this.checkoutForm.patchValue({
          address: fullAddress,
          city: address.city || address.town || address.village || address.county || '',
          zipCode: address.postcode || '',
          country: address.country_code?.toUpperCase() || ''
        });

        this.isLocationLoading = false;
        // Mark fields as touched to validate visual state
        this.checkoutForm.markAllAsTouched();
      },
      (error) => {
        this.isLocationLoading = false;
        console.error('Geocoding error:', error);
        alert('Could not fetch address details.');
      }
    );
  }

  getTotal(): number {
    return this.cartService.getCartTotal();
  }

  getTax(): number {
    return this.getTotal() * 0.1; // 10% tax
  }

  getShipping(): number {
    return this.getTotal() > 50 ? 0 : 5.99; // Free shipping over $50
  }

  getFinalTotal(): number {
    return this.getTotal() + this.getTax() + this.getShipping();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.checkoutForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      if (!this.authService.isLoggedIn) {
        this.cartModalService.showLoginModal();
        return;
      }

      const orderData = {
        ...this.checkoutForm.value,
        items: this.cartService.getCurrentItems(),
        total: this.getFinalTotal(),
        orderDate: new Date()
      };

      // Store order data for payment
      sessionStorage.setItem('orderData', JSON.stringify(orderData));
      this.router.navigate(['/payment']);
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}