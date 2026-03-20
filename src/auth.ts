import { connectToDatabase } from './../lib/db';
import NextAuth, { CredentialsSignin } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialProvider from "next-auth/providers/credentials";
import authConfig from "./auth.config";
import { User } from "./models/userModel";
import { compare } from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    ...authConfig.providers.filter((p) => p.id !== "credentials"),
    CredentialProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      authorize: async (credentials) => {
        const email = credentials.email as string | undefined;
        const password = credentials.password as string | undefined;

        if (!email || !password) {
          throw new CredentialsSignin("Please provide both email and password");
        }

        //Connection with database here
        await connectToDatabase();
        const user = await User.findOne({ email }).select("+password");
        if (!user) throw new CredentialsSignin("Invalid Email or Password");
        if (!user.password)
          throw new CredentialsSignin("Invalid Email or Password");
        const isMatch = await compare(password, user.password);
        if (!isMatch) throw new CredentialsSignin("Invalid Email or Password");
        return { name: user.name, email: user.email, id: user._id };
      },
    }),
  ],
  pages:{
    signIn:"/login",
  }
});
