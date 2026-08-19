import { NextRequest, NextResponse } from 'next/server';
import { fetchGooglePlaces } from '@/lib/places/googlePlaces';
import { checkRateLimit, getClientIp } from '@/lib/ratelimit/memoryRateLimit';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.success) {
    return NextResponse.json({ error: 'Rate limit reached. Please wait.' }, { status: 429 });
  }

  try {
    const { destination, category, persona } = await req.json();

    if (!destination) {
      return NextResponse.json({ error: 'Destination parameter is required.' }, { status: 400 });
    }

    const placesData = await fetchGooglePlaces(destination, category, persona);

    if (placesData.missingApiKey) {
      return NextResponse.json(
        {
          destination,
          places: [],
          missingApiKey: true,
          error: placesData.error || 'Google Places API key is missing. Set GOOGLE_PLACES_API_KEY to load real places.',
        },
        { status: 200 } // Return 200 with structured missingApiKey flag so UI displays honest status
      );
    }

    if (placesData.error && placesData.places.length === 0) {
      return NextResponse.json({ error: placesData.error }, { status: 502 });
    }

    return NextResponse.json(placesData);
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error querying places' }, { status: 500 });
  }
}
