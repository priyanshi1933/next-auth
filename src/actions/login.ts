// src/actions/login.ts
"use server";

import { signIn } from "@/src/auth";
import { AuthError } from "next-auth";

export const loginHandler = async (prevState: any, formData: FormData) => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) return "Please provide all fields";
  console.log("loginHandler->email", email);

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: true,
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return "Invalid Email or Password";
    }
    throw error;
  }
};
