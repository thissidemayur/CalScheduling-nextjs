import { updateAvailablityAction } from "@/app/action";
import { SubmitButton } from "@/app/components/SubmitButton";
import { authenticatedUser } from "@/app/utils/hook";
import { timesWindow } from "@/app/utils/time";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import React from "react";
async function getData(userId: string) {
  const data = await prisma.availability.findMany({
    where: { userId },
  });
  if (!data) return notFound();
  return data;
}
export default async function Availibility() {
  const session = await authenticatedUser();
  const data = await getData(session.user?.id as string);
  console.log("data: ", data);

  return (
    // <div className=" h-full w-full flex justify-center items-center">
    <Card className="w-full ">
      <CardHeader>
        <CardTitle>Availibility</CardTitle>
        <CardDescription>
          In this section you can manage your availibility
        </CardDescription>
        <form action={updateAvailablityAction}>
          <CardContent className="flex flex-col gap-y-4">
            {data.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 lg:grid-cols-4 "
              >
                <div className="items-center flex gap-x-3">
                  <Switch
                    defaultChecked={item.isActive}
                    name={`isActive-${item.id}`}
                  />
                  <p>{item.day}</p>
                </div>
                <Input type="hidden" name={`id-${item.id}`} value={item.id} />

                {/* from time */}
                <Select
                  name={`fromTime-${item.id}`}
                  defaultValue={item.fromTime}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="From Time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {timesWindow.map((time) => (
                        <SelectItem value={time.time} key={time.id}>
                          {time.time}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                {/* till time */}
                <Select
                  name={`tillTime-${item.id}`}
                  defaultValue={item.tillTime}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Till Time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {timesWindow.map((time) => (
                        <SelectItem value={time.time} key={time.id}>
                          {time.time}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            ))}
          </CardContent>
          <CardFooter>
            <SubmitButton className="mt-10" text="Save Changes" />
          </CardFooter>
        </form>
      </CardHeader>
    </Card>
    // </div>
  );
}
