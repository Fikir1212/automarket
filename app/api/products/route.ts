import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const dealer = await prisma.dealer.findUnique({
      where: { userId: user.id },
    });

    if (!dealer) {
      return NextResponse.json({ error: "You must be a dealer first" }, { status: 403 });
    }

    if (dealer.status !== "APPROVED") {
      return NextResponse.json(
        { error: "Your dealership is pending approval" },
        { status: 403 }
      );
    }

    const { name, brand, model, year, mileage, price, description, images } = await req.json();

    const car = await prisma.car.create({
      data: {
        dealerId: dealer.id,
        name,
        brand,
        model,
        year: Number(year),
        mileage: Number(mileage),
        price: Math.round(Number(price) * 100),
        description,
        images: images || [],
      },
    });

    return NextResponse.json({ message: "Car added!", car }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}