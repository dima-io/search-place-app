import { Component, computed, inject, input, signal } from '@angular/core';
import { GalleriaModule } from 'primeng/galleria';
import { ButtonModule } from 'primeng/button';
import { Photo, Place } from '../../models/place.interface';
import { buildUrl } from '../../utils/get-image-url';
import { AddReviewService } from '../../services/add-review.service';
import { WishlistService } from '../../services/wishlist.service';
import { AddReview } from '../add-review/add-review';
import { GalleriaImage } from './models/pleace-detail.interface';

@Component({
  selector: 'app-place-detail',
  imports: [GalleriaModule, ButtonModule, AddReview],
  templateUrl: './place-detail.html',
  styleUrl: './place-detail.css',
})
export class PlaceDetail {
  private reviewsService = inject(AddReviewService);
  wishlistService = inject(WishlistService);

  place = input.required<Place>();

  isWishlisted = computed(() => this.wishlistService.isInWishlist(this.place().id));

  images = computed<GalleriaImage[]>(() =>
    (this.place().photos ?? []).map((photo: Photo) => ({
      itemImageSrc: buildUrl(photo.name, 1600),
      thumbnailImageSrc: buildUrl(photo.name, 200),
    }))
  );

  allReviews = computed(() => {
    const googleReviews = (this.place().reviews ?? []).map(r => ({
      author: r.authorAttribution?.displayName ?? 'Анонім',
      rating: r.rating,
      text: r.text?.text ?? '',
      date: r.relativePublishTimeDescription,
      source: 'google' as const
    }));

    const localReviews = this.reviewsService.reviews()
      .filter(r => r.placeId === this.place().id)
      .map(r => ({
        author: r.author,
        rating: r.rating,
        text: r.text,
        date: r.date,
        source: 'local' as const
      }));

    return [...localReviews, ...googleReviews];
  });

  responsiveOptions = [
    { breakpoint: '1024px', numVisible: 5 },
    { breakpoint: '768px', numVisible: 3 },
    { breakpoint: '560px', numVisible: 1 }
  ];

  onReviewAdded(): void {}
}