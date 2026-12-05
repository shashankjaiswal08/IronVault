import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import SettingsPanel from "@/components/admin/SettingsPanel";

async function SettingsContent() {
  const { userId, sessionClaims } = await auth();
  const clerkUser = await currentUser();

  const primaryEmail =
    clerkUser?.emailAddresses?.find(
      (e) => e.id === clerkUser.primaryEmailAddressId,
    )?.emailAddress ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    "";

  await connectDB();
  const dbUser = userId
    ? await User.findOne({ clerkId: userId }).lean()
    : null;

  const profile = {
    clerkId: userId || "",
    firstName: clerkUser?.firstName || dbUser?.firstName || "",
    lastName: clerkUser?.lastName || dbUser?.lastName || "",
    email: primaryEmail,
    role: sessionClaims?.metadata?.role || dbUser?.role || "admin",
    loginCount: dbUser?.loginCount ?? 1,
    lastLoginAt: dbUser?.lastLoginAt
      ? new Date(dbUser.lastLoginAt).toISOString()
      : "",
  };

  return (
    <div className="space-y-8 font-bio-rhyme">
      <div className="border-b border-accent/20 pb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">
          Configuration
        </p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-white/55">
          Manage your IronVault administrator profile and active session.
        </p>
      </div>

      <SettingsPanel profile={profile} />
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Settings...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}
