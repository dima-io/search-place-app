import { Component, signal } from '@angular/core';
import { Place } from '../../models/place.interface';
import { SearchPlaces } from '../../components/search-places/search-places';
import { PlaceDetail } from '../../components/place-detail/place-detail';

@Component({
  selector: 'app-home-page',
  imports: [SearchPlaces, PlaceDetail],
  templateUrl: './home-page.html',
})
export class HomePage {
  selectedPlace = signal<Place | null>(null);

  getResults(places: Place[]): void {
    this.selectedPlace.set(places[0] ?? null);
  }
}