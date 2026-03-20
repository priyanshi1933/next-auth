// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";

// import React from "react";
// import Link from "next/link";
// import { User } from "@/src/models/userModel";
// import { hash } from "bcryptjs";
// import { redirect } from "next/navigation";
// import { connectToDatabase } from "@/lib/db";

// const Page = () => {
//   const signUp = async (formData: FormData) => {
//     "use server";
//     const name = formData.get("name") as string | undefined;
//     const email = formData.get("email") as string | undefined;
//     const password = formData.get("password") as string | undefined;
//     if (!name || !email || !password) {
//       return { error: "Please provide all fields" };
//     }
//     //Connection with database here
//     await connectToDatabase();
//     const user = await User.findOne({ email });
//     if (user) throw new Error("User already exists");
//     const hashedPassword = await hash(password, 10);

//     //Create new user
//     await User.create({ name, email, password: hashedPassword });
//     redirect("/login");
//   };
//   return (
//     <div className="flex justify-center items-center h-dvh">
//       <Card>
//         <CardHeader>
//           <CardTitle>Sign Up</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form action={signUp} className="flex flex-col gap-4">
//             <Input placeholder="Name" name="name" />
//             <Input type="email" placeholder="Email" name="email" />
//             <Input type="password" placeholder="Password" name="password" />
//             <Button type="submit">Sign Up</Button>
//           </form>
//         </CardContent>
//         <CardFooter className="flex flex-col gap-4 ">
//           <span>Or</span>
//           <form action="">
//             <Button type="submit" variant={"outline"}>
//               Login With Google
//             </Button>
//           </form>
//           <Link className="mt-2" href="/login">
//             Already have an account? Login
//           </Link>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// };

// export default Page;

"use client";

import React, { useActionState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signUpAction } from "@/src/actions/signup";

const Page = () => {
  // state will hold the { error: string } returned from the action
  const [state, formAction, isPending] = useActionState(signUpAction, null);

  return (
    <div className="flex justify-center items-center h-dvh">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="flex flex-col gap-4">
            <Input placeholder="Name" name="name" />
            <Input type="email" placeholder="Email" name="email" />
            <Input type="password" placeholder="Password" name="password" />

            {/* Display error message if it exists */}
            {state?.error && (
              <p className="text-sm font-medium text-destructive">
                {state.error}
              </p>
            )}

            <Button type="submit" disabled={isPending}>
              {isPending ? "Creating account..." : "Sign Up"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Link className="mt-2 text-sm hover:underline" href="/login">
            Already have an account? Login
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Page;
