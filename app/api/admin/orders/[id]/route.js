import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

const allowedStatuses = ["new", "reviewing", "quoted", "in_progress", "delivered", "canceled"];

export async function PATCH(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();

    const update = {};

    // Update status
    if (body.status !== undefined) {
      if (!allowedStatuses.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status" }, { status: 400 });
      }

      update.status = body.status;
    }

    // Update agreed price
    if (body.agreedPrice !== undefined) {
      if (body.agreedPrice !== null && (typeof body.agreedPrice !== "number" || !Number.isFinite(body.agreedPrice) || body.agreedPrice < 0)) {
        return NextResponse.json({ error: "Invalid agreed price" }, { status: 400 });
      }

      update.agreedPrice = body.agreedPrice;
    }

    // Update contract text
    if (body.contractText !== undefined) {
      if (typeof body.contractText !== "string") {
        return NextResponse.json({ error: "Invalid contract text" }, { status: 400 });
      }

      update.contractText = body.contractText.slice(0, 20000);
    }

    // Update contract description
    if (body.contractDescription !== undefined) {
      if (typeof body.contractDescription !== "string") {
        return NextResponse.json({ error: "Invalid contract description" }, { status: 400 });
      }

      update.contractDescription = body.contractDescription.slice(0, 5000);
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { $set: update },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Admin order update error:", error);

    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
