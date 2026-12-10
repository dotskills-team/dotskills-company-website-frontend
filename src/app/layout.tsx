

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";

import { AuthProvider } from "@/providers/auth-provider";
import { QueryProvider } from "@/providers/query-provider";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DotSkills",
  description: "DotSkills company website",
  verification: {
    google: "vkPH-3F0xvPxSigPHFJ54SPgj0pKzAP06scrLU6gPKA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-58VVVPTP" />
      <body className={inter.className}>
        <QueryProvider>
          <AuthProvider>{children}</AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}






// import type { Metadata } from "next";
// import { Inter } from "next/font/google";

// import { AuthProvider } from "@/providers/auth-provider";
// import { QueryProvider } from "@/providers/query-provider";

// import "./globals.css";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: "DotSkills",
//   description: "DotSkills company website",
//    verification: {
//     google: "vkPH-3F0xvPxSigPHFJ54SPgj0pKzAP06scrLU6gPKA",
//   },
// };



// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <QueryProvider>
//           <AuthProvider>{children}</AuthProvider>
//         </QueryProvider>
//       </body>
//     </html>
//   );
// }

