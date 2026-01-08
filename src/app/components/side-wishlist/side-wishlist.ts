import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartModalService } from '../../services/cart-modal.service';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-side-wishlist',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './side-wishlist.html',
    styleUrl: './side-wishlist.css'
})
export class SideWishlistComponent implements OnInit {
    isOpen$: Observable<boolean>;
    wishlistItems$: Observable<any[]>;

    constructor(
        private cartModalService: CartModalService,
        private wishlistService: WishlistService,
        private cartService: CartService,
        private toastService: ToastService
    ) {
        this.isOpen$ = this.cartModalService.sideWishlist$;
        this.wishlistItems$ = this.wishlistService.wishlistItems$;
    }

    ngOnInit(): void { }

    close() {
        this.cartModalService.closeSideWishlist();
    }

    removeFromWishlist(product: any) {
        this.wishlistService.toggleWishlist(product);
    }

    addToCart(product: any) {
        this.cartService.addToCart(product);
        this.toastService.show(`${product.name} added to cart!`, 'success');
        this.cartModalService.showAddToCartModal(product);

        // Close wishlist and open cart so the user sees it worked
        this.cartModalService.closeSideWishlist();
        setTimeout(() => {
            this.cartModalService.openSideCart();
        }, 300);
    }
}
