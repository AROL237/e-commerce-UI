import { UserTableComponent } from "@/components/admin/userTablel.component";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";
import React from "react";

export default function UserNav() {
  return (
    <div className="max-h-lvh w-full space-y-5">
      <div className="filter flex flex-row gap-x-5  p-2 m min-h-20 border w-full content-center a rounded-sm">
        <div className="">
          <Button variant={"default"}>create</Button>
        </div>
        <div className="flex flex-row gap-x-5 ">
          <Input type="text" defaultValue={"All"} />
          <Button size={"icon"}>
            <Search />
          </Button>
        </div>
      </div>

      <div className=" border">
        <UserTableComponent />
      </div>
    </div>
  );
}
