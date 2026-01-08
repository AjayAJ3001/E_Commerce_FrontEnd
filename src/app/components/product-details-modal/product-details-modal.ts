import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartModalService, CartModal } from '../../services/cart-modal.service';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-product-details-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './product-details-modal.html',
    styleUrl: './product-details-modal.css'
})
export class ProductDetailsModalComponent implements OnInit {
    modal$: Observable<CartModal>;

    constructor(
        private cartModalService: CartModalService,
        private cartService: CartService
    ) {
        this.modal$ = this.cartModalService.productDetails$;
    }

    ngOnInit(): void { }

    close() {
        this.cartModalService.hideProductDetails();
    }

    addToCart(product: any) {
        this.cartService.addToCart(product);
        this.cartModalService.hideProductDetails();
        this.cartModalService.showAddToCartModal(product);
    }
}
