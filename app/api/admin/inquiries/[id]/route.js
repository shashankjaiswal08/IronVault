import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Inquiry from "@/models/Inquiry";

const updateStatusSchema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

async function requireAdmin() {
  const { isAuthenticated, sessionClaims } = await auth();
  if (!isAuthenticated) {
    return { error: NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 }) };
  }
  if (sessionClaims?.metadata?.role !== "admin") {
    return { error: NextResponse.json({ success: false, message: "Forbidden" }, { status: 403 }) };
  }
  return { error: null };
}

export async function PATCH(request, context) {
  try {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid inquiry ID." },
        { status: 400 },
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = updateStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid status value." },
        { status: 400 },
      );
    }

    await connectDB();
    const updated = await Inquiry.findByIdAndUpdate(
      id,
      { status: parsed.data.status },
      { new: true },
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Inquiry not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      inquiry: {
        ...updated,
        _id: String(updated._id),
      },
    });
  } catch (err) {
    console.error("Update inquiry error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to update inquiry." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request, context) {
  try {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid inquiry ID." },
        { status: 400 },
      );
    }

    await connectDB();
    const deleted = await Inquiry.findByIdAndUpdate(id, { isDeleted: true }).lean();

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Inquiry not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      id: String(deleted._id),
    });
  } catch (err) {
    console.error("Delete inquiry error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to delete inquiry." },
      { status: 500 },
    );
  }
}
