"use client";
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
import { Menu, ShoppingBasket, UserCircle } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";
import { useGlobalStore } from "@/store/Global.store";

export default function NavigationBar() {
  const login: boolean = false;
  const shoppingList = useGlobalStore((state) => state.shoppingList);
  return (
    <div className=" w-full border-b   shadow-sm self-center ">
      <div className="flex justify-between  border  items-center  py-5 px-10 mx-auto">
        <div className="text-xl font-bold">EASY-MALL</div>
        <div className="flex items-center gap-16">
          <Link href={"/"}>products</Link>

          <Link href={"/"}>About</Link>

          <Link href={"/"}>Contact</Link>
        </div>
        <div className="flex items-center gap-4">
          {login ? (
            <div className="">
              <Avatar className="size-12">
                <AvatarImage
                  src="https://github.com/shadcn.pn"
                  // src={""}
                  alt="@shadcn"
                />
                <AvatarFallback className="uppercase font-semibold">
                  sn
                </AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <div className=" flex flex-row gap-4 ">
              <div className=" relative border">
                <Badge
                  variant={"default"}
                  className="absolute w-full   transform   -translate-y-4  text-xs"
                >
                  {shoppingList.length}
                </Badge>
                <ShoppingBasket />
              </div>
              <div className="uppercase text-sm font-semibold ">login</div>
              <div className="uppercase text-sm font-semibold ">sign up</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
