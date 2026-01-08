import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { CartComponent } from './components/cart/cart';
import { CheckoutComponent } from './components/checkout/checkout';
import { PaymentComponent } from './components/payment/payment';
import { InvoiceComponent } from './components/invoice/invoice';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: LoginComponent },
    { path: 'cart', component: CartComponent },
    { path: 'checkout', component: CheckoutComponent }, // No login required for checkout
    {
        path: 'payment',
        component: PaymentComponent,
        canActivate: [authGuard] // Login required before payment
    },
    {
        path: 'invoice',
        component: InvoiceComponent,
        canActivate: [authGuard] // Login required for invoice
    },
    { path: '**', redirectTo: '' }
];
