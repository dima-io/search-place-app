import { Component, inject, input, output, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { AddReviewService } from '../../services/add-review.service';
import { LocalReview } from './models/add-review.interface';

@Component({
  selector: 'app-add-review',
  imports: [InputTextModule, TextareaModule, ButtonModule, RatingModule, FormsModule],
  templateUrl: './add-review.html',
  styleUrl: './add-review.css',
})
export class AddReview {
  placeId = input.required<string>();
  added = output<LocalReview>();

  #reviewsService = inject(AddReviewService);

  author = signal('');
  text = signal('');
  rating = signal(0);
  submitted = signal(false);

  get authorError(): boolean {
    return this.submitted() && !this.author().trim();
  }

  get textError(): boolean {
    return this.submitted() && !this.text().trim();
  }

  get ratingError(): boolean {
    return this.submitted() && !this.rating();
  }

  setAuthor(event: Event): void {
    this.author.set((event.target as HTMLInputElement).value);
  }

  setText(event: Event): void {
    this.text.set((event.target as HTMLInputElement).value);
  }

  submit(): void {
    this.submitted.set(true);
    if (!this.author().trim() || !this.text().trim() || !this.rating()) return;

    const review: LocalReview = {
      placeId: this.placeId(),
      author: this.author(),
      text: this.text(),
      rating: this.rating(),
      date: new Date().toLocaleDateString('uk-UA')
    };

    this.#reviewsService.add(review);
    this.added.emit(review);

    this.author.set('');
    this.text.set('');
    this.rating.set(0);
    this.submitted.set(false);
  }
}