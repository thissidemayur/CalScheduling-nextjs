"use server";
import { parseWithZod } from "@conform-to/zod"
import { prisma } from "@/lib/db";
import { authenticatedUser } from "./utils/hook";
import { onboardingSchema, onboardingSchemaValidation } from "./utils/zodSchema";
import { redirect } from "next/navigation";

export async function onboardingAction(prevState: any, formdata: FormData) {
    const session = await authenticatedUser()

    const submission = await parseWithZod(formdata, {
        schema: onboardingSchemaValidation({
            async isUsernameUnique() {
                const existingUsername = await prisma.user.findUnique({
                    where: {
                        userName: formdata.get("userName") as string
                    }
                });
                return !existingUsername;
            }

        }),
        async: true, // <-- This forces Conform to await schema refinements
    });


    if (submission.status !== "success") {
        return submission.reply()
    }
    await prisma.user.update(({
        where: {
            id: session.user?.id
        },
        data: {
            userName: submission.value.userName,
            fullName: submission.value.fullName
        }
    }))

    return redirect("/dashboard")

}