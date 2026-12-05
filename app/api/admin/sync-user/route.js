import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { syncAuthenticatedUser } from "@/lib/syncUser";

export async function POST() {
  try {
    const { isAuthenticated, userId } = await auth();

    if (!isAuthenticated || !userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }

    const user = await syncAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unable to resolve user profile." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: String(user._id),
        clerkId: user.clerkId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        lastLoginAt: user.lastLoginAt,
      },
    });
  } catch (error) {
    console.error("Sync user error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to sync user." },
      { status: 500 },
    );
  }
}
