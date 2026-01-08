import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

export interface WishlistItem {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    category: string;
}

@Injectable({
    providedIn: 'root'
})
export class WishlistService {
    private wishlistItems = new BehaviorSubject<WishlistItem[]>([]);
    public wishlistItems$ = this.wishlistItems.asObservable();

    constructor() { }

    toggleWishlist(product: any) {
        const currentItems = this.wishlistItems.value;
        const index = currentItems.findIndex(item => item.id === product.id);

        if (index === -1) {
            // Add to wishlist
            const newItem: WishlistItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl,
                category: product.category
            };
            this.wishlistItems.next([...currentItems, newItem]);
            return true; // Added
        } else {
            // Remove from wishlist
            currentItems.splice(index, 1);
            this.wishlistItems.next([...currentItems]);
            return false; // Removed
        }
    }

    isInWishlist(productId: number): boolean {
        return this.wishlistItems.value.some(item => item.id === productId);
    }

    getWishlistCount() {
        return this.wishlistItems$.pipe(map(items => items.length));
    }
}
