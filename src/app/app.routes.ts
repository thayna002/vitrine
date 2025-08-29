import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)},
    { path: 'produto/:id', loadComponent: () => import('./pages/product-detail/product-detail.component').then(m => m.ProductDetaiComponent) },
    { path: 'carrinho', loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent) },
    { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent) },
    { path: '**', redirectTo: '' }

];
