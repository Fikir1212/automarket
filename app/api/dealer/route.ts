import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const dealer = await prisma.dealer.findUnique({
      where: { userId: user.id },
    });

    if (!dealer) {
      return NextResponse.json({ error: "Dealer not found" }, { status: 404 });
    }

    const { storeName, phone, location, description } = await req.json();

    const updated = await prisma.dealer.update({
      where: { id: dealer.id },
      data: { storeName, phone, location, description },
    });

    return NextResponse.json({ message: "Updated", dealer: updated });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}