import { NextResponse } from "next/server";

// Gracefully handle browser-extension requests (e.g. Fatkun Batch Image Downloader)
// to prevent console 404 noise when extensions probe /api/ext/*
export async function GET() {
  return NextResponse.json({ status: "ok", message: "Handled" }, { status: 200 });
}

export async function POST() {
  return NextResponse.json({ status: "ok", message: "Handled" }, { status: 200 });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
