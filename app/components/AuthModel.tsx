import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import React from "react";
import logo from "@/public/logo.png";
import { auth, signIn } from "@/lib/auth";
import { GithubAuthButton, GoogleAuthButton } from "./SubmitButton";
export default function AuthModel() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Try for free</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[360px] md:max-w-[540px] ">
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <div className="flex items-center">
            <Image src={logo} alt="logo.png" className="size-10" />
            <h1 className="text-2xl font-semibold ">
              Cal<span className="text-cyan-800">Scheduling</span>
            </h1>
          </div>
        </DialogHeader>
        <div className="flex flex-col gap-y-3 mt-5">
          <form
            action={async () => {
              "use server";
              await signIn("google", {
                redirectTo: "/dashboard",
                redirect: true,
              });
            }}
            className="w-full"
          >
            <GoogleAuthButton />
          </form>
          <form
            className="w-full"
            action={async () => {
              "use server";
              await signIn("github", {
                redirect: true,
                redirectTo: "/dashboard",
              });
            }}
          >
            <GithubAuthButton />{" "}
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
