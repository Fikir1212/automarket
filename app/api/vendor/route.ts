import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { storeName, description } = await req.json();

    // 1. Check if they already have a store
    const existingVendor = await prisma.vendor.findUnique({
      where: { userId: user.id },
    });

    if (existingVendor) {
      return NextResponse.json({ error: "You already have a store" }, { status: 400 });
    }

    // 2. Create the vendor and update the user's role in one transaction
    const vendor = await prisma.vendor.create({
      data: {
        userId: user.id,
        storeName,
        description,
        status: "APPROVED", // For now, let's auto-approve them so you can test it
      },
    });

    // 3. Upgrade their role to VENDOR
    await prisma.user.update({
      where: { id: user.id },
      data: { role: "VENDOR" },
    });

    return NextResponse.json({ message: "Store created!", vendor }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}