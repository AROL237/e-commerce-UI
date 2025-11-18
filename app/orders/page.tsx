"use client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { API } from "@/store/API";
import { useGlobalStore } from "@/store/Global.store";
import { OrderEntity, OrderItems, ProductEntity } from "@/types/MyType.type";
import { formatedPrice } from "@/types/utitlity,function";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { PaginationHome } from "@/components/home/productSection/Pagination.home";
import { AxiosError, HttpStatusCode } from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function OrdersPage() {
  const { orders, setOrders, user } = useGlobalStore((state) => state);

  const router = useRouter();
  const [productList, setProductList] = useState<any[]>([]);
  const [showMore, setShowMore] = useState<{
    show: boolean;
    order: OrderEntity | null;
  }>({
    show: false,
    order: null,
  });
  const [pageRequest, setPageRequest] = useState<{
    page: number;
    limit: number;
    orderBy: Array<{ status: string }>;
  }>({ page: 1, limit: 4, orderBy: [{ status: "asc" }] });

  async function getOrderList() {
    try {
      const { data } = await API.get("/orders", {
        params: {
          filter: JSON.stringify(pageRequest),
        },
        headers: {
          Authorization: `Bearer ${user?.access_token}`,
        },
      });
      console.log(data);
      setOrders({ ...data, list: data });
    } catch (error: any | AxiosError) {
      const { status, response } = error;
      if (
        status == HttpStatusCode.BadGateway ||
        status === HttpStatusCode.Unauthorized
      ) {
        // localStorage.removeItem("e-commerce store");
        // router.push("/auth");
      }
      console.log(error);
    }
  }

  const handleCardClick = (event: React.MouseEvent, order: OrderEntity) => {
    event.preventDefault();
   
    setShowMore({ show: true, order: order });
  };
  const fetchProductById = async (
    orderItems: Array<OrderItems>
  ): Promise<Array<ProductEntity>> => {
    let list = [];
    for (const item of orderItems) {
      const res = await API.get("/products/" + item.productId, {
        headers: { Authorization: "Bearer " + user?.access_token },
      });
 

      list.push(res.data.data);
    }

    return list;
  };

  const OrderedItemsComponent = async () => {
    let productList: Array<ProductEntity>;
    if (showMore.order?.orderItems) {
      productList = await fetchProductById(showMore.order.orderItems);
      console.log(productList);

      setProductList(productList);
    } else return [];
  };

  useEffect(() => {
    let ismounted = true;
    if (ismounted && user !== null) getOrderList();
    return () => {
      ismounted = false;
    };
  }, [pageRequest.page]);

  useEffect(() => {
    let isMounted = true;
    if (isMounted && user !== null) OrderedItemsComponent();
  }, [showMore.order]);

  useEffect(() => {
    let isMounted = true;
    if (isMounted && user !== null) {
      if (user.access_token) getOrderList();
      else {
        localStorage.removeItem("e-commerce store");
        router.push("/auth");
      }
    } else router.push("/auth");
    return () => {
      isMounted = false;
    };
  }, []);
  // console.log(orders);

  return (
    <div className=" gap-5 flex flex-col  py-10 sm:px-5 mx-auto w-full">
      <div>
        <h1 className="text-semibold capitalize text-4xl  ">Orders</h1>
      </div>
      <div className="py-5 px-2  border rounded-md min-h-[200px]  shadow-inner shadow-gray-300     ">
        {!orders ? (
          <div className="italic min-h-full text-xs sm:text-sm lowercase justify-self-center-safe ">
            NO ORDER
          </div>
        ) : (
          <div className="flex flex-row flex-wrap  py-5 gap-2 justify-items-center content-center justify-center   ">
            {orders.list &&
              orders.list.map((order, index) => (
                <Card
                  key={index}
                  onClick={(event) => handleCardClick(event, order)}
                  className="w-full sm:max-w-full   md:max-w-[600px] hover:cursor-pointer ease-in-out duration-75 hover:shadow-sm hover:shadow-amber-200 hover:scale-105   "
                >
                  <CardHeader className="grid grid-cols-4 ">
                    <CardTitle className="col-span-3 ">
                      <div className="flex flex-nowrap gap-4">
                        <Label className="text-muted-foreground">ID:</Label>
                        <h1 className="font-semibold text-xl">{order.id}</h1>
                      </div>
                    </CardTitle>
                    <div className="col-span-1 justify-start text-xs sm:text-sm ">
                      <p
                        className={` ${
                          order.status ? "text-green-600" : "text-red-500"
                        }`}
                      >
                        {order.status ? "completed" : "in progress"}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="">
                    <div className="">
                      <div className="flex gap-4 ">
                        {/* <Label>price</Label> */}
                        <p className="font-semibold">
                          {formatedPrice(order.total)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>
      {showMore.show && (
        <Dialog
          open={showMore.show}
          onOpenChange={(open) => setShowMore({ ...showMore, show: false })}
        >
          <DialogContent className="">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold ">
                ID: {showMore.order?.id}
              </DialogTitle>
              <DialogDescription></DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3 sm:content-center sm:justify-items-center">
              {showMore.order?.orderItems.length === 0 ? (
                <div className="text-muted-foreground  capitalize flex flex-row   w-full justify-center content-center  ">
                  no item
                </div>
              ) : (
                <>
                  <Table className=" border   rounded-md bg-foreground text-accent">
                    <TableHeader className=" border-b shadow shadow-gray-400 bg-gray-950">
                      <TableRow>
                        <TableHead className="text-inherit">product</TableHead>
                        <TableHead>quantity</TableHead>
                        <TableHead>unit price</TableHead>
                        <TableHead>Total</TableHead>
                      </TableRow>
                    </TableHeader>

                    <TableBody className=" bg-accent text-foreground">
                      {productList.map((item: any, index) => {
                        // <div key={index}>{item}</div>
                        let quantity = Number(
                          showMore.order?.orderItems.find(
                            (pred) => pred.productId === item.id
                          )?.quantity
                        );

                        const price = Number(item.price);
                        const total = quantity * price;

                        let totalAmount = 0;
                        totalAmount += total;
                        return (
                          <TableRow
                            key={index}
                            // className={`${index % 2 == 0 ? "" : "bg-gray-900"}`}
                          >
                            <TableCell>{item.name}</TableCell>
                            <TableCell> {quantity}</TableCell>
                            <TableCell>{item.price}</TableCell>
                            <TableCell>{total}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                    <TableFooter className="text-accent bg-foreground">
                      <TableRow>
                        <TableCell colSpan={4} className="">
                          <div className="flex flex-row gap-5 sm:justify-between  px-2 ">
                            <div className="capitalize">
                              <p>Total</p>
                            </div>
                            <div className="text-xl font-bold ">
                              {showMore.order &&
                                formatedPrice(showMore.order?.payPrice)}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </>
              )}
            </div>
            <DialogFooter className="pt-5">
              <DialogClose asChild>
                <Button variant="outline" className="">
                  close
                </Button>
              </DialogClose>
              <Button
                type="submit"
                variant={showMore.order?.status ? "ghost" : "destructive"}
                className={`  text-nowrap ${
                  showMore.order?.status ? "hidden" : "flex"
                }`}
              >
                {showMore.order?.status ? "" : "cancel Order"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      <PaginationHome {...orders} setPageRequest={setPageRequest} />
    </div>
  );
}
