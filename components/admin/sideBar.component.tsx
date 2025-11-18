import { Home, Search, Settings, ShoppingCart, User } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "user",
    url: "/admin/user",
    icon: User,
  },
  {
    title: "products",
    url: "/admin/products",
    icon: ShoppingCart,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <SidebarProvider>
      <Sidebar className="">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>EASY-MALL</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuButton asChild>
                <Avatar className="size-10 border bg-cover items-center justify-center ">
                  <AvatarImage src={""} />
                  <AvatarFallback className="font-semibold">SN</AvatarFallback>
                </Avatar>
              </SidebarMenuButton>
            </SidebarMenu>
          </SidebarContent>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}
