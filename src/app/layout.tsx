import type { Metadata } from "next";

import { AuthProvider } from "@/providers/auth-provider.js";
import { QueryProvider } from "@/providers/query-provider.js";

import "./globals.css";

export const metadata: Metadata = {
  title: "DotSkills",
  description: "DotSkills company website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AuthProvider>{children}</AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}