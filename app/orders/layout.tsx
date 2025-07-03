"use client";
import ContactComponent from "@/components/home/Contact.component";
import NavigationBar from "@/components/home/navigation";
import ShoppingListComponent from "@/components/home/ShoppingList.component";
import ShoppingListToolTipComponent from "@/components/home/ShoppingListToolTip.component";
import React from "react";

export default function OrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" w-full">
      <NavigationBar />
      <div>{children}</div>

      <ShoppingListComponent />
      {/* floating baskent tool icon */}
      <ShoppingListToolTipComponent />
      <ContactComponent />
    </div>
  );
}
