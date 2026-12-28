import { NextRequest, NextResponse } from "next/server";

// Firebase Storage doesn't send Access-Control-Allow-Origin by default (no
// bucket CORS config exists for this project, and setting one needs gsutil/
// gcloud — not available in this deploy pipeline). Plain <img> tags don't
// care, but src/lib/embedGenerator.ts's renderBadgeToCanvas() draws images
// onto a <canvas> and then reads it back out via toDataURL() for the PNG
// export — that needs crossOrigin="anonymous" on the <img>, which in turn
// needs the *server* to send CORS headers, or the canvas is "tainted" and
// toDataURL() throws. Proxying through our own origin sidesteps the whole
// problem: the browser sees a same-origin request, no CORS header needed at
// all (see loadImage() in embedGenerator.ts, the only caller of this route).
//
// Strictly allow-listed to our own Storage bucket, images only: anything this
// route returns runs on the liveclub.app origin, and anyone can put arbitrary
// files into a bucket of their own.
const ALLOWED_HOST = "firebasestorage.googleapis.com";
const ALLOWED_PATH = `/v0/b/${process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET}/o/`;
const ALLOWED_TYPES = /^image\/(png|jpeg|webp|gif|svg\+xml)\b/;

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("url");
  if (!target) {
    return NextResponse.json({ error: "Missing url parameter." }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: "Invalid url parameter." }, { status: 400 });
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== ALLOWED_HOST || !parsed.pathname.startsWith(ALLOWED_PATH)) {
    return NextResponse.json({ error: "URL host not allowed." }, { status: 400 });
  }

  const upstream = await fetch(parsed.toString(), { redirect: "error" });
  const contentType = upstream.headers.get("Content-Type") ?? "";
  if (!upstream.ok || !upstream.body || !ALLOWED_TYPES.test(contentType)) {
    return NextResponse.json({ error: "Upstream fetch failed." }, { status: 502 });
  }

  return new NextResponse(upstream.body, {
    headers: {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
      // Neutralises scripts inside an SVG opened directly.
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      // Storage download URLs are already unique-per-upload (see the
      // timestamp-prefixed filenames club logo uploads use) — safe to cache
      // for a while rather than re-fetching on every flyer regeneration.
      "Cache-Control": "public, max-age=3600",
    },
  });
}
