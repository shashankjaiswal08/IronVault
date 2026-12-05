import { Suspense } from "react";
import CustomSignUp from "@/components/admin/CustomSignUp";

export default function SignUpPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
          Loading Vault Registration...
        </div>
      }
    >
      <CustomSignUp />
    </Suspense>
  );
}
