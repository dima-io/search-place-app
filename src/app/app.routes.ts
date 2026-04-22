import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home-page/home-page').then(m => m.HomePage)
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./pages/wishlist-page/wishlist-page').then(m => m.WishlistPage)
  }
];