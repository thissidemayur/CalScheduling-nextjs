import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "@/public/logo.png";
import AuthModel from "./AuthModel";
export default function Navbar() {
  return (
    <div className="py-5 flex items-center justify-between  ">
      <Link href="/" className="flex  items-center">
        <Image alt="logo" src={logo} className="size-10 " />
        <h1 className="text-2xl font-semibold ">
          Cal<span className="text-cyan-800">Scheduling</span>
        </h1>
      </Link>

      {/* <Button>Get statrted</Button> */}
      <AuthModel />
    </div>
  );
}
