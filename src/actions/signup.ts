"use server";
import { User } from "@/src/models/userModel";
import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/db";

// prevState is required when using useActionState
export async function signUpAction(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "Please provide all fields" };
  }
  if(name.length<3){
    return {error:"Name can contain minimum 3 letters"}
  }
  if(password.length<6){
    return {error:"Password can contain minimum 6 letters"}
  }

  try {
    await connectToDatabase();
    const user = await User.findOne({ email });
    
    if (user) {
      return { error: "User already exists" };
    }

    const hashedPassword = await hash(password, 10);
    await User.create({ name, email, password: hashedPassword });
  } catch (e) {
    return { error: "Something went wrong. Please try again." };
  }

 
  redirect("/login");
}
