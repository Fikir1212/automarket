import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { storeName, description, phone, location } = await req.json();

    const existingDealer = await prisma.dealer.findUnique({
      where: { userId: user.id },
    });

    if (existingDealer) {
      return NextResponse.json({ error: "You already have a dealership" }, { status: 400 });
    }

    const dealer = await prisma.dealer.create({
      data: {
        userId: user.id,
        storeName,
        description,
        phone,
        location,
        status: "PENDING", // <-- NOT approved yet
      },
    });

    // Do NOT change user role to DEALER here — only admin approval does that

    return NextResponse.json({ message: "Dealership request submitted!", dealer }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}