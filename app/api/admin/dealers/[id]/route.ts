import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ADMIN_EMAIL = "fikir123@gmail.com"; // <-- change to your email

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user || user.email !== ADMIN_EMAIL) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await params;
    const { status } = await req.json();

    const dealer = await prisma.dealer.update({
      where: { id },
      data: { status },
    });

    if (status === "APPROVED") {
      await prisma.user.update({
        where: { id: dealer.userId },
        data: { role: "DEALER" },
      });
    }

    return NextResponse.json({ message: "Updated", dealer });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}