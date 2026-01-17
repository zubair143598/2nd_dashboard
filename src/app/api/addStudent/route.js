import { connectDB } from "../../../lib/mongodb"; // Adjust path based on your lib folder
import Student from "../../../models/addStudent.model";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    // Create the student record in MongoDB
    const newStudent = await Student.create(body);

    return NextResponse.json(
      { message: "Certificate created successfully", data: newStudent },
      { status: 201 }
    );
  } catch (error) {
    console.error("Backend Error:", error);
    
    // Handle duplicate reference numbers
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Reference Number already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const students = await Student.find().sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: students },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch students" },
      { status: 500 }
    );
  }
}