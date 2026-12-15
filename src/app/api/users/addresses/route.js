
import { NextResponse } from "next/server";
import User from "@/models/User";
import connectDB from "@/utils/connectDB";
import { getCurrentUser } from "@/utils/auth-helpers";

// GET: دریافت آدرس‌های کاربر
export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای مشاهده آدرس‌ها ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    await connectDB();

    const user = await User.findById(currentUser.id).select("addresses");

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { addresses: user.addresses },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get Addresses Error:", error);

    return NextResponse.json(
      { message: "دریافت آدرس‌ها با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}

// POST: ثبت آدرس جدید
export async function POST(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای ثبت آدرس ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    const {
      title,
      receiverName,
      phone,
      province,
      city,
      postalCode,
      fullAddress,
    } = await req.json();

    const addressFields = [
      title,
      receiverName,
      phone,
      province,
      city,
      postalCode,
      fullAddress,
    ];

    if (
      addressFields.some(
        (field) => typeof field !== "string" || !field.trim()
      )
    ) {
      return NextResponse.json(
        { message: "لطفاً تمام فیلدهای آدرس را تکمیل کنید." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(currentUser.id);

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    user.addresses.push({
      title: title.trim(),
      receiverName: receiverName.trim(),
      phone: phone.trim(),
      province: province.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      fullAddress: fullAddress.trim(),
    });

    await user.save();

    return NextResponse.json(
      {
        message: "آدرس با موفقیت ثبت شد.",
        addresses: user.addresses,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create Address Error:", error);

    return NextResponse.json(
      { message: "ثبت آدرس با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}

// PATCH: ویرایش آدرس
export async function PATCH(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای ویرایش آدرس ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    const {
      addressId,
      title,
      receiverName,
      phone,
      province,
      city,
      postalCode,
      fullAddress,
    } = await req.json();

    if (!addressId) {
      return NextResponse.json(
        { message: "شناسه آدرس ارسال نشده است." },
        { status: 400 }
      );
    }

    const addressFields = [
      title,
      receiverName,
      phone,
      province,
      city,
      postalCode,
      fullAddress,
    ];

    if (
      addressFields.some(
        (field) => typeof field !== "string" || !field.trim()
      )
    ) {
      return NextResponse.json(
        { message: "لطفاً تمام فیلدهای آدرس را تکمیل کنید." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(currentUser.id);

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    const address = user.addresses.id(addressId);

    if (!address) {
      return NextResponse.json(
        { message: "آدرس موردنظر پیدا نشد." },
        { status: 404 }
      );
    }

    address.title = title.trim();
    address.receiverName = receiverName.trim();
    address.phone = phone.trim();
    address.province = province.trim();
    address.city = city.trim();
    address.postalCode = postalCode.trim();
    address.fullAddress = fullAddress.trim();

    await user.save();

    return NextResponse.json(
      {
        message: "آدرس با موفقیت ویرایش شد.",
        addresses: user.addresses,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update Address Error:", error);

    return NextResponse.json(
      { message: "ویرایش آدرس با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}

// DELETE: حذف آدرس
export async function DELETE(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای حذف آدرس ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    const { addressId } = await req.json();

    if (!addressId) {
      return NextResponse.json(
        { message: "شناسه آدرس ارسال نشده است." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(currentUser.id);

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    const address = user.addresses.id(addressId);

    if (!address) {
      return NextResponse.json(
        { message: "آدرس موردنظر پیدا نشد." },
        { status: 404 }
      );
    }

    address.deleteOne();

    await user.save();

    return NextResponse.json(
      {
        message: "آدرس با موفقیت حذف شد.",
        addresses: user.addresses,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete Address Error:", error);

    return NextResponse.json(
      { message: "حذف آدرس با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}
