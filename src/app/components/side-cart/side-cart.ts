import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartModalService } from '../../services/cart-modal.service';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-side-cart',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './side-cart.html',
    styleUrl: './side-cart.css'
})
export class SideCartComponent implements OnInit {
    isOpen$: Observable<boolean>;
    cartItems$: Observable<any[]>;
    cartTotal$!: Observable<number>;

    constructor(
        private cartModalService: CartModalService,
        private cartService: CartService
    ) {
        this.isOpen$ = this.cartModalService.sideCart$;
        this.cartItems$ = this.cartService.cartItems$;
    }

    ngOnInit(): void {
        this.cartTotal$ = this.cartService.cartTotal$;
    }

    close() {
        this.cartModalService.closeSideCart();
    }

    updateQuantity(productId: number, change: number) {
        this.cartService.updateQuantity(productId, change);
    }

    removeItem(productId: number) {
        this.cartService.removeFromCart(productId);
    }
}
