import { Injectable, signal } from '@angular/core';
import { LocalReview } from '../components/add-review/models/add-review.interface';


@Injectable({ providedIn: 'root' })
export class AddReviewService {
  readonly reviews = signal<LocalReview[]>(
    JSON.parse(localStorage.getItem('local_reviews') ?? '[]')
  );

  getByPlace(placeId: string): LocalReview[] {
    return this.reviews().filter(r => r.placeId === placeId);
  }

  add(review: LocalReview): void {
    const updated = [review, ...this.reviews()];
    this.reviews.set(updated);
    localStorage.setItem('local_reviews', JSON.stringify(updated));
  }
}