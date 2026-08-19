import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ref = searchParams.get('ref');

  if (!ref) {
    return new NextResponse('Photo reference parameter "ref" is required.', { status: 400 });
  }

  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey) {
    return new NextResponse('Google Places API key is not configured on server.', { status: 503 });
  }

  try {
    const googlePhotoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${encodeURIComponent(
      ref
    )}&key=${apiKey}`;

    const res = await fetch(googlePhotoUrl, {
      redirect: 'follow',
      headers: {
        'User-Agent': 'WASL-Server/1.0',
      },
    });

    if (!res.ok) {
      return new NextResponse(`Failed to fetch photo from Google: ${res.statusText}`, { status: res.status });
    }

    const contentType = res.headers.get('content-type') || 'image/jpeg';
    const imageBuffer = await res.arrayBuffer();

    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    });
  } catch (err: any) {
    return new NextResponse(`Error proxying image: ${err.message}`, { status: 500 });
  }
}
