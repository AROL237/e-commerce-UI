import AdminNavBarComponent from "@/components/admin/adminNavBar.component";
import { AppSidebar } from "@/components/admin/sideBar.component";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import { SidebarProvider } from "@/components/ui/sidebar";
import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen min-w-screen">
      <div className="flex flex-1/2 gap-1">
        <div className="sidebar col-span-1">
          <AppSidebar />
        </div>
        <div className="content border col-span-1 w-full">
          <div className=" Navbar w-full">
            <AdminNavBarComponent />
          </div>
          <div className="py-10 px-3 w-full min-h-[500px] ">{children}</div>
        </div>
      </div>
    </div>
  );
}
