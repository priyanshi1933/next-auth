"use client";
import { useActionState } from "react";
import { loginHandler } from "@/src/actions/login";
import { handleGoogleLogin } from "@/src/actions/auth";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginForm() {
  const [errorMessage, action, isPending] = useActionState(
    loginHandler,
    undefined,
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <Input type="email" placeholder="Email" name="email"  />
          <Input
            type="password"
            placeholder="Password"
            name="password"
            
          />
          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}
          <Button type="submit" disabled={isPending}>
            {isPending ? "Logging in..." : "Login"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
         <form action={handleGoogleLogin} className="flex flex-col gap-4">
        <Button type="submit" variant={"outline"}>
            Login With Google
          </Button>
          </form>
        <Link href="/signup">Don't have an account? Signup</Link>
      </CardFooter>
    </Card>
  );
}

