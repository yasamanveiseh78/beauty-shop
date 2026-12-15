
import { NextResponse } from "next/server";
import crypto from "crypto";
import User from "@/models/User";
import connectDB from "@/utils/connectDB";
import { hashPassword } from "@/utils/auth";

export async function PATCH(req) {
  try {
    const { newPassword, confirmPassword } = await req.json();


    const token = req.cookies.get("resetPasswordToken")?.value;

    if (!token || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { message: "درخواست بازیابی معتبر نیست یا ناقص است." },
        { status: 400 }
      );
    }

    if (newPassword.length < 8) {
      return NextResponse.json(
        { message: "رمز عبور جدید باید حداقل ۸ کاراکتر باشد." },
        { status: 400 }
      );
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { message: "رمز عبور جدید و تکرار آن یکسان نیستند." },
        { status: 400 }
      );
    }

    await connectDB();

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const hashedPassword = await hashPassword(newPassword);

    const user = await User.findOneAndUpdate(
      {
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      },
      {
        $set: {
          password: hashedPassword,
        },
        $unset: {
          resetPasswordToken: 1,
          resetPasswordExpires: 1,
        },
      }
    );

    if (!user) {
      const response = NextResponse.json(
        { message: "لینک بازیابی معتبر نیست یا منقضی شده است." },
        { status: 400 }
      );

      response.cookies.set("resetPasswordToken", "", {
        httpOnly: true,
        path: "/api/auth/reset-password",
        maxAge: 0,
      });

      return response;
    }

    const response = NextResponse.json(
      {
        message: "رمز عبور با موفقیت تغییر کرد. اکنون می‌توانید وارد شوید.",
      },
      { status: 200 }
    );


    response.cookies.set("resetPasswordToken", "", {
      httpOnly: true,
      path: "/api/auth/reset-password",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("Reset Password API Error:", error);

    return NextResponse.json(
      { message: "مشکلی در ثبت رمز عبور جدید رخ داده است." },
      { status: 500 }
    );
  }
}
