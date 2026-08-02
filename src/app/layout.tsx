import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "dotSkills",
    template: "%s | dotSkills",
  },
  description: "Modern Software Company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={inter.variable}
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <TooltipProvider>
          {children}
          <Toaster richColors position="top-right" />
        </TooltipProvider>
      </body>
    </html>
  );
}
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";

// import "./globals.css";

// import { TooltipProvider } from "@/components/ui/tooltip";
// import { Toaster } from "@/components/ui/sonner";

// const geistSans = Geist({
//   subsets: ["latin"],
//   variable: "--font-sans",
//   display: "swap",
// });

// const geistMono = Geist_Mono({
//   subsets: ["latin"],
//   variable: "--font-geist-mono",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: {
//     default: "dotSkills",
//     template: "%s | dotSkills",
//   },
//   description: "Modern Software Company",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`${geistSans.variable} ${geistMono.variable}`}
//     >
//       <body className="min-h-screen bg-background font-sans antialiased">
//         <TooltipProvider>
//           {children}
//           <Toaster richColors position="top-right" />
//         </TooltipProvider>
//       </body>
//     </html>
//   );
// }



// dotskills/
// │
// ├── .github/
// │   └── workflows/
// │       └── ci.yml
// │
// ├── .husky/
// │
// ├── public/
// │   ├── images/
// │   ├── icons/
// │   ├── logos/
// │   ├── fonts/
// │   ├── favicon.ico
// │   └── robots.txt
// │
// ├── src/
// │   ├── app/
// │   │   ├── (public)/
// │   │   │   ├── about/
// │   │   │   ├── contact/
// │   │   │   ├── courses/
// │   │   │   ├── page.tsx
// │   │   │   └── layout.tsx
// │   │   │
// │   │   ├── (auth)/
// │   │   │   ├── login/
// │   │   │   ├── register/
// │   │   │   ├── forgot-password/
// │   │   │   ├── verify-otp/
// │   │   │   ├── reset-password/
// │   │   │   └── layout.tsx
// │   │   │
// │   │   ├── (dashboard)/
// │   │   │   ├── admin/
// │   │   │   ├── teacher/
// │   │   │   ├── student/
// │   │   │   └── layout.tsx
// │   │   │
// │   │   ├── api/
// │   │   ├── globals.css
// │   │   ├── favicon.ico
// │   │   ├── layout.tsx
// │   │   ├── loading.tsx
// │   │   ├── error.tsx
// │   │   ├── not-found.tsx
// │   │   └── page.tsx
// │   │
// │   ├── assets/
// │   │   ├── images/
// │   │   ├── icons/
// │   │   ├── fonts/
// │   │   └── svg/
// │   │
// │   ├── components/
// │   │   ├── common/
// │   │   ├── shared/
// │   │   ├── layouts/
// │   │   ├── forms/
// │   │   ├── charts/
// │   │   ├── tables/
// │   │   ├── modals/
// │   │   ├── loaders/
// │   │   └── ui/
// │   │
// │   ├── config/
// │   │   ├── env.ts
// │   │   ├── routes.ts
// │   │   ├── site.ts
// │   │   └── navigation.ts
// │   │
// │   ├── constants/
// │   │   ├── roles.ts
// │   │   ├── permissions.ts
// │   │   ├── api.ts
// │   │   └── index.ts
// │   │
// │   ├── features/
// │   │   ├── auth/
// │   │   ├── user/
// │   │   ├── course/
// │   │   ├── payment/
// │   │   ├── teacher/
// │   │   ├── student/
// │   │   └── dashboard/
// │   │
// │   ├── hooks/
// │   │   ├── useAuth.ts
// │   │   ├── useDebounce.ts
// │   │   ├── usePagination.ts
// │   │   └── index.ts
// │   │
// │   ├── lib/
// │   │   ├── axios.ts
// │   │   ├── auth.ts
// │   │   ├── cookies.ts
// │   │   ├── storage.ts
// │   │   └── utils.ts
// │   │
// │   ├── middleware/
// │   │   ├── auth.ts
// │   │   └── role.ts
// │   │
// │   ├── providers/
// │   │   ├── ReduxProvider.tsx
// │   │   ├── QueryProvider.tsx
// │   │   ├── ThemeProvider.tsx
// │   │   ├── AuthProvider.tsx
// │   │   └── index.tsx
// │   │
// │   ├── redux/
// │   │   ├── api/
// │   │   │   ├── baseApi.ts
// │   │   │   └── endpoints/
// │   │   │
// │   │   ├── features/
// │   │   │   ├── authSlice.ts
// │   │   │   ├── themeSlice.ts
// │   │   │   └── userSlice.ts
// │   │   │
// │   │   ├── hooks.ts
// │   │   ├── store.ts
// │   │   └── rootReducer.ts
// │   │
// │   ├── services/
// │   │   ├── auth.service.ts
// │   │   ├── user.service.ts
// │   │   ├── course.service.ts
// │   │   └── payment.service.ts
// │   │
// │   ├── types/
// │   │   ├── auth.ts
// │   │   ├── api.ts
// │   │   ├── common.ts
// │   │   ├── course.ts
// │   │   └── user.ts
// │   │
// │   ├── utils/
// │   │   ├── formatDate.ts
// │   │   ├── formatCurrency.ts
// │   │   ├── debounce.ts
// │   │   ├── cn.ts
// │   │   └── helpers.ts
// │   │
// │   ├── validations/
// │   │   ├── auth.validation.ts
// │   │   ├── course.validation.ts
// │   │   └── common.validation.ts
// │   │
// │   ├── styles/
// │   │   ├── globals.css
// │   │   └── variables.css
// │   │
// │   └── middleware.ts
// │
// ├── .env.local
// ├── .env.example
// ├── .gitignore
// ├── components.json
// ├── eslint.config.mjs
// ├── next.config.ts
// ├── package.json
// ├── tsconfig.json
// ├── postcss.config.mjs
// ├── README.md
// └── LICENSE