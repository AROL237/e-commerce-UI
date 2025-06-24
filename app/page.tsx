"use client";
import Image from "next/image";
import LoginPage from "./auth/page";
import NavigationBar from "../components/home/navigation";
import ProductSection from "@/components/home/productSection/Product.section";
import { useEffect, useState } from "react";
import { unauthorized, useRouter } from "next/navigation";
import { API } from "@/store/API";
import { HttpStatusCode } from "axios";
import { User } from "@/types/MyType.type";

export default function Home() {
  let user: any = null;
  const router = useRouter();

  user = JSON.parse(localStorage.getItem("app-user") || "{}");
  if (user == null) {
    router.push("/auth");
  }
  // try {
  //   if (user === null) throw new Error();
  // } catch (error) {
  //   console.log(error);
  //   router.push("/auth");
  // }

  useEffect(() => {
    let isMounted = false;

    // verify user is authenticated
    // if (isMounted && user == null) {
    //   router.push("/auth");
    // }

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="w-full max-w-7xl flex flex-col justify-self-center  self-center  items-center justify-items-center font-[family-name:var(--font-geist-sans)]">
      <div className="w-full ">
        <NavigationBar />
      </div>
      <main className="  w-full ">
        <div id="product-section" className=" w-full ">
          <ProductSection user={user} />
        </div>
      </main>
      <footer className=" self-center h-[280px]  w-full bg-blue-950 justify-items-center mx-auto  mt-3 justify-center">
        <div className="sm:p-1 items-center self-center text-neutral-600 w-full justify-center text-sm italic">
          Developed by :
          <span className="font-semibold flex-nowrap text-neutral-700  ">
            {` ` + process.env.NEXT_PUBLIC_OWNER}
          </span>
        </div>
      </footer>
    </div>
  );
}
