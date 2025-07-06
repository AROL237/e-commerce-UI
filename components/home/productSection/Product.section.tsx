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
import { formatedPrice } from "@/types/utitlity,function";
import { Dialog, DialogContent } from "@/components/ui/dialog";
type UserProps = {
  user: Partial<User | null>;
};

export default function ProductSection() {
  // const [products, setProductList] = useState<Partial<Products>>({});
  const addItem = useGlobalStore((state) => state.addItem);
  const products = useGlobalStore((state) => state.products);
  const productDetails = useGlobalStore((state) => state.productDetails);
  const setProductDetail = useGlobalStore((state) => state.setProductDetail);
  const setProducts = useGlobalStore((state) => state.setProducts);
  const user = useGlobalStore((state) => state.user);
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
        setProducts({ ...data, list: data.data });

        return;
      }
    } catch (error: AxiosError | any) {
      const { status, response, message }: AxiosError = error;
      if (status === HttpStatusCode.Unauthorized || HttpStatusCode.Forbidden) {
        setProducts(null);
        // localStorage.removeItem("app-user");
        // router.push("/auth");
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

  //add product to card
  const addToCard = (
    event: React.MouseEvent<HTMLButtonElement>,
    product: any
  ) => {
    event.preventDefault();
    const item = { ...product, quantity: 1 };
    addItem(item);
  };

  const more = (
    event: React.MouseEvent<HTMLDivElement | HTMLButtonElement>,
    product: ProductEntity
  ) => {
    event.preventDefault();
    setProductDetail({
      status: true,
      product,
    });
    console.log(productDetails);
  };

  useEffect(() => {
    queryProduct();
  }, [pageRequest.page]);

  return (
    <div className=" py-10 w-full flex flex-col  shadow-sm gap-6 justify-items-centers self-center justify-center ">
      <div>
        <center>
          <h1 className="  text-2xl sm:text-3xl font-semibold mx-auto pb-5  capitalize ">
            products
          </h1>
        </center>
      </div>
      <div className="flex-row flex flex-wrap gap-2 px-2 min-h-[150px]   justify-center  ">
        {products !== null && !products.list ? (
          <div className="min-h-2xl flex content-center  self-center">
            <h2 className="text-mds text-muted-foreground "> no-content</h2>
          </div>
        ) : (
          products !== null &&
          products.list.map((product, index) => {
            return (
              <Card
                key={index}
                className=" max-w-[370px] sm:max-w-[310px] min-h-[500px]  w-full gap-2 "
                onClick={(event) => more(event, product)}
              >
                <CardHeader className="">
                  <div className="w-full h-full">
                    {product.imageUrl ? (
                      <Image
                        width={390}
                        height={390}
                        priority
                        src={product.imageUrl}
                        alt="fallback image."
                        className="size-[370px] sm:size-[310px] bg-cover rounded-sm"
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
                    <Button
                      variant={"outline"}
                      onClick={(event) => more(event, product)}
                      className="capitalize"
                    >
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
      <div className=" flex pt-10" id="pagination">
        <PaginationHome {...products} setPageRequest={setPageRequest} />
      </div>
    </div>
  );
}
