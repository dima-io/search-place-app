import { Injectable, signal, computed } from '@angular/core';
import { Place } from '../models/place.interface';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  readonly #wishlist = signal<Place[]>(
    JSON.parse(localStorage.getItem('wishlist') ?? '[]')
  );

  wishlist = this.#wishlist.asReadonly();
  count = computed(() => this.#wishlist().length);

  isInWishlist(placeId: string): boolean {
    return this.#wishlist().some(p => p.id === placeId);
  }

  toggle(place: Place): void {
    const updated = this.isInWishlist(place.id)
      ? this.#wishlist().filter(p => p.id !== place.id)
      : [...this.#wishlist(), place];

    this.#wishlist.set(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  }
}