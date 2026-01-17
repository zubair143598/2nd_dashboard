import { NextResponse } from "next/server";
import { verifyToken } from "../../../lib/jwt";
import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/signup";

export async function GET(req) {
  const token = req.cookies.get("admin_token")?.value;
  if (!token) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  try {
    await connectDB();

    const decoded = verifyToken(token);

    const user = await User.findById(decoded.userId).select(
      "name email"
    );

    if (!user) {
      return NextResponse.json({ user: null }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("studentMe error:", error);
    return NextResponse.json({ user: null }, { status: 401 });
  }
}