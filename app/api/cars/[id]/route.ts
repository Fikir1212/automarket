import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Mark as SOLD / AVAILABLE
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const { status } = await req.json();

    const car = await prisma.car.findUnique({
      where: { id },
      include: { dealer: true },
    });

    if (!car) return NextResponse.json({ error: "Car not found" }, { status: 404 });
    if (car.dealer.userId !== user.id) {
      return NextResponse.json({ error: "Not your car" }, { status: 403 });
    }

    const updated = await prisma.car.update({
      where: { id },
      data: {
        status,
        soldAt: status === "SOLD" ? new Date() : null,
      },
    });

    return NextResponse.json({ message: "Updated", car: updated });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

// Edit car details
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();

    const car = await prisma.car.findUnique({
      where: { id },
      include: { dealer: true },
    });

    if (!car) return NextResponse.json({ error: "Car not found" }, { status: 404 });
    if (car.dealer.userId !== user.id) {
      return NextResponse.json({ error: "Not your car" }, { status: 403 });
    }

    const updated = await prisma.car.update({
      where: { id },
      data: {
        name: body.name,
        brand: body.brand,
        model: body.model,
        year: Number(body.year),
        mileage: Number(body.mileage),
        price: Math.round(Number(body.price) * 100),
        description: body.description,
      },
    });

    return NextResponse.json({ message: "Updated", car: updated });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}

// Delete car
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;

    const car = await prisma.car.findUnique({
      where: { id },
      include: { dealer: true },
    });

    if (!car) return NextResponse.json({ error: "Car not found" }, { status: 404 });
    if (car.dealer.userId !== user.id) {
      return NextResponse.json({ error: "Not your car" }, { status: 403 });
    }

    await prisma.car.delete({ where: { id } });

    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}