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
import { Menu, MenuIcon, ShoppingBasket } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Badge } from "../ui/badge";
import { useGlobalStore } from "@/store/Global.store";
import { User } from "@/types/MyType.type";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { Separator } from "../ui/separator";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import ProfileComponent from "./ProfileComponent";

export default function NavigationBar() {
  const router = useRouter();
  const shoppingList = useGlobalStore((state) => state.shoppingList);
  const setShowshoppingList = useGlobalStore(
    (state) => state.setShowShoppingList
  );
  const [isMobileMenu, setMobileOpen] = useState<boolean>(false);
  const loginUser: User | null = useGlobalStore((state) => state.user);

  const showShoppingList = (event: React.MouseEvent) => {
    event.preventDefault();
    setShowshoppingList(true);
  };
  function toggleMenu(event?: React.MouseEvent) {
    setMobileOpen(!isMobileMenu);
  }

  return (
    <div className=" w-full border-b md:block shadow-sm self-center ">
      <div className="flex justify-between  border  items-center  py-2 px-2 sm:px-10 mx-auto">
        <div className=" hidden text-xl font-bold sm:flex">EASY-MALL</div>
        <div className="flex sm:hidden">
          {/* small screen view */}
          <Button
            size="icon"
            className={`${isMobileMenu && "hidden"}size-7`}
            onClick={toggleMenu}
            asChild
            variant={"ghost"}
          >
            <MenuIcon />
          </Button>
          <Drawer
            direction="left"
            open={isMobileMenu}
            onClose={() => toggleMenu}
            onOpenChange={(open) => toggleMenu()}
          >
            <DrawerContent className="">
              <DrawerHeader className="pb-5">
                <DrawerTitle>
                  <div className="  text-xl font-bold ">EASY-MALL</div>
                </DrawerTitle>
                <DrawerDescription>
                  A refrence, trusted by many!.
                </DrawerDescription>
                <Separator />
              </DrawerHeader>
              <div className=" flex flex-col gap-4 p-5 font-medium text-sm capitalize">
                <Link className=" " onClick={toggleMenu} href={"/"}>
                  Home
                </Link>
                <Separator />
                <Link className="  " onClick={toggleMenu} href={"/orders"}>
                  Orders
                </Link>
                <Separator />
                <Link className="  " onClick={toggleMenu} href={"#contact"}>
                  Contact
                </Link>
                <Separator />
              </div>
              <DrawerFooter>
                <div className="flex flex-row-reverse  items-center gap-4">
                  <ProfileComponent className="flex  hover:cursor-auto select-none " />
                </div>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
        <div className=" hidden sm:flex items-center text-sm gap-16 h-10">
          <Link href={"/"}>Home</Link>

          <Link href={"/orders"}>Orders</Link>

          <Link href={"#contact"}>Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <div
            className=" relative hover:cursor-pointer active:opacity-70"
            onClick={showShoppingList}
          >
            <Badge className="absolute w-full size-5  bg-amber-700  rounded-full transform select-none  text-[10px] font-bold -translate-y-3 translate-x-[8%]   sm:-translate-y-[65%]   sm:text-xs">
              {shoppingList.length}
            </Badge>
            <ShoppingBasket />
          </div>
          <div>
            <ProfileComponent
              className={`hidden sm:block hover:cursor-auto select-none `}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
