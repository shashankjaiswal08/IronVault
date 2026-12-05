import { Suspense } from "react";
import CustomSignIn from "@/components/admin/CustomSignIn";

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Vault Access...
        </div>
      }
    >
      <CustomSignIn />
    </Suspense>
  );
}
