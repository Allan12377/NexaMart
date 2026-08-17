import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();

    const { orderId, status } = body;

    const validStatuses = [
      "PENDING",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
    ];

    if (!orderId || !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid order ID or status." },
        { status: 400 }
      );
    }

    const order = await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        status,
      },
      include: {
        items: true,
        payment: true,
      },
    });

    return NextResponse.json({
      message: "Order status updated successfully.",
      order,
    });
  } catch (error) {
    console.error("Status update error:", error);

    return NextResponse.json(
      {
        error: "Failed to update order status.",
      },
      { status: 500 }
    );
  }
}