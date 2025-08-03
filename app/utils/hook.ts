import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"


export const authenticatedUser = async () => {
    const session = await auth()
    if (!session) {
        console.log("Unauthorize access")

        return redirect("/login?error=unauthorized")

    }

    return session
}