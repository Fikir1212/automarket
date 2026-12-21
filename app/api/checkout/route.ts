import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "You must be logged in to buy" }, { status: 401 });
    }

    const { carId, quantity } = (await req.json()) as any;

    const car = await prisma.car.findUnique({
      where: { id: carId },
    });

    if (!car) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    if (car.status !== "AVAILABLE") {
      return NextResponse.json({ error: "This car is no longer available" }, { status: 400 });
    }

    const order = await prisma.$transaction(async (tx: any) => {
      await tx.car.update({
        where: { id: carId },
        data: { status: "SOLD" },
      });

      const newOrder = await tx.order.create({
        data: {
          customerId: user.id,
          total: car.price * quantity,
          status: "PAID",
          orderItems: {
            create: {
              carId: car.id,
              quantity: quantity,
              price: car.price,
            }
          }
        }
      });

      return newOrder;
    });

    return NextResponse.json({ message: "Order successful!", orderId: order.id }, { status: 201 });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Something went wrong during checkout" }, { status: 500 });
  }
}