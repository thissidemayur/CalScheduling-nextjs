"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React, { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getInputProps, useForm } from "@conform-to/react";
import { onboardingAction } from "../action";
import { parseWithZod } from "@conform-to/zod";
import { onboardingSchema } from "../utils/zodSchema";
import { SubmitButton } from "./SubmitButton";
export default function OnboardingRoute() {
  const [lastResult, action, isPending] = useActionState(
    onboardingAction,
    null
  );
  const [form, field] = useForm({
    lastResult,
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: onboardingSchema });
    },
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  return (
    <div className="flex items-center min-h-screen justify-center">
      <Card className="p-5">
        <CardHeader>
          <CardTitle className="text-2xl">
            Welcome to Cal<span className="text-cyan-800">Scheduling</span>
          </CardTitle>
        </CardHeader>
        <CardDescription className="px-6 -mt-5 mb-4">
          We need the following information to setup account
        </CardDescription>

        {/* form */}
        <form onSubmit={form.onSubmit} action={action} noValidate id={form.id}>
          <CardContent className="flex flex-col gap-y-5">
            <div className="grid gap-y-2">
              <Label>Full Name</Label>
              <Input
                placeholder="John bsdk"
                {...getInputProps(field.fullName, { type: "text" })}
              />
              <p className="text-red-600 text-xs">{field.fullName.errors}</p>
            </div>
            <div className="grid gap-y-2">
              <Label>Username</Label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-md border  border-r-0 border-mutedtext-xs text-muted-foreground bg-muted">
                  calScdeuing.com/
                </span>
                <Input
                  className="rounded-l-none border-l-0 "
                  {...getInputProps(field.userName, { type: "text" })}
                />
              </div>
              <p className="text-red-600 text-xs">{field.userName.errors}</p>
            </div>
          </CardContent>

          <CardFooter>
            <SubmitButton text="Submit" className="w-full mt-5" />
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
