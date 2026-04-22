export interface PlaceApiResponse {
  name: string;
  displayName: { text: string; languageCode: string };
  rating?: number;
  types?: string[];
  editorialSummary?: { text: string };
  reviews?: Review[];
  photos?: Photo[];
}

export type Place = Omit<PlaceApiResponse, 'name'> & { id: string };

export interface Review {
  name: string;
  rating: number;
  relativePublishTimeDescription: string;
  text?: { text: string };
  authorAttribution?: { displayName: string; photoUri: string };
}

export interface Photo {
  name: string;
  widthPx: number;
  heightPx: number;
}