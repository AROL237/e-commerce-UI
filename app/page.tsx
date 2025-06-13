import Image from "next/image";
import LoginPage from "./auth/page";
import NavigationBar from "./components/home/navigation";

export default function Home() {
  return (
    <div className=" items-center justify-items-center   border border-slate-500 border- font-[family-name:var(--font-geist-sans)]">
      <div className="w-full max-w-6xl  items-center justify-center justify-items-center ">
        <NavigationBar />
      </div>
      <main className=" flex w-full ">
        <div className=" w-full "></div>
      </main>
      <footer className=" self-center w-full absolute bottom-0  items-center  justify-center">
        <div className="sm:p-1 flex  text-neutral-600 w-full justify-center text-sm italic">
          Developed by :
          <span className="font-semibold text-neutral-700  ">
            {` ` + process.env.NEXT_PUBLIC_OWNER}
          </span>
        </div>
      </footer>
    </div>
  );
}
