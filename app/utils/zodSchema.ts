import { conformZodMessage } from "@conform-to/zod";
import * as z from "zod";
export const onboardingSchema = z.object({
    fullName: z.string().min(3).max(150),
    userName: z.string().min(3).max(150).regex(/^[a-zAZ0-9-]+$/, {
        message: "Username can only contains letters, numbers and hypen(-)"
    }),

})


// check unique username
export function onboardingSchemaValidation(options?: {
    isUsernameUnique: () => Promise<boolean>;
}) {
    return onboardingSchema.extend({
        userName: onboardingSchema.shape.userName.pipe(
            z.string().superRefine((_, ctx) => {
                if (typeof options?.isUsernameUnique !== "function") {
                    ctx.addIssue({
                        code: "custom",
                        message: conformZodMessage.VALIDATION_UNDEFINED,
                        fatal: true,
                    });
                    return;
                }
                return options.isUsernameUnique().then((isUnique) => {
                    if (!isUnique) {
                        ctx.addIssue({
                            code: "custom",
                            message: "Username already used, choose a different username",
                        });
                    }
                });
            })
        ),
    });
}


