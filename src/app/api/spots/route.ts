import { PREVIEW_SPOTS } from "@/lib/preview-spots";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new Response(null, { headers: corsHeaders });
}

export async function GET() {
  const spots = PREVIEW_SPOTS.map((spot) => ({
    id: spot.id,
    name: spot.name,
    note: spot.note,
    category: spot.category ?? null,
    lat: spot.lat,
    lng: spot.lng,
    photoUrl: spot.photoUrl ?? null,
    photoCredit: spot.photoCredit ?? null,
  }));

  return Response.json(spots, { headers: corsHeaders });
}
