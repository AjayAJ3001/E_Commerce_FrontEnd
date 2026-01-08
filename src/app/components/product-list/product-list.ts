import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Observable, map } from 'rxjs';
import { ToastService } from '../../services/toast.service';
import { WishlistService } from '../../services/wishlist.service';
import { CartModalService } from '../../services/cart-modal.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit, OnChanges {
  @Input() selectedCategory: string = '';
  @Input() searchQuery: string = '';

  products$!: Observable<Product[]>;
  popularProducts$!: Observable<Product[]>;
  bestDeals$!: Observable<Product[]>;

  // Display limits
  readonly INITIAL_LIMIT = 4;
  readonly PRODUCTS_INITIAL_LIMIT = 4;

  showAllDeals = false;
  showAllPopular = false;
  showAllProducts = false;



  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private toastService: ToastService,
    private wishlistService: WishlistService,
    private cartModalService: CartModalService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadSpecialSections();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('🔄 ProductList Changes:', changes);
    if (changes['selectedCategory'] || changes['searchQuery']) {
      console.log('📦 Refreshing products for:', {
        category: this.selectedCategory,
        search: this.searchQuery
      });
      this.showAllProducts = false;
      this.showAllDeals = false;
      this.showAllPopular = false;
      this.loadProducts();
    }
  }

  loadProducts(): void {
    console.log('📦 Fetching products for category:', this.selectedCategory || 'ALL');
    let source$ = this.productService.getProductsByCategory(this.selectedCategory);

    // Apply redundant frontend filtering for category to be 100% safe
    if (this.selectedCategory) {
      source$ = source$.pipe(
        map(products => {
          const filtered = products.filter(p => p.category.toLowerCase() === this.selectedCategory.toLowerCase());
          console.log(`🎯 Frontend Filter: Kept ${filtered.length} of ${products.length} products for category: ${this.selectedCategory}`);
          return filtered;
        })
      );
    }

    // Apply search filter if search query exists
    if (this.searchQuery && this.searchQuery.trim().length > 0) {
      console.log('🔍 Applying search filter:', this.searchQuery);
      source$ = source$.pipe(
        map(products => products.filter(product =>
          product.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(this.searchQuery.toLowerCase())
        ))
      );
    }

    this.products$ = source$;
  }

  loadSpecialSections(): void {
    // Pick different products for Trending (skipping the first 6 to ensure variety)
    this.popularProducts$ = this.productService.getProducts().pipe(
      map(products => products.slice(6, 10))
    );
    this.bestDeals$ = this.productService.getOfferProducts();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.cartModalService.showAddToCartModal(product);
  }

  openDetails(product: Product): void {
    this.cartModalService.showProductDetails(product);
  }

  isLiked(product: Product): boolean {
    return this.wishlistService.isInWishlist(product.id);
  }

  toggleLike(product: Product): void {
    const isAdded = this.wishlistService.toggleWishlist(product);
    if (isAdded) {
      this.toastService.show(`${product.name} added to wishlist!`, 'success');
      this.cartModalService.openSideWishlist();
    } else {
      this.toastService.show(`${product.name} removed from wishlist!`, 'info');
    }
  }

  handleImageError(event: any) {
    const productCard = event.target.closest('.product-card');
    const categoryElement = productCard?.querySelector('.category-tag');
    const category = categoryElement?.textContent?.toLowerCase().trim() || 'product';

    const fallbackImages: { [key: string]: string } = {
      'fruits': 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=400&q=80',
      'vegetables': 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=400&q=80',
      'electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=80',
      'clothing': 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80',
      'books': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=400&q=80',
      'medicine': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80',
      'grocery': 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      'snacks': 'https://images.unsplash.com/photo-1599490659223-e153c03fd9f6?auto=format&fit=crop&w=400&q=80',
      'beauty': 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80',
      'offers': 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=400&q=80'
    };

    event.target.src = fallbackImages[category] || 'https://images.unsplash.com/photo-1506617564039-2f3b650ad701?auto=format&fit=crop&w=400&q=80';
  }

  toggleDeals(): void {
    this.showAllDeals = !this.showAllDeals;
  }

  togglePopular(): void {
    this.showAllPopular = !this.showAllPopular;
  }

  toggleProducts(): void {
    this.showAllProducts = !this.showAllProducts;
  }



  get title(): string {
    if (this.searchQuery && this.searchQuery.trim().length > 0) {
      return `Search Results for "${this.searchQuery}"`;
    }
    if (!this.selectedCategory) return 'Featured Collection';
    return this.selectedCategory.charAt(0).toUpperCase() + this.selectedCategory.slice(1) + ' Collection';
  }
}
