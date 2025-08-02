import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "@/public/logo.png";
import DashboardSidebar from "../components/DashboardLinks";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, MenuSquareIcon } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authenticatedUser } from "../utils/hook";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { signOut } from "@/lib/auth";
import { redirect } from "next/navigation";
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await authenticatedUser();

  return (
    <>
      <div className="min-h-screen w-full grid  md:grid-cols-[230px_1fr] lg:grid-cols-[280px_1fr] ">
        <div className="hidden md:block border-r bg-muted/40">
          <div className="flex h-full max-h-screen flex-col gap-2">
            {/* logo section */}
            <div className="flex h-10 md:h-[70px] lg:h-[80px]  items-center border-b px-4  lg:px-6">
              <Link href="/dashboard" className="flex items-center">
                <Image
                  src={logo}
                  className="lg:size-10 md:size-10"
                  alt="logo.png"
                />
                <h1 className="lg:text-[27px] md:text-[23px] font-semibold ">
                  Cal<span className="text-cyan-800">Scheduling</span>
                </h1>
              </Link>
            </div>

            {/* dashboard sidebar  */}
            <div className="flex-1 ">
              <nav className="items-start px-2 lg:px-4">
                <DashboardSidebar />
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {/* Navbar */}
          <header className="flex items-center gap-4 border-b bg-muted/40  h-10 md:h-[70px] lg:h-[80px] p-4 py-8">
            <Sheet>
              <SheetTrigger asChild>
                <Button className="md:hidden shrink-0 p-2 " variant="outline">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col">
                <nav className="grid gap-2 mt-10">
                  <DashboardSidebar />
                </nav>
              </SheetContent>
            </Sheet>

            <div className="ml-auto flex items-center gap-4">
              {/* light and dark mode */}

              <ThemeToggle />

              {/* user Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar>
                    <AvatarImage src={session.user?.image!} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/setting">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <form
                      className="w-full"
                      action={async () => {
                        "use server";
                        signOut();
                        redirect("/");
                      }}
                    >
                      <Button
                        className="w-full text-start flex justify-start"
                        variant="outline"
                      >
                        Logout
                      </Button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          {/* children */}
          <main>{children}</main>
        </div>
      </div>
    </>
  );
}
