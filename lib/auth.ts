import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { prisma } from "./prisma";

const JWT_SECRET = new TextEncoder().encode("super-secret-key-change-me");

export async function getCurrentUser() {
  try {
    // 1. Get the cookie from the server
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;

    if (!token) return null;

    // 2. Verify the token is valid and hasn't been tampered with
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const userId = payload.userId as string;

    // 3. Get the user from the database
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, role: true } // Don't send the password hash!
    });

    return user;
  } catch (error) {
    return null; // If token is invalid, return null (guest)
  }
}