
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/utils/auth-helpers";
import User from "@/models/User";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { message: "لطفاً وارد حساب کاربری خود شوید." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        message: "اطلاعات کاربر با موفقیت دریافت شد.",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/users/me Error:", error);

    return NextResponse.json(
      { message: "مشکلی در دریافت اطلاعات کاربر رخ داده است." },
      { status: 500 }
    );
  }
}

export async function PATCH(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "لطفاً وارد حساب کاربری خود شوید." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { name, email } = body;

    if (
      typeof name !== "string" ||
      typeof email !== "string"
    ) {
      return NextResponse.json(
        { message: "اطلاعات ارسال‌شده معتبر نیست." },
        { status: 400 }
      );
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail) {
      return NextResponse.json(
        { message: "نام و ایمیل الزامی هستند." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      return NextResponse.json(
        { message: "فرمت ایمیل معتبر نیست." },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: currentUser.id },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "این ایمیل قبلاً استفاده شده است." },
        { status: 409 }
      );
    }

    const user = await User.findById(currentUser.id);

    if (!user) {
      return NextResponse.json(
        { message: "حساب کاربری پیدا نشد." },
        { status: 404 }
      );
    }

    user.name = normalizedName;
    user.email = normalizedEmail;

    await user.save();

    return NextResponse.json(
      {
        message: "اطلاعات حساب با موفقیت ویرایش شد.",
        data: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("PATCH /api/users/me Error:", error);

    if (error.code === 11000) {
      return NextResponse.json(
        { message: "این ایمیل قبلاً استفاده شده است." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "مشکلی در ویرایش اطلاعات حساب رخ داده است." },
      { status: 500 }
    );
  }
}
