import { PlaceItem, PlacesResponse } from '@/types';

interface CachedPlaces {
  timestamp: number;
  data: PlacesResponse;
}

const placesCache = new Map<string, CachedPlaces>();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes cache

export async function fetchGooglePlaces(
  destination: string,
  category?: string,
  persona?: string
): Promise<PlacesResponse> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();

  if (!apiKey) {
    return {
      destination,
      places: [],
      missingApiKey: true,
      error: 'GOOGLE_PLACES_API_KEY is not configured in server environment variables.',
    };
  }

  const cacheKey = `${destination.toLowerCase()}_${category || 'all'}_${persona || 'general'}`;
  const cached = placesCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  try {
    // Determine search queries based on categories to fetch diverse real places
    const searchQueries: Array<{ query: string; category: PlaceItem['category'] }> = [];

    if (!category || category === 'all' || category === 'neighborhood') {
      searchQueries.push({
        query: `popular vibrant residential neighborhoods in ${destination}`,
        category: 'neighborhood',
      });
    }

    if (!category || category === 'all' || category === 'culture') {
      searchQueries.push({
        query: `top cultural historical landmarks and museums in ${destination}`,
        category: 'culture',
      });
    }

    if (!category || category === 'all' || category === 'student_hub') {
      searchQueries.push({
        query: `student university hubs and international expat areas in ${destination}`,
        category: 'student_hub',
      });
    }

    if (!category || category === 'all' || category === 'worship') {
      searchQueries.push({
        query: `mosques prayer centers and places of worship in ${destination}`,
        category: 'worship',
      });
    }

    if (!category || category === 'all' || category === 'food') {
      searchQueries.push({
        query: `popular local dining markets and halal food areas in ${destination}`,
        category: 'food',
      });
    }

    const aggregatedPlaces: PlaceItem[] = [];
    const seenPlaceIds = new Set<string>();

    // Execute queries using Google Places Text Search (New or Classic)
    for (const item of searchQueries.slice(0, 3)) {
      const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
        item.query
      )}&key=${apiKey}`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Google Places API returned HTTP ${res.status}`);
      }

      const data = await res.json();

      if (data.status === 'REQUEST_DENIED') {
        throw new Error(`Google Places API request denied: ${data.error_message || 'Check API key permissions.'}`);
      }

      if (data.results && Array.isArray(data.results)) {
        for (const place of data.results.slice(0, 3)) {
          if (seenPlaceIds.has(place.place_id)) continue;
          seenPlaceIds.add(place.place_id);

          let photoReference: string | undefined = undefined;
          if (place.photos && place.photos.length > 0) {
            photoReference = place.photos[0].photo_reference;
          }

          aggregatedPlaces.push({
            id: place.place_id,
            name: place.name,
            category: item.category,
            description: place.formatted_address || `Located in ${destination}`,
            rating: place.rating,
            userRatingsTotal: place.user_ratings_total,
            address: place.formatted_address || destination,
            photoReference: photoReference,
            photoUrl: photoReference ? `/api/places/photo?ref=${encodeURIComponent(photoReference)}` : undefined,
            googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              place.name + ' ' + destination
            )}&query_place_id=${place.place_id}`,
            lat: place.geometry?.location?.lat,
            lng: place.geometry?.location?.lng,
          });
        }
      }
    }

    const responseData: PlacesResponse = {
      destination,
      places: aggregatedPlaces,
    };

    // Cache successful response
    placesCache.set(cacheKey, { timestamp: Date.now(), data: responseData });
    return responseData;
  } catch (err: any) {
    return {
      destination,
      places: [],
      error: err.message || 'Failed to fetch places from Google Places API.',
    };
  }
}
