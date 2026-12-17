
import { NextResponse } from "next/server";
import User from "@/models/User";
import connectDB from "@/utils/connectDB";
import { getCurrentUser } from "@/utils/auth-helpers";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای مشاهده علاقه‌مندی‌ها ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    await connectDB();

    const user = await User.findById(currentUser.id).select("favorites");

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { favorites: user.favorites || [] },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get Favorites Error:", error);

    return NextResponse.json(
      { message: "دریافت علاقه‌مندی‌ها با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای افزودن محصول ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    const { productId } = await req.json();
    const id = Number(productId);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { message: "شناسه محصول معتبر نیست." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findByIdAndUpdate(
      currentUser.id,
      { $addToSet: { favorites: id } },
      { new: true, runValidators: true }
    ).select("favorites");

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "محصول به علاقه‌مندی‌ها اضافه شد.",
        favorites: user.favorites || [],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Add Favorite Error:", error);

    return NextResponse.json(
      { message: "افزودن محصول به علاقه‌مندی‌ها با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { message: "برای حذف محصول ابتدا وارد حساب شوید." },
        { status: 401 }
      );
    }

    const { productId } = await req.json();
    const id = Number(productId);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        { message: "شناسه محصول معتبر نیست." },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findByIdAndUpdate(
      currentUser.id,
      { $pull: { favorites: id } },
      { new: true, runValidators: true }
    ).select("favorites");

    if (!user) {
      return NextResponse.json(
        { message: "کاربر پیدا نشد." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "محصول از علاقه‌مندی‌ها حذف شد.",
        favorites: user.favorites || [],
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete Favorite Error:", error);

    return NextResponse.json(
      { message: "حذف محصول از علاقه‌مندی‌ها با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}
