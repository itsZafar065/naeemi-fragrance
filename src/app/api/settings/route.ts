import { NextResponse } from "next/server";
import { serverErrorResponse } from "@/lib/api-response";
import { getDb } from "@/lib/db";
import { sanitizeInput } from "@/lib/security";
import { verifyAdminToken } from "@/lib/auth";

// GET settings (Public - strips internal admin fields)
export async function GET() {
  try {
    const db = await getDb();
    const settings = await db
      .collection("settings")
      .findOne({}, { projection: { _id: 0, adminUsers: 0 } });
    return NextResponse.json(settings || {}, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch {
    return serverErrorResponse("/api/settings");
  }
}

// POST/PUT save settings (Owner/Admin only)
export async function POST(request: Request) {
  try {
    const admin = await verifyAdminToken(request);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (admin.role !== "Owner" && admin.role !== "Admin") {
      return NextResponse.json({ error: "Forbidden: Insufficient Permissions" }, { status: 403 });
    }

    const body = await request.json();
    const sanitizedBody = sanitizeInput(body);
    delete sanitizedBody._id; // Strip immutable _id field to prevent update error

    const db = await getDb();
    
    // Find the first settings document and update it, or insert if none exists
    const result = await db.collection("settings").findOneAndUpdate(
      {},
      { $set: sanitizedBody },
      { upsert: true, returnDocument: "after" }
    );

    // Logging activity log
    await db.collection("logs").insertOne({
      action: "Update Settings",
      user: "[REDACTED]",
      role: admin.role,
      date: new Date().toISOString(),
      details: "Updated global store settings and layout metadata values.",
    });

    return NextResponse.json({ success: true, settings: result });
  } catch (error: any) {
    return serverErrorResponse("/api/settings");
  }
}

export async function PUT(request: Request) {
  return POST(request);
}
