import jwt, { type JwtPayload } from "jsonwebtoken";
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { requireServerEnv } from "@/lib/env";
import { isJwtRevoked } from "@/lib/auth-tokens";

const JWT_SECRET = requireServerEnv("JWT_SECRET");

export interface AdminJwtPayload extends JwtPayload {
  userId: string;
  email?: string;
  role?: string;
}

export interface CustomerJwtPayload extends JwtPayload {
  customerId: string;
  email?: string;
}

export interface VerifiedAdmin {
  userId: string;
  email: string;
  role: "Owner" | "Admin" | "Manager";
  name: string;
}

export interface VerifiedCustomer {
  customerId: string;
  email: string;
  name: string;
}

function getCookieValue(request: Request, cookieName: string): string | undefined {
  const cookieHeader = request.headers.get("cookie") || "";
  const prefix = `${cookieName}=`;
  const match = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

/**
 * Verifies the admin session cookie against JWT signature, revocation list, and DB user record.
 */
export async function verifyAdminToken(request: Request): Promise<VerifiedAdmin | null> {
  const sessionCookie = getCookieValue(request, "naeemi_session");
  if (!sessionCookie) return null;

  try {
    if (await isJwtRevoked(sessionCookie)) return null;
    const decoded = jwt.verify(sessionCookie, JWT_SECRET) as AdminJwtPayload;
    if (!decoded.userId || !ObjectId.isValid(decoded.userId)) return null;

    const db = await getDb();
    const dbUser = await db.collection("users").findOne({ _id: new ObjectId(decoded.userId) });
    if (!dbUser) return null;

    return {
      userId: decoded.userId,
      email: String(dbUser.email),
      role: dbUser.role as VerifiedAdmin["role"],
      name: String(dbUser.name),
    };
  } catch {
    return null;
  }
}

/**
 * Verifies the customer session cookie against JWT signature, revocation list, and DB customer record.
 */
export async function verifyCustomerToken(request: Request): Promise<VerifiedCustomer | null> {
  const sessionCookie = getCookieValue(request, "naeemi_customer_session");
  if (!sessionCookie) return null;

  try {
    if (await isJwtRevoked(sessionCookie)) return null;
    const decoded = jwt.verify(sessionCookie, JWT_SECRET) as CustomerJwtPayload;
    if (!decoded.customerId || !ObjectId.isValid(decoded.customerId)) return null;

    const db = await getDb();
    const customer = await db.collection("customers").findOne({ _id: new ObjectId(decoded.customerId) });
    if (!customer || customer.verified === false) return null;

    return {
      customerId: customer._id.toString(),
      email: String(customer.email),
      name: String(customer.name),
    };
  } catch {
    return null;
  }
}
