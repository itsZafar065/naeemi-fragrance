import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { serverErrorResponse } from "@/lib/api-response";
import { getDb } from "@/lib/db";
import { sanitizeInput } from "@/lib/security";
import { getPusherServer } from "@/lib/pusher";
import { verifyAdminToken } from "@/lib/auth";

function revalidateStorefront(productId?: string) {
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/wishlist");
  revalidatePath("/sitemap.xml");
  if (productId) {
    revalidatePath(`/product/${productId}`);
  }
}

// GET all products
export async function GET() {
  try {
    const db = await getDb();
    const products = await db.collection("products").find({}, { projection: { _id: 0 } }).toArray();
    return NextResponse.json(products, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch {
    return serverErrorResponse("/api/products");
  }
}

// POST create new product
export async function POST(request: Request) {
  try {
    const admin = await verifyAdminToken(request);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Role check: Only Owner and Admin can create products
    if (admin.role !== "Owner" && admin.role !== "Admin") {
      return NextResponse.json({ error: "Forbidden: Insufficient Permissions" }, { status: 403 });
    }

    const body = await request.json();
    const sanitizedBody = sanitizeInput(body);
    const { 
      name, 
      description, 
      price, 
      volume, 
      type, 
      category, 
      topNotes, 
      heartNotes, 
      baseNotes, 
      stock, 
      imageUrl,
      sku,
      longDescription,
      regularPrice,
      salePrice,
      variants
    } = sanitizedBody;

    if (!name || !price || !volume) {
      return NextResponse.json({ error: "Missing required product fields" }, { status: 400 });
    }

    const db = await getDb();
    const newProduct = {
      id: Date.now().toString(),
      name,
      sku: sku || "",
      description,
      longDescription: longDescription || "",
      price: Number(price),
      regularPrice: regularPrice ? Number(regularPrice) : null,
      salePrice: salePrice ? Number(salePrice) : null,
      volume,
      type,
      category,
      topNotes: Array.isArray(topNotes) ? topNotes : [],
      heartNotes: Array.isArray(heartNotes) ? heartNotes : [],
      baseNotes: Array.isArray(baseNotes) ? baseNotes : [],
      stock: Number(stock) || 0,
      rating: 5.0,
      imageUrl: imageUrl || "linear-gradient(135deg, #ffd3b6 0%, #ff8b94 100%)",
      variants: Array.isArray(variants) ? variants : [],
    };

    await db.collection("products").insertOne(newProduct);

    // Logging activity log
    await db.collection("logs").insertOne({
      action: "Create Product",
      user: "[REDACTED]",
      role: admin.role,
      date: new Date().toISOString(),
      details: `Created new perfume listing: ${name} (${volume}).`,
    });

    // Real-time synchronization broadcast via Pusher
    const pusher = getPusherServer();
    if (pusher) {
      await pusher.trigger("naeemi-channel", "product-catalog-updated", {
        action: "create",
        product: newProduct
      }).catch(() => console.error("Pusher trigger failed."));
    }

    revalidateStorefront(newProduct.id);
    return NextResponse.json({ success: true, product: newProduct });
  } catch {
    return serverErrorResponse("/api/products");
  }
}

// PUT update product stock or pricing
export async function PUT(request: Request) {
  try {
    const admin = await verifyAdminToken(request);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Role check: Owner, Admin, and Manager can edit/restock products
    if (admin.role !== "Owner" && admin.role !== "Admin" && admin.role !== "Manager") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const sanitizedBody = sanitizeInput(body);
    const { id, ...updates } = sanitizedBody;

    if (!id) {
      return NextResponse.json({ error: "Missing product id" }, { status: 400 });
    }

    const db = await getDb();
    const result = await db.collection("products").updateOne({ id: id.toString() }, { $set: updates });

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Fetch the updated product details to broadcast complete settings
    const updatedProduct = await db.collection("products").findOne({ id: id.toString() });

    // Format clean readable details for logging
    const changes: string[] = [];
    if (updates.name) changes.push(`Name: "${updates.name}"`);
    if (updates.price !== undefined) changes.push(`Price: Rs. ${Number(updates.price).toLocaleString()}`);
    if (updates.regularPrice !== undefined) changes.push(`Regular: Rs. ${Number(updates.regularPrice).toLocaleString()}`);
    if (updates.salePrice !== undefined) changes.push(`Sale: Rs. ${Number(updates.salePrice).toLocaleString()}`);
    if (updates.stock !== undefined) changes.push(`Stock: ${updates.stock} units`);
    if (updates.sku !== undefined) changes.push(`SKU: "${updates.sku}"`);
    if (updates.volume !== undefined) changes.push(`Volume: "${updates.volume}"`);
    
    const detailsText = `Updated "${updatedProduct?.name || id}": ${changes.length > 0 ? changes.join(", ") : "no text modifications"}.`;

    // Logging activity log
    await db.collection("logs").insertOne({
      action: "Update Product",
      user: "[REDACTED]",
      role: admin.role,
      date: new Date().toISOString(),
      details: detailsText,
    });

    // Real-time synchronization broadcast via Pusher
    const pusher = getPusherServer();
    if (pusher && updatedProduct) {
      await pusher.trigger("naeemi-channel", "product-catalog-updated", {
        action: "update",
        product: updatedProduct
      }).catch(() => console.error("Pusher trigger failed."));
    }

    revalidateStorefront(id.toString());
    return NextResponse.json({ success: true });
  } catch {
    return serverErrorResponse("/api/products");
  }
}

// DELETE product listing
export async function DELETE(request: Request) {
  try {
    const admin = await verifyAdminToken(request);
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Role check: Only Owner and Admin can delete listings
    if (admin.role !== "Owner" && admin.role !== "Admin") {
      return NextResponse.json({ error: "Forbidden: Insufficient Permissions" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing product id" }, { status: 400 });
    }

    const db = await getDb();
    const product = await db.collection("products").findOne({ id: id.toString() });
    
    const result = await db.collection("products").deleteOne({ id: id.toString() });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Logging activity log
    await db.collection("logs").insertOne({
      action: "Delete Product",
      user: "[REDACTED]",
      role: admin.role,
      date: new Date().toISOString(),
      details: `Deleted perfume listing: ${product?.name || "ID " + id}.`,
    });

    // Real-time synchronization broadcast via Pusher
    const pusher = getPusherServer();
    if (pusher) {
      await pusher.trigger("naeemi-channel", "product-catalog-updated", {
        action: "delete",
        productId: id
      }).catch(() => console.error("Pusher trigger failed."));
    }

    revalidateStorefront(id);
    return NextResponse.json({ success: true });
  } catch {
    return serverErrorResponse("/api/products");
  }
}
