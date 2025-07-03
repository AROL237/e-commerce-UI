"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useGlobalStore } from "@/store/Global.store";
import { ProductEntity } from "@/types/MyType.type";
import {
  DeleteIcon,
  icons,
  MinusIcon,
  PlusIcon,
  Trash2Icon,
  X,
} from "lucide-react";
import { formatedPrice } from "@/types/utitlity,function";
import { Close } from "@radix-ui/react-dialog";

export default function ShoppingListComponent() {
  const setShowShoppingList = useGlobalStore(
    (state) => state.setShowShoppingList
  );
  const [quantity, setQuantity] = useState(1);
  const shoppingList = useGlobalStore((state) => state.shoppingList);
  const {
    addItemQuantity,
    reduceItemQuantity,
    setItemQuantity,
    totalAmountToPay,
    removeItemFromCard,
  } = useGlobalStore((state) => state);
  const [finalPrice, setFinalPrice] = useState(totalAmountToPay());

  const {} = useGlobalStore((state) => state);
  const showShoppingList: boolean = useGlobalStore(
    (state) => state.showShoppingList
  );
  function handleClose(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setShowShoppingList(false);
  }

  function addQuantity(event: React.MouseEvent, item: ProductEntity) {
    event.preventDefault();

    addItemQuantity(item);
  }
  function reduceQuantity(event: React.MouseEvent, item: ProductEntity) {
    event.preventDefault();
    reduceItemQuantity(item);
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>,
    item: ProductEntity
  ) {
    event.preventDefault();
    const { value, name, type } = event.target;
    let qty = Number(value);
    if (qty >= 1) {
      setItemQuantity(item, qty);
    } else {
      setItemQuantity(item, 1);
    }
  }

  useEffect(() => {}, []);

  return (
    <Dialog
      open={showShoppingList}
      onOpenChange={() => {
        setShowShoppingList(false);
      }}
    >
      <form>
        <DialogContent className="max-w-[390px] max-h-[90%]  sm:max-w-[400px] sm:max-h-[90%] scroll-smooth overflow-y-auto ">
          <DialogHeader>
            <DialogTitle className=" scroll-m-20 border-b pb-3  font-bold tracking-tight first:mt-0 capitalize ">
              shopping list
            </DialogTitle>
            <DialogDescription>
              Make changes to your shopping list. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4  ">
            {shoppingList.map((item, index) => (
              <div
                key={index}
                className="grid gap-3 border-b  shadow-xs p-3
                 relative"
              >
                <h2 className="scroll-m-20 text-md capitalize font-semibold tracking-tight">
                  {item.name}
                </h2>
                <div className="flex flex-row w-full justify-end gap-2">
                  <Button
                    className="size-7"
                    name="substract"
                    onClick={(event) => reduceQuantity(event, item)}
                  >
                    <MinusIcon />
                  </Button>
                  <Input
                    name="quantity"
                    className="max-w-10  max-h-7  flex justify-items-center"
                    value={item.quantity}
                    onChange={(event) => handleChange(event, item)}
                    defaultValue="1"
                    type="text"
                  />
                  <Button
                    className="size-7"
                    onClick={(event) => addQuantity(event, item)}
                    name="add"
                  >
                    <PlusIcon />
                  </Button>
                </div>
                <div className="flex flex-row justify-between w-full">
                  <Label
                    htmlFor="name-1 "
                    className="text-muted-foreground capitalize text-xs"
                  >
                    amount
                  </Label>
                  <div className="font-bold text-muted-foreground text-xs">
                    {formatedPrice(item.price * item.quantity)}
                  </div>
                </div>
                <div className="absolute right-3 top-1 ">
                  <Button
                    variant={"destructive"}
                    onClick={() => removeItemFromCard(item)}
                    size={"icon"}
                    className="size-6"
                  >
                    <Trash2Icon />
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex flex-row gap-5">
              {shoppingList.length !== 0 ? (
                <div className="flex flex-row gap-5">
                  <Label className=" text-muted-foreground text-sm">
                    Total Price
                  </Label>
                  <div className="font-bold  text-2xl text-green-900">
                    {formatedPrice(totalAmountToPay())}
                  </div>
                  <hr />
                </div>
              ) : (
                <div className="text-muted-foreground  capitalize flex flex-row   w-full justify-center content-center  ">
                  no item
                </div>
              )}
            </div>
          </div>

          {shoppingList.length !== 0 && (
            <DialogFooter className="pt-5">
              <DialogClose onClick={handleClose} asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Place Order</Button>
            </DialogFooter>
          )}
        </DialogContent>
      </form>
    </Dialog>
  );
}
