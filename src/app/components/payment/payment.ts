import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class PaymentComponent implements OnInit {
  paymentForm: FormGroup;
  orderData: any;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router,
    private http: HttpClient,
    private authService: AuthService
  ) {
    this.paymentForm = this.fb.group({
      paymentMethod: ['upi', Validators.required],
      upiId: ['', [Validators.pattern(/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/)]],
      couponCode: ['']
    });
  }

  appliedCoupon: string | null = null;
  discountAmount: number = 0;
  finalTotal: number = 0;

  get subtotal() {
    return this.orderData?.total || 0;
  }

  ngOnInit() {
    const orderDataStr = sessionStorage.getItem('orderData');
    if (orderDataStr) {
      this.orderData = JSON.parse(orderDataStr);
      if (!this.orderData.items) this.orderData.items = [];
      this.calculateTotals();
    } else {
      this.router.navigate(['/cart']);
    }
  }

  calculateTotals() {
    this.finalTotal = this.subtotal - this.discountAmount;
  }

  applyCoupon() {
    const code = this.paymentForm.get('couponCode')?.value?.toUpperCase();
    if (code === 'READY10' || code === 'SAVE10') {
      this.discountAmount = this.subtotal * 0.1;
      this.appliedCoupon = code;
    } else if (code === 'READY20' || code === 'SAVE20') {
      this.discountAmount = this.subtotal * 0.2;
      this.appliedCoupon = code;
    } else {
      alert('Invalid coupon code');
      this.discountAmount = 0;
      this.appliedCoupon = null;
    }
    this.calculateTotals();
  }

  // Placeholder methods to keep things clean
  formatCardNumber(event: any) { }
  formatExpiryDate(event: any) { }

  processPayment() {
    if (this.paymentForm.get('paymentMethod')?.value === 'upi' && !this.paymentForm.get('upiId')?.value) {
      alert('Please enter a valid UPI ID');
      return;
    }

    if (this.paymentForm.valid || this.paymentForm.get('paymentMethod')?.value !== 'upi') {
      this.isProcessing = true;

      const orderPayload = {
        ...this.orderData,
        user_id: this.authService.currentUserValue?.id || null,
        total_amount: this.finalTotal,
        payment_method: this.paymentForm.value.paymentMethod,
        discount: this.discountAmount,
        coupon_applied: this.appliedCoupon
      };

      this.http.post('http://localhost:3000/api/orders', orderPayload).subscribe({
        next: (response: any) => {
          const invoiceData = {
            ...this.orderData,
            orderId: response.id || response.orderId || Date.now(),
            paymentMethod: this.paymentForm.value.paymentMethod === 'upi' ? 'UPI' :
              this.paymentForm.value.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment',
            paymentStatus: this.paymentForm.value.paymentMethod === 'cod' ? 'Unpaid' : 'Completed',
            total: this.finalTotal,
            discount: this.discountAmount,
            processedAt: new Date()
          };

          // Final verification of items before saving
          if (!invoiceData.items || invoiceData.items.length === 0) {
            invoiceData.items = this.cartService.getCurrentItems();
          }

          // Save to both session and local storage for maximum persistence
          const invoiceStr = JSON.stringify(invoiceData);
          sessionStorage.setItem('invoiceData', invoiceStr);
          localStorage.setItem('latestInvoice', invoiceStr);

          this.cartService.clearCart();
          this.isProcessing = false;
          console.log('Order processed, navigating to invoice...');
          this.router.navigate(['/invoice']);
        },
        error: (err) => {
          this.isProcessing = false;
          let errorMsg = 'Failed to process order. ';
          if (err.status === 0) {
            errorMsg += 'Backend server is not responding. Please ensure the backend is running.';
          } else {
            errorMsg += 'Please check the console for details or ensure your database is connected.';
          }
          alert(errorMsg);
          console.error('Order creation error:', err);
        }
      });
    }
  }
}