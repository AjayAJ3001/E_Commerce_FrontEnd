import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartModalService, CartModal } from '../../services/cart-modal.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-add-to-cart-modal',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './add-to-cart-modal.html',
    styleUrl: './add-to-cart-modal.css'
})
export class AddToCartModalComponent implements OnInit {
    cartModal$: Observable<CartModal>;

    constructor(private cartModalService: CartModalService) {
        this.cartModal$ = this.cartModalService.cartModal$;
    }

    ngOnInit(): void { }

    closeModal() {
        this.cartModalService.hideAddToCartModal();
    }

    viewCart() {
        this.cartModalService.hideAddToCartModal();
        this.cartModalService.openSideCart();
    }
}
