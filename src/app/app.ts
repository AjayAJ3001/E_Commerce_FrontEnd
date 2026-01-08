import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './components/toast/toast';
import { AddToCartModalComponent } from './components/add-to-cart-modal/add-to-cart-modal';
import { SideCartComponent } from './components/side-cart/side-cart';
import { ProductDetailsModalComponent } from './components/product-details-modal/product-details-modal';
import { LoginModalComponent } from './components/login-modal/login-modal';
import { SideWishlistComponent } from './components/side-wishlist/side-wishlist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent, AddToCartModalComponent, SideCartComponent, ProductDetailsModalComponent, LoginModalComponent, SideWishlistComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
