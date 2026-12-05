import { UserProfile } from "@clerk/nextjs";
import { Suspense } from "react";
import { dark } from "@clerk/ui/themes";

const UserProfilePage = () => (
  <Suspense fallback={<span>Loading Your Profile...</span>}>
    <div className="flex items-center justify-center font-bio-rhyme">
      <UserProfile
        appearance={{
          theme: dark,
          variables: {
            colorBackground: "#0a0a0a",
            colorForeground: "#ededed",
            colorPrimary: "#a7e400",
            colorShadow: "rgba(0, 0, 0, 0.5)",
            colorBorder: "white",
            borderRadius: "6px",
          },
        }}
      />
    </div>
  </Suspense>
);

export default UserProfilePage;

