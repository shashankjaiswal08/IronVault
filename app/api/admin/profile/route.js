import { NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { z } from "zod";
import connectDB from "@/lib/db";
import User from "@/models/User";

const profileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
});

export async function PATCH(request) {
  try {
    const { isAuthenticated, userId, sessionClaims } = await auth();
    if (!isAuthenticated || !userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }
    if (sessionClaims?.metadata?.role !== "admin") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid first and last names.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const client = await clerkClient();
    const updatedClerkUser = await client.users.updateUser(userId, {
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
    });

    await connectDB();
    await User.findOneAndUpdate(
      { clerkId: userId },
      {
        $set: {
          firstName: updatedClerkUser.firstName || parsed.data.firstName,
          lastName: updatedClerkUser.lastName || parsed.data.lastName,
        },
      },
    );

    return NextResponse.json({
      success: true,
      user: {
        firstName: updatedClerkUser.firstName,
        lastName: updatedClerkUser.lastName,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update profile." },
      { status: 500 },
    );
  }
}
