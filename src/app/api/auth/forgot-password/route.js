
import { NextResponse } from "next/server";
import crypto from "crypto";
import User from "@/models/User";
import connectDB from "@/utils/connectDB";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || !email.trim()) {
      return NextResponse.json(
        { message: "لطفاً ایمیل خود را وارد کنید." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user || process.env.NODE_ENV === "production") {
      return NextResponse.json({
        message: "درخواست بازیابی بررسی شد.",
        canReset: false,
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000;

    await user.save();

    const response = NextResponse.json({
      message: "درخواست بازیابی آماده است. می‌توانید رمز جدید خود را تعیین کنید.",
      canReset: true,
    });

    response.cookies.set("resetPasswordToken", resetToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/auth/reset-password",
      maxAge: 10 * 60,
    });

    return response;
  } catch (error) {
    console.error("Forgot Password API Error:", error);

    return NextResponse.json(
      { message: "مشکلی در درخواست بازیابی رمز رخ داده است." },
      { status: 500 }
    );
  }
}
