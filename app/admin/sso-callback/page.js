import { Suspense } from "react";
import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function SSOCallbackPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-accent font-bio-rhyme text-sm uppercase tracking-widest">
      <Suspense fallback={<span>Completing authentication...</span>}>
        <AuthenticateWithRedirectCallback
          signInForceRedirectUrl="/admin/sso-complete"
          signUpForceRedirectUrl="/admin/sso-complete"
        />
      </Suspense>
    </div>
  );
}
