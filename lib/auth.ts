import { PrismaAdapter } from "@auth/prisma-adapter"
import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import Google from "next-auth/providers/google"
import { prisma } from "./db"

console.log("DATABASE_URL: ", process.env.DATABASE_URL);
export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [GitHub, Google],
    adapter: PrismaAdapter(prisma),

})

