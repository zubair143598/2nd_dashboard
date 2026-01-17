import { connectDB } from "../../../../lib/mongodb";
import Student from "../../../../models/addStudent.model";
import { NextResponse } from "next/server";

// ✅ PATCH (approval toggle)
export async function PATCH(req, context) {
  try {
    await connectDB();

    const { id } = await context.params; // ✅ FIX
    const { isApproved } = await req.json();

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { isApproved },
      { new: true }
    );

    return NextResponse.json(
      { success: true, data: updatedStudent },
      { status: 200 }
    );
  } catch (error) {
    console.error("PATCH error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update approval" },
      { status: 500 }
    );
  }
}

// ✅ PUT (edit student)
export async function PUT(req, context) {
  try {
    await connectDB();

    const { id } = await context.params; // ✅ FIX
    const body = await req.json();

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return NextResponse.json(
      { success: true, data: updatedStudent },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update student" },
      { status: 500 }
    );
  }
}

// ✅ DELETE (remove student)
export async function DELETE(req, context) {
  try {
    await connectDB();

    const { id } = await context.params; // ✅ FIX

    await Student.findByIdAndDelete(id);

    return NextResponse.json(
      { success: true, message: "Student deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete student" },
      { status: 500 }
    );
  }
}
