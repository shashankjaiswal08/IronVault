import Navbar from "@/components/Navbar";
import { EntranceProvider } from "@/components/EntranceContext";
import VaultEntrance from "@/components/VaultEntrance";
import SmoothScrollWrapper from "@/components/SmoothScrollWrapper";

export default function Publiclayout({ children }) {
  return (
    <EntranceProvider>
      <VaultEntrance />
      <Navbar />
      <SmoothScrollWrapper>{children}</SmoothScrollWrapper>
    </EntranceProvider>
  );
}
