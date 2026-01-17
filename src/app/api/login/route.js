import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/signup";
import { loginSchema } from "../../../types/login";
import { signToken } from "../../../lib/jwt";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { email, password } = loginSchema.parse(body);

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // ✅ Check if user is approved
    if (!user.isApproved) {
      return NextResponse.json(
        { message: "Please visit the office, you are not approved" },
        { status: 403 } // 403 = Forbidden
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // ✅ Create JWT
    const token = signToken({
      userId: user._id,
      email: user.email,
    });

    // ✅ Set HTTP-only cookie
    const res = NextResponse.json(
      { message: "Login successful" },
      { status: 200 }
    );

    res.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    return res;
  } catch (error) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
