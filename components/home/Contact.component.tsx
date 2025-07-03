"use client";
import React from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import ContactDetails from "@/Contact..data.json";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  LocateIcon,
  LocationEdit,
  MapPin,
  Phone,
} from "lucide-react";
import { Github, Goal, SendHorizontalIcon, SendIcon } from "lucide-react";
import Image from "next/image";
import whatsappIcon from "@/public/whatsappIcon.png";
import Link from "next/link";

export default function ContactComponent() {
  function sendEmail(event: React.MouseEvent) {
    event.preventDefault();
    window.open(
      `mailto:${ContactDetails.Email}?subject=JOB OFFER&body=message`
    );
  }
  return (
    <footer
      id="contact"
      className=" p-3 pt-10 sm:pt-16 min-h-[280px] w-full flex flex-col items-center  bg-accent-foreground text-white  mx-auto  mt-1 justify-center"
    >
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 sm:space-y-5  space-y-5 md:grid-cols-3  space-x-4 my-auto mx-auto  md:content-around  justify-items-center md:align-middle h-full ">
        <div className=" col-span-2 sm:col-span-1 ">
          <Label>
            <h2 className="text-3xl font-semibold ">Contact me</h2>
          </Label>
        </div>
        <div className=" flex flex-col gap-4 col-span-2  text-muted-foreground">
          <div className="grid col-span-1 ">
            <Button asChild onClick={sendEmail} className=" w-fit">
              <Label className=" p-5 border text-nowrap  hover:bg-neutral-700 active:opacity-80">
                Email me
                <SendHorizontalIcon />
              </Label>
            </Button>
          </div>
        </div>
        <div className="flex flex-row gap-4 col-span-3  sm:col-span-1 self-center justify-center w-full ">
          <Button
            title="github profile"
            className="size-8 text-amber-400 border-2 border-gray-500 p-1"
            size={"icon"}
            asChild
          >
            <Link target="_blank" href={ContactDetails.Github}>
              <GithubIcon />
            </Link>
          </Button>
          <Button
            title="Facebook profile"
            className="size-8 text-blue-400  border-2 border-gray-500 p-1"
            size={"icon"}
            asChild
          >
            <Link target="_blank" href={ContactDetails.Facebook}>
              <FacebookIcon />
            </Link>
          </Button>
          <Button
            title="LinkedIn profile"
            className="size-8 text-blue-600  border-2 border-gray-500 p-1"
            size={"icon"}
            asChild
          >
            <Link target="_blank" href={ContactDetails.LinkedIn}>
              <LinkedinIcon />
            </Link>
          </Button>
          <Button
            className="size-8  text-green-400  border-2 border-gray-500  p-1"
            title="whatsapp"
            size={"icon"}
            asChild
          >
            <Link target="_blank" href={ContactDetails.Whatsapp}>
              <Image src={whatsappIcon} alt="whatsapp" width={32} height={32} />
            </Link>
          </Button>
        </div>
        <div className=" space-y-5 content-around grid grid-cols-2 sm:grid-cols-1  col-span-3 sm:col-span-2  mx-auto  w-full  space-x-4 sm:space-y-5 text-sm text-gray-200 sm:pt-5 sm:pb-5  justify-center">
          <div className=" flex flex-row col-span-2 sm:col-span-1 gap-2 mx-auto ">
            <MapPin className="size-4" />
            <span className="text-center">Douala Litoral, Cameroon</span>
          </div>
          {ContactDetails.phone.map((item, index) => (
            <div
              key={index}
              className=" flex flex-row col-span-1 sm:col-span-1 gap-2 mx-auto "
            >
              <Phone className=" size-4 " />
              <p> {item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="sm:p-1 text-muted-foreground pt-5 sm:pt-8 text-xs italic  ">
        Developed by :
        <span className="font-medium  flex-nowrap   ">
          {` ` + process.env.NEXT_PUBLIC_OWNER}
        </span>
      </div>
    </footer>
  );
}
