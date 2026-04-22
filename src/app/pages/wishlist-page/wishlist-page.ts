import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-wishlist-page',
  imports: [ButtonModule],
  templateUrl: './wishlist-page.html',
})
export class WishlistPage {
  wishlistService = inject(WishlistService);
}