
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/utils/auth-helpers";
import User from "@/models/User";
import {
  verifyPassword,
  hashPassword,
} from "@/utils/auth";

export async function PATCH(req) {
  try {

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "لطفاً وارد حساب کاربری خود شوید." },
        { status: 401 }
      );
    }


    const { currentPassword, newPassword, confirmPassword } =
      await req.json();

    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { message: "لطفاً تمام فیلدها را تکمیل کنید." },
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


    const user = await User.findById(currentUser.id);

    if (!user) {
      return NextResponse.json(
        { message: "حساب کاربری پیدا نشد." },
        { status: 404 }
      );
    }


    const isPasswordValid = await verifyPassword(
      currentPassword,
      user.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "رمز عبور فعلی اشتباه است." },
        { status: 400 }
      );
    }

  
    const isSamePassword = await verifyPassword(
      newPassword,
      user.password
    );

    if (isSamePassword) {
      return NextResponse.json(
        { message: "رمز جدید نباید با رمز فعلی یکسان باشد." },
        { status: 400 }
      );
    }


    const hashedPassword = await hashPassword(newPassword);


    user.password = hashedPassword;

    await user.save();

    return NextResponse.json(
      { message: "رمز عبور با موفقیت تغییر کرد." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Change Password API Error:", error);

    return NextResponse.json(
      { message: "مشکلی در تغییر رمز عبور رخ داده است." },
      { status: 500 }
    );
  }
}
