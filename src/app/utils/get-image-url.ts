import { environment } from "../../environments/environment";


export function buildUrl(photoName: string, maxWidth: number): string {
  return `/google-api/v1/${photoName}/media?maxWidthPx=${maxWidth}&key=${environment.googleApiKey}`;
}