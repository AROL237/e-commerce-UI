import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@radix-ui/react-navigation-menu";
import { UserCircle } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function NavigationBar() {
  return (
    <div className=" w-full p-6 shadow-sm  ">
      <div className="flex justify-between px-4   max-w-3xl mx-auto">
        <div className="text-xl font-bold">MyApp</div>
        <div className="flex items-center gap-16">
          <Link href={"/"}>products</Link>

          <Link href={"/"}>About</Link>

          <Link href={"/"}>Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          <Avatar className="size-10">
            <AvatarImage
              // src="https://github.com/shadcn.pn"
              src={""}
              alt="@shadcn"
            />
            <AvatarFallback>sn</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
