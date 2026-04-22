# Place Search App

A modern Angular application that allows users to search for places using the Google Places API (New), view detailed information, leave reviews, and manage a personal wishlist.

## Features

- 🔍 **Place Search** — search for any place by name using Google Places Text Search API
- 🖼️ **Photo Gallery** — browse place photos via PrimeNG Galleria
- ⭐ **Reviews** — view Google reviews merged with your own local reviews
- ✍️ **Leave a Review** — add your own review with a star rating (stored in localStorage)
- ❤️ **Wishlist** — save and manage your favourite places
- ⚡ **Request Caching** — repeated searches are cached for 10 minutes to avoid redundant API calls

## Tech Stack

- [Angular 21](https://angular.dev/) — standalone components, signals, computed
- [PrimeNG 21](https://primeng.org/) — UI components (Galleria, Button, Rating, InputText)
- [PrimeFlex](https://primeflex.org/) — utility CSS classes
- [Google Places API (New)](https://developers.google.com/maps/documentation/places/web-service/overview) — place search and details

## Getting Started

### Prerequisites

- Node.js 18+
- Angular CLI
- Google Cloud account

### Installation

```bash
git clone https://github.com/your-username/place-search-app.git
cd place-search-app
npm install
```

### Getting a Google API Key

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Go to **APIs & Services → Library**
4. Search for **Places API (New)** and click **Enable**
5. Go to **APIs & Services → Credentials**
6. Click **Create Credentials → API Key**
7. Copy the generated key

> ⚠️ It is recommended to restrict your API key under **API restrictions** to only allow **Places API (New)**

### Environment Setup

Create the file `src/environments/environment.ts` (use `environment.example.ts` as a template):

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
```

Then fill in your API key:

```typescript
export const environment = {
  production: false,
  googleApiKey: 'YOUR_GOOGLE_API_KEY_HERE',
};
```

> ⚠️ Never commit this file — it is listed in `.gitignore`

### Proxy Configuration

The app proxies requests to Google Places API to avoid CORS issues. Make sure `proxy.conf.json` exists in the project root:

```json
{
  "/google-api": {
    "target": "https://places.googleapis.com",
    "secure": true,
    "changeOrigin": true,
    "pathRewrite": {
      "^/google-api": ""
    }
  }
}
```

### Running the App

```bash
ng serve
```

Open [http://localhost:4200](http://localhost:4200)

## Project Structure

```
src/app/
├── components/
│   ├── search-places/       # Search input with button
│   ├── detail-page/         # Place details, gallery, reviews
│   └── add-review/          # Review form with validation
├── pages/
│   ├── home/                # Main search page
│   └── wishlist/            # Saved places page
├── services/
│   ├── places.service.ts    # Google Places API + cache
│   ├── add-review.service.ts
│   └── wishlist.service.ts
├── models/
│   └── place.interface.ts
└── utils/
    └── get-image-url.ts     # Builds Google photo URLs
```

## Caching

Search results are cached in memory for **10 minutes**. Repeated searches with the same query will not trigger a new API request.

```
First search "coffee Kyiv"  → API request → cached
Second search "coffee Kyiv" → served from cache (no request)
After 10 min                → cache expired → new API request
```

## Local Reviews

Since Google Places API does not support writing reviews, user reviews are stored in `localStorage` and merged with Google reviews in the UI.

## License

MIT
