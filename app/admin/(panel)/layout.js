import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import UnauthorizedCard from "@/components/admin/UnauthorizedCard";

async function AdminShell({ children }) {
  const { isAuthenticated, sessionClaims } = await auth();
  if (!isAuthenticated) {
    redirect("/admin/sign-in");
  }

  const clerkUser = await currentUser();
  const primaryEmail =
    clerkUser?.emailAddresses?.find(
      (e) => e.id === clerkUser.primaryEmailAddressId,
    )?.emailAddress ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    "";

  if (sessionClaims?.metadata?.role !== "admin") {
    return <UnauthorizedCard email={primaryEmail} />;
  }

  const serializedUser = {
    firstName: clerkUser?.firstName || "",
    lastName: clerkUser?.lastName || "",
    email: primaryEmail,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col lg:flex-row">
      <AdminSidebar user={serializedUser} />
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {children}
      </main>
    </div>
  );
}

export default function AdminPanelLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Admin Portal...
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
