import { Component, inject, signal, output } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { PlacesService } from '../../services/places.service';
import { Place } from '../../models/place.interface';

@Component({
  selector: 'app-search-places',
  imports: [InputTextModule, ButtonModule, IconFieldModule, InputIconModule],
  templateUrl: './search-places.html',
  styleUrl: './search-places.css',
  host: { class: 'w-full' }
})
export class SearchPlaces {
  readonly #placesService = inject(PlacesService);

  query = signal('');
  loading = signal(false);
  results = output<Place[]>();

  onQueryInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  search(): void {
    if (!this.query().trim()) return;

    this.loading.set(true);
    this.#placesService.searchPlaces(this.query()).subscribe({
      next: (places) => {
        this.results.emit(places);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}