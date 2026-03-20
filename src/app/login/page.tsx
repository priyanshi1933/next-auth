import { auth } from "@/src/auth";
import { redirect } from "next/navigation";
import LoginForm from "@/components/login-form";
export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="flex justify-center items-center h-dvh">
      <LoginForm />
    </div>
  );
}
