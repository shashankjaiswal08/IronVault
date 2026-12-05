"use server";
import { auth, currentUser } from "@clerk/nextjs/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

/**
 * Verifies the active Clerk session on the server and upserts
 * the authenticated user's details into MongoDB `users` collection.
 */
export async function syncAuthenticatedUser() {
  const { isAuthenticated, userId, sessionClaims } = await auth();
  if (!isAuthenticated || !userId) {
    return null;
  }

  const clerkUser = await currentUser();
  if (!clerkUser) {
    return null;
  }

  const primaryEmail =
    clerkUser.emailAddresses?.find(
      (e) => e.id === clerkUser.primaryEmailAddressId,
    )?.emailAddress ||
    clerkUser.emailAddresses?.[0]?.emailAddress ||
    "";

  if (!primaryEmail) {
    return null;
  }

  const role =sessionClaims?.metadata?.role === "admin" || clerkUser.publicMetadata?.role === "admin" ? "admin" : "user";

  await connectDB();

  const savedUser = await User.findOneAndUpdate(
    { clerkId: userId },
    {
      $set: {
        clerkId: userId,
        email: primaryEmail.toLowerCase(),
        firstName: clerkUser.firstName || "",
        lastName: clerkUser.lastName || "",
        imageUrl: clerkUser.imageUrl || "",
        role,
        lastLoginAt: new Date(),
      },
      $inc: { loginCount: 1 },
    },
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    },
  ).lean();

  return savedUser;
}
