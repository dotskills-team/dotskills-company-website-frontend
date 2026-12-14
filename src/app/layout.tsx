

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

const GTM_ID = "GTM-NLWTRKZH";

export const metadata: Metadata = {
  title: "DotSkills",
  description: "DotSkills company website",
  verification: {
    // One code per Search Console owner; removing one can unverify that owner
    google: [
      "ahLNL0NPboI3QKLnu7kdSZYZZnVS5NPRvZMseFtOTYw",
      "vkPH-3F0xvPxSigPHFJ54SPgj0pKzAP06scrLU6gPKA",
    ],
  },
};

// Development only: some browser extensions add this attribute to every <div>
// before React starts, which shows up as a false hydration error.
const STRIP_EXTENSION_ATTRIBUTES = `(() => {
  const name = "bis_skin_checked";
  const clean = () => document.querySelectorAll("[" + name + "]").forEach((el) => el.removeAttribute(name));
  const observer = new MutationObserver(clean);
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: [name] });
  clean();
  addEventListener("load", () => setTimeout(() => observer.disconnect(), 5000));
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      {process.env.NODE_ENV === "development" && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: STRIP_EXTENSION_ATTRIBUTES }} />
        </head>
      )}
      <GoogleTagManager gtmId={GTM_ID} />
      {/* Extensions also add attributes to <body>; this only covers that one tag */}
      <body className={inter.className} suppressHydrationWarning>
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

