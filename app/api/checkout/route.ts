import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "You must be logged in to buy" }, { status: 401 });
    }

    const { productId, quantity } = await req.json();

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (product.stock < quantity) {
      return NextResponse.json({ error: "Not enough stock available" }, { status: 400 });
    }

    // The Transaction (All or nothing!)
    const order = await prisma.$transaction(async (tx) => {
      // Step A: Deduct the stock
      await tx.product.update({
        where: { id: productId },
        data: { stock: product.stock - quantity },
      });

      // Step B: Create the Order and OrderItem
      const newOrder = await tx.order.create({
        data: {
          customerId: user.id,
          total: product.price * quantity,
          status: "PAID",
          orderItems: {
            create: {
              productId: product.id,
              quantity: quantity,
              price: product.price,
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