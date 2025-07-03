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
      <div className="flex flex-row w-full ">
        <div className="flex flex-row justify-between bg-slate-50 shadow-sm content-center items-center px-10 py-4">
          <div className="uppercase font-bold text-nowrap">EASY-MALL</div>
          <div className="flex items-center ">
            <Avatar className="size-10 border bg-cover items-center justify-center ">
              <AvatarImage src={""} />
              <AvatarFallback className="font-semibold">SN</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="flex flex-row gap-1">
          <div className="sidebar">
            <AppSidebar />
          </div>
          <div className="content">{children}</div>
        </div>
      </div>
    </div>
  );
}
