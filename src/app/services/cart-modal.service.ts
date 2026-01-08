import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartModal {
    show: boolean;
    product?: any;
}

@Injectable({
    providedIn: 'root'
})
export class CartModalService {
    private cartModalSubject = new BehaviorSubject<CartModal>({ show: false });
    public cartModal$ = this.cartModalSubject.asObservable();

    private sideCartSubject = new BehaviorSubject<boolean>(false);
    public sideCart$ = this.sideCartSubject.asObservable();

    showAddToCartModal(product: any) {
        this.cartModalSubject.next({ show: true, product });

        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.hideAddToCartModal();
        }, 3000);
    }

    hideAddToCartModal() {
        this.cartModalSubject.next({ show: false });
    }

    toggleSideCart() {
        this.sideCartSubject.next(!this.sideCartSubject.value);
    }

    openSideCart() {
        this.sideCartSubject.next(true);
    }

    closeSideCart() {
        this.sideCartSubject.next(false);
    }

    private productDetailsSubject = new BehaviorSubject<CartModal>({ show: false });
    public productDetails$ = this.productDetailsSubject.asObservable();

    showProductDetails(product: any) {
        this.productDetailsSubject.next({ show: true, product });
    }

    hideProductDetails() {
        this.productDetailsSubject.next({ show: false });
    }

    private loginModalSubject = new BehaviorSubject<boolean>(false);
    public loginModal$ = this.loginModalSubject.asObservable();

    showLoginModal() {
        this.loginModalSubject.next(true);
    }

    hideLoginModal() {
        this.loginModalSubject.next(false);
    }

    private sideWishlistSubject = new BehaviorSubject<boolean>(false);
    public sideWishlist$ = this.sideWishlistSubject.asObservable();

    openSideWishlist() {
        this.sideWishlistSubject.next(true);
    }

    closeSideWishlist() {
        this.sideWishlistSubject.next(false);
    }

    toggleSideWishlist() {
        this.sideWishlistSubject.next(!this.sideWishlistSubject.value);
    }
}
