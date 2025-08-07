import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div className="min-h-screen w-screen flex items-center justify-center">
      <Card className="w-[400px] max-w-[300px] lg:max-w-xl">
        <CardHeader>
          <CardTitle>You are almost done</CardTitle>
          <CardDescription>
            We have to now connect your calener to your account
          </CardDescription>
          {/* <Image src={} alt="almostFinishGif" className="w-full rounded-2xl" /> */}
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full p-4">
            <Link href="/api/auth">
              <Calendar className="mr-1 size-4 " /> Connect Calender to your
              Account
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
