"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import Link from "next/link";
import { useGlobalStore } from "@/store/Global.store";
import { useRouter } from "next/navigation";

type ProfileComponentProps = {
  className: string;
};

function ProfileComponent({ className }: ProfileComponentProps) {
  const loginUser = useGlobalStore((state) => state.user);

  const removeLoginUser = useGlobalStore((state) => state.removeLoginUser);
  const router = useRouter();
  function logout() {
    removeLoginUser();
    router.push("/auth");
  }

  return (
    <>
      {loginUser !== null ? (
        //Desktop and large screen view
        <div className={`${className}`}>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="size-10 sm:size-11" title={loginUser.email}>
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  // src={""}
                  alt="@shadcn"
                />
                <AvatarFallback className="uppercase font-semibold">
                  {/* {loginUser.email.slice(0, 2)} */} cn
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>logout</DropdownMenuItem>
              {/* <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ) : (
        <div className=" flex flex-row gap-3  text-xs">
          <Button
            variant={"outline"}
            asChild
            className="uppercase font-semibold text-inherit "
          >
            <Link href={"/auth"}>login</Link>
          </Button>
          <Button
            variant={"outline"}
            className="uppercase font-semibold text-inherit "
          >
            register
          </Button>
        </div>
      )}
    </>
  );
}

export default ProfileComponent;
