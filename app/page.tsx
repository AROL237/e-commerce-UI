"use client";
import NavigationBar from "../components/home/navigation";
import ProductSection from "@/components/home/productSection/Product.section";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGlobalStore } from "@/store/Global.store";
import ShoppingListComponent from "@/components/home/ShoppingList.component";
import ContactComponent from "@/components/home/Contact.component";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBasket } from "lucide-react";
import ShoppingListToolTipComponent from "@/components/home/ShoppingListToolTip.component";
import ProductDetailComponent from "@/components/home/productSection/ProductDetail.component";

export default function Home() {
  const router = useRouter();
  const user = useGlobalStore((state) => state.user);
  const setUser = useGlobalStore((state) => state.setUser);
  const showShoppingList: boolean = useGlobalStore(
    (state) => state.showShoppingList
  );
  const shoppingList = useGlobalStore((state) => state.shoppingList);
  console.log();

  useEffect(() => {
    let isMounted = true;

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <div className="w-full ">
        <NavigationBar />
      </div>
      <main id="/" className="  w-full ">
        <div id="product-section" className=" w-full ">
          <ProductSection />
          <ProductDetailComponent />
        </div>
        <ShoppingListComponent />
        {/* floating baskent tool icon */}
        <ShoppingListToolTipComponent />
      </main>
      <ContactComponent />
    </>
  );
}
