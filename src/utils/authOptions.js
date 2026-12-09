
import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/User";
import { verifyPassword } from "@/utils/auth";
import connectDB from "@/utils/connectDB";

export const authOptions = {
  session: {
    strategy: "jwt",
  },

  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        const { email, password } = credentials || {};

        if (!email || !password) {
          throw new Error("لطفاً اطلاعات معتبر وارد کنید");
        }

        try {
          console.log("1 - Before connectDB");
          await connectDB();
          console.log("2 - After connectDB");
        } catch (error) {
          console.error("MongoDB Connection Error:", error);
          throw new Error("مشکلی در سرور رخ داده است");
        }

        const user = await User.findOne({
          email: email.trim().toLowerCase(),
        });

        if (!user) {
          throw new Error("لطفاً ابتدا حساب کاربری ایجاد کنید");
        }

        const isValid = await verifyPassword(password, user.password);

        if (!isValid) {
          throw new Error("ایمیل یا رمز عبور اشتباه است");
        }

        console.log("User authenticated:", user.email);

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }

      return session;
    },
  },
};
