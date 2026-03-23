import { connectToDatabase } from './../lib/db';
import NextAuth, { AuthError, CredentialsSignin } from "next-auth";

import GoogleProvider from "next-auth/providers/google";
import CredentialProvider from "next-auth/providers/credentials";
import authConfig from "./auth.config";
import { User } from "./models/userModel";
import { compare } from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    ...authConfig.providers.filter((p) => p.id !== "credentials"),
     GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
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
  },
    callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await connectToDatabase();
          const alreadyUser = await User.findOne({ email: user.email });
          if (!alreadyUser) {
            await User.create({ 
              email: user.email, 
              name: user.name, 
              image: user.image, 
              googleId: user.id 
            });
          }
          return true;
        } catch (error) {
          return false; 
        }
      }
      return true;
    },
  },
});
