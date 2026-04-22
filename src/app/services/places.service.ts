import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { Place, PlaceApiResponse } from '../models/place.interface';

const SEARCH_FIELDS = 'places.name,places.displayName,places.rating,places.types,places.photos,places.reviews,places.editorialSummary';
const CACHE_TTL = 10 * 60 * 1000;

interface CacheEntry {
  data: Place[];
  timestamp: number;
}

@Injectable({ providedIn: 'root' })
export class PlacesService {
  readonly #http = inject(HttpClient);
  readonly #apiKey = environment.googleApiKey;
  readonly #baseUrl = '/google-api/v1/places';
  readonly #cache = new Map<string, CacheEntry>();

  #headers(fieldMask: string): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': this.#apiKey,
      'X-Goog-FieldMask': fieldMask,
    });
  }

  #isCacheValid(entry: CacheEntry): boolean {
    return Date.now() - entry.timestamp < CACHE_TTL;
  }

  searchPlaces(query: string): Observable<Place[]> {
    const cached = this.#cache.get(query);

    if (cached && this.#isCacheValid(cached)) {
      console.log(`Cache hit: "${query}"`);
      return of(cached.data);
    }

    return this.#http
      .post<{ places: PlaceApiResponse[] }>(
        `${this.#baseUrl}:searchText`,
        { textQuery: query },
        { headers: this.#headers(SEARCH_FIELDS) }
      )
      .pipe(
        map(({ places = [] }) => {
          const data: Place[] = places.map(place => ({
            ...place,
            id: place.name?.split('/').pop() ?? ''
          }));
          this.#cache.set(query, { data, timestamp: Date.now() });
          return data;
        })
      );
  }
}