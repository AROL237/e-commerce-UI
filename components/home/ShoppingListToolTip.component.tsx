import React from "react";
import ProductSection from "@/components/home/productSection/Product.section";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGlobalStore } from "@/store/Global.store";
import ShoppingListComponent from "@/components/home/ShoppingList.component";
import ContactComponent from "@/components/home/Contact.component";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBasket } from "lucide-react";

export default function ShoppingListToolTipComponent() {
  const setShowShoppingList = useGlobalStore(
    (state) => state.setShowShoppingList
  );
  const shoppingList = useGlobalStore((state) => state.shoppingList);
  console.log();

  function handleOpen(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setShowShoppingList(true);
  }

  return (
    <div className=" fixed bottom-5 right-2 sm:bottom-1/12 sm:right-2/12">
      <Button
        variant={"default"}
        size={"icon"}
        className="text-white sm:right-2/12  drop-shadow-2xl    shadow-amber-100 rounded-full size-10 sm:size-11 bg-neutral-900 "
        onClick={handleOpen}
      >
        <Badge className="absolute size-5 sm:size-6 rounded-full  bg-amber-700  transform select-none  text-[10px] font-bold -translate-y-5  sm:-translate-y-[85%]   sm:text-xs">
          {shoppingList.length}
        </Badge>
        <ShoppingBasket className="size-6" />
      </Button>
    </div>
  );
}
