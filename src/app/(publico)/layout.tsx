import type { ReactNode } from "react";
import { Footer } from "@/shared/ui/Footer";
import { PresentacionPublica } from "./_components/PresentacionPublica";

export default function PublicoLayout({ children }: { children: ReactNode }) {
  return <PresentacionPublica footer={<Footer />}>{children}</PresentacionPublica>;
}
