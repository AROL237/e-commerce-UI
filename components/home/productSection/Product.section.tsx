"use client";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { PaginationHome } from "@/components/home/productSection/Pagination.home";
import { API } from "@/store/API";
import { useRouter } from "next/navigation";
import { ProductEntity, Products, User } from "@/types/MyType.type";

import { Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { AxiosError, HttpStatusCode } from "axios";
import { useGlobalStore } from "@/store/Global.store";
type UserProps = {
  user: Partial<User | null>;
};

export default function ProductSection({ user }: UserProps) {
  const [products, setProductList] = useState<Partial<Products>>({});
  const addItem = useGlobalStore((state) => state.addItem);
  const [err, setErrorMessage] = useState<{ message: string; status: boolean }>(
    {
      message: "",
      status: false,
    }
  );
  const router = useRouter();
  const [pageRequest, setPageRequest] = useState<{
    page: number;
    limit: number;
    orderBy: string;
  }>({ page: 1, limit: 4, orderBy: JSON.stringify([{ price: "asc" }]) });

  //get product from backend
  const queryProduct = async () => {
    try {
      const { data, status, statusText } = await API.get("/products", {
        params: pageRequest,
        headers: { Authorization: `Bearer ${user?.access_token}` },
      });
      if (status == HttpStatusCode.Ok) {
        setProductList({ ...data, list: data.data });
        return;
      }
    } catch (error: AxiosError | any) {
      const { status, response, message }: AxiosError = error;
      if (status === HttpStatusCode.Unauthorized || HttpStatusCode.Forbidden) {
        localStorage.removeItem("app-user");
        router.push("/auth");
        return;
      }
      if (status === HttpStatusCode.BadRequest) {
        setErrorMessage({
          message: message,
          status: true,
        });
      }
    }
  };

  // format price in a readable format
  const formatedPrice = (amount: number) => {
    const price = new Intl.NumberFormat("fr-CM", {
      currency: "XAF",
      style: "currency",
    }).format(amount);
    return price;
  };

  //add product to card
  const addToCard = (
    event: React.MouseEvent<HTMLButtonElement>,
    product: any
  ) => {
    event.preventDefault();
    addItem(product);
  };

  useEffect(() => {
    queryProduct();
  }, [pageRequest.page]);

  return (
    <div className=" py-20 w-full flex flex-col  shadow-sm gap-6 justify-items-centers self-center justify-center ">
      <div>
        <center>
          <h1 className="text-4xl font-semibold mx-auto  capitalize ">
            products
          </h1>
        </center>
      </div>
      <div className="flex-row flex flex-wrap gap-2 px-2 py-10 ">
        {!products.list ? (
          <div className="min-h-2xl min-w-full justify-cencter items-center self-center">
            no-content
          </div>
        ) : (
          products.list.map((product, index) => {
            return (
              <Card
                key={index}
                className=" max-w-[310px] min-h-[500px]  w-full gap-2 "
              >
                <CardHeader className="">
                  <div className="w-full h-full">
                    {product.imageUrl ? (
                      <Image
                        width={310}
                        height={310}
                        priority
                        src={product.imageUrl}
                        alt="fallback image."
                        className="size-[300] bg-cover rounded-sm"
                      />
                    ) : (
                      <ImageIcon className=" w-full h-full font-light" />
                    )}
                  </div>
                  <CardTitle className=" pt-1 text-2xl font-semibold capitalize">
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className=" h-[100px] ">
                  <div className="text-xl">
                    <p>{formatedPrice(product.price)}</p>
                  </div>
                  <p className="line-clamp-3 text-muted-foreground text-sm ">
                    {product.description}
                  </p>
                </CardContent>
                <CardFooter className="flex flex-row-reverse">
                  <CardAction className="space-x-3">
                    <Button variant={"outline"} className="capitalize">
                      more
                    </Button>
                    <Button
                      className="capitalize"
                      onClick={(event) => addToCard(event, product)}
                    >
                      add to card
                    </Button>
                  </CardAction>
                </CardFooter>
              </Card>
            );
          })
        )}
      </div>
      <div className="" id="pagination">
        <PaginationHome {...products} setPageRequest={setPageRequest} />
      </div>
    </div>
  );
}
