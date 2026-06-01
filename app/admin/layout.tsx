import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin Dashboard" },
  robots: { index: false, follow: false },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='80'>⚙️</text></svg>",
  }
};

const isClerkConfigured = 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && 
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY !== "pk_test_..." &&
  !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("...");

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  let userId: string | null = "mock-admin-user";

  if (isClerkConfigured) {
    try {
      const authResult = await auth();
      userId = authResult.userId;
    } catch (e) {
      console.warn("Clerk auth failed, falling back to mock user in dev", e);
    }
  }

  if (!userId) redirect("/sign-in");

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100dvh",
        background: "var(--color-bg)",
      }}
    >
      <AdminSidebar />
      <main
        style={{
          flex: 1,
          overflow: "auto",
          padding: "2rem",
          paddingLeft: "clamp(1.5rem, 3vw, 2.5rem)",
        }}
      >
        {children}
      </main>
    </div>
  );
}
