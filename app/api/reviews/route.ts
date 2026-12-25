import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { dealerId, rating, comment } = await req.json();

    if (!dealerId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
    }

    const dealer = await prisma.dealer.findUnique({ where: { id: dealerId } });
    if (!dealer) {
      return NextResponse.json({ error: "Dealer not found" }, { status: 404 });
    }

    // Check if this user already reviewed this dealer
    const existing = await prisma.review.findUnique({
      where: {
        dealerId_userId: {
          dealerId,
          userId: user.id,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ error: "You already reviewed this dealer" }, { status: 400 });
    }

    const review = await prisma.review.create({
      data: {
        dealerId,
        userId: user.id,
        rating: Number(rating),
        comment,
      },
    });

    return NextResponse.json({ message: "Review submitted", review }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}