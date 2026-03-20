// export {auth as middleware} from '@/src/auth'

// middleware.ts
import NextAuth from "next-auth";
import authConfig from "@/src/auth.config";

export const { auth: middleware } = NextAuth(authConfig);



