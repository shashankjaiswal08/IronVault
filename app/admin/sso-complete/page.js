import { Suspense } from "react";
import { redirect } from "next/navigation";
import { syncAuthenticatedUser } from "@/lib/syncUser";

async function SyncAndRedirect() {
  const user = await syncAuthenticatedUser();
  if (!user) {
    redirect("/admin/sign-in");
  }
  redirect("/admin");
}

export default function SSOCompletePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
      <Suspense fallback={<span>Securing Vault Session...</span>}>
        <SyncAndRedirect />
      </Suspense>
    </div>
  );
}


