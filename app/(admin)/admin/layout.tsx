"use client";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import "./admin-globals.css";
import { useAdminRedirect } from "@/hooks/useAdminRedirect";
import { AdminSidebar } from "@/components/AdminSidebar";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products/new": "Add Product",
  "/admin/categories": "Categories",
  "/admin/orders": "Orders", // add this
};

// function getPageTitle(pathname: string): string {
//   if (pageTitles[pathname]) return pageTitles[pathname];
//   if (pathname.endsWith("/edit")) return "Edit Product";
//   return "Admin";
// }

function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.endsWith("/edit")) return "Edit Product";
  if (pathname.startsWith("/admin/orders/")) return "Order Details"; // add this
  return "Admin";
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, isLoaded, isAdmin } = useAdminRedirect();

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">
        Loading...
      </div>
    );
  }

  if (!isAdmin) return null; // redirect to "/" already in flight

  const title = getPageTitle(pathname);

  return (
    <div className={`${inter.variable}  admin-root`}>
      <TooltipProvider>
        <SidebarProvider>
          <AdminSidebar />
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4"
              />
              <div className="flex justify-between w-full items-center">
                <h1 className="text-sm font-medium">{title}</h1>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground hidden sm:block">
                    Welcome back,{" "}
                    <span className="font-medium text-foreground">
                      {user?.firstName || "Admin"}
                    </span>
                  </span>
                  <UserButton />
                </div>
              </div>
            </header>
            {children}
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </div>
  );
}
