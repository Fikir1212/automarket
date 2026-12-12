import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find the vendor profile for this user
    const vendor = await prisma.vendor.findUnique({
      where: { userId: user.id },
    });

    if (!vendor) {
      return NextResponse.json({ error: "You must be a vendor first" }, { status: 403 });
    }

    const { name, description, price, stock } = await req.json();

    // Create the product in the database
    const product = await prisma.product.create({
      data: {
        vendorId: vendor.id,
        name,
        description,
        price: Math.round(Number(price) * 100), // Convert dollars to cents!
        stock: Number(stock),
      },
    });

    return NextResponse.json({ message: "Product added!", product }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}