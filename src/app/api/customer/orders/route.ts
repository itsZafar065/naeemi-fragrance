import { NextResponse } from "next/server";
import { serverErrorResponse } from "@/lib/api-response";
import { getDb } from "@/lib/db";
import { verifyCustomerToken } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const customer = await verifyCustomerToken(request);
    if (!customer) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const db = await getDb();

    // Find only orders explicitly tied to this authenticated customer account.
    const orders = await db
      .collection("orders")
      .find(
        { customerId: customer.customerId },
        {
          projection: {
            _id: 0,
            id: 1,
            customerName: 1,
            customerEmail: 1,
            customerPhone: 1,
            customerAddress: 1,
            items: 1,
            totalAmount: 1,
            status: 1,
            date: 1,
          }
        }
      )
      .sort({ date: -1 })
      .toArray();

    return NextResponse.json({ success: true, orders });
  } catch {
    return serverErrorResponse("/api/customer/orders");
  }
}
