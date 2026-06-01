import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";
import QueryProvider from "@/components/providers/QueryProvider";
import { prisma } from "@/lib/prisma";
import "./globals.css";

const isClerkConfigured = 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY !== "pk_test_..." &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("...");

function OptionalClerkProvider({ children }: { children: React.ReactNode }) {
  if (!isClerkConfigured) {
    return <>{children}</>;
  }
  return <ClerkProvider>{children}</ClerkProvider>;
}

export const metadata: Metadata = {
  title: {
    default: "Sandeep Chavhan — UI/UX Designer & Developer",
    template: "%s | Sandeep Chavhan",
  },
  description:
    "Portfolio of Sandeep Chavhan — a UI/UX Designer and Developer crafting premium digital experiences at the intersection of design and engineering.",
  keywords: ["UI/UX Designer", "Developer", "Portfolio", "Sandeep Chavhan", "Next.js", "Figma"],
  authors: [{ name: "Sandeep Chavhan" }],
  creator: "Sandeep Chavhan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    title: "Sandeep Chavhan — UI/UX Designer & Developer",
    description: "Premium portfolio showcasing UI/UX design and full-stack development work.",
    siteName: "Sandeep Chavhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandeep Chavhan — UI/UX Designer & Developer",
    description: "Premium portfolio showcasing UI/UX design and full-stack development work.",
    creator: "@sandeepchavhan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = await prisma.siteConfig.findUnique({
    where: { id: "site-config" },
  });
  const logoUrl = config?.logoUrl || "/logo-new.png";

  return (
    <OptionalClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href={logoUrl} />
        </head>
        <body className="noise">
          <QueryProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#141416",
                  color: "#fafaf9",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "12px",
                  fontSize: "0.875rem",
                },
              }}
            />
          </QueryProvider>
        </body>
      </html>
    </OptionalClerkProvider>
  );
}
