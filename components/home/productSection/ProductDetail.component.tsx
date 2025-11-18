"use client";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogContent,
} from "@/components/ui/dialog";
import { useGlobalStore } from "@/store/Global.store";
import { DialogClose, DialogDescription } from "@radix-ui/react-dialog";
import Image from "next/image";
import React, { useEffect } from "react";

export default function ProductDetailComponent() {
  const productDetails = useGlobalStore((state) => state.productDetails);
  const setProductDetail = useGlobalStore((state) => state.setProductDetail);
  const handleClose = (open: boolean) => {
    setProductDetail({
      product: null,
      status: false,
    });
  };
  useEffect(() => {}, [productDetails.status]);
  return (
    productDetails.status &&
    productDetails.product && (
      <div>
        <Dialog
          open={productDetails.status}
          onOpenChange={(open) => handleClose(open)}
        >
          <DialogContent className="p-5 w-full  max-h-11/12  overflow-auto">
            <DialogHeader>
              <DialogTitle className="font-semibold capitalize text-2xl sm:text-3xl text-center">
                {productDetails.product.name}
              </DialogTitle>
              <DialogDescription></DialogDescription>
            </DialogHeader>
            <div className="flex flex-col w-full     ">
              <div className="card-image">
                <Image
                  width={390}
                  height={390}
                  priority
                  src={productDetails.product.imageUrl}
                  alt="fallback image."
                  className="size-[370px] sm:size-[310px] bg-cover rounded-sm"
                />
              </div>
              <div className="card-description py-3">
                {productDetails.product.description}
              </div>
              <div className="card-action flex flex-row-reverse gap-4 ">
                <Button className="" variant={"default"}>
                  add to card
                </Button>
                <DialogClose asChild>
                  <Button className="font-bold" variant={"outline"}>
                    close
                  </Button>
                </DialogClose>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  );
}
