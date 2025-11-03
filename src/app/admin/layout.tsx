'use client';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons";
import Link from "next/link";
import { LayoutDashboard, Newspaper, Folder, Wand2, Home } from "lucide-react";
import { DataStoreProvider } from "@/hooks/use-data-store.tsx";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DataStoreProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader className="border-b">
            <div className="flex items-center gap-2 p-2">
              <Logo className="w-7 h-7 text-sidebar-primary" />
              <span className="text-lg font-headline font-semibold">
                InfoFlow Admin
              </span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Dashboard">
                  <Link href="/admin">
                    <LayoutDashboard />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Articles">
                  <Link href="/admin/articles">
                    <Newspaper />
                    <span>Articles</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Categories">
                  <Link href="/admin/categories">
                    <Folder />
                    <span>Categories</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Optimize Content">
                  <Link href="/admin/optimize">
                    <Wand2 />
                    <span>Optimize Content</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="View Site">
                  <Link href="/">
                    <Home />
                    <span>View Site</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-40 border-b bg-background/50 backdrop-blur md:hidden">
            <div className="h-14 px-4 flex items-center">
              <SidebarTrigger />
            </div>
          </header>
          {children}
        </SidebarInset>
      </SidebarProvider>
    </DataStoreProvider>
  );
}
