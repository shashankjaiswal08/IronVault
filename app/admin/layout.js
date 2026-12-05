import { ClerkProvider } from "@clerk/nextjs";

export const metadata = {
  title: "IRONVAULT — Admin Portal",
  description: "IronVault Administration & Inquiry Management",
};

export default function AdminRootLayout({ children }) {
  return (
    <ClerkProvider
      signInUrl="/admin/sign-in"
      signUpUrl="/admin/sign-up"
      signInFallbackRedirectUrl="/admin/sso-complete"
      signUpFallbackRedirectUrl="/admin/sso-complete"
    >
      {children}
    </ClerkProvider>
  );
}
