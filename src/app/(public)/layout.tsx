import ChatWidget from "@/components/chat/ChatWidget";
import MobileBottomBar from "@/components/layouts/public/MobileBottomBar";
import PublicFooter from "@/components/layouts/public/PublicFooter";
import PublicNavbar from "@/components/layouts/public/PublicNavbar";
import type { ReactNode } from "react";



interface Props {
  children: ReactNode;
}

export default function PublicLayout({
  children,
}: Props) {
  return (
    <>
      <PublicNavbar />
      <main>{children}</main>
      <PublicFooter />
      <MobileBottomBar />
      <ChatWidget />
    </>
    // <>
    //   <PublicNavbar />
    //   <main>{children}</main>
    //   <PublicFooter />
    // </>
  );
}