"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddStudentSchema } from "../../types/addSchema";

export default function AddStudent({ closeForm }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(AddStudentSchema) });

  const onSubmit = async (data) => {
  try {
    const response = await fetch("/api/addStudent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      alert("Certificate Saved!");
      closeForm();
    } else {
      const errorData = await response.json();
      alert(errorData.error || "Something went wrong");
    }
  } catch (error) {
    console.error("Submission error:", error);
  }
};

  return (
    <div className="bg-white p-6 rounded shadow w-full mx-auto animate-fadeIn">
      <h2 className="text-xl font-semibold mb-4">Create Certificate</h2>

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-4 py-2 rounded">
        Certificate Information
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6"
      >
        {/* Student Name */}
        <div>
          <label className="font-medium">Student Name</label>
          <input
            type="text"
            placeholder="Enter Student Name"
            {...register("studentName")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.studentName && (
            <p className="text-red-500 text-sm">{errors.studentName.message}</p>
          )}
        </div>

        {/* Reference Number */}
        <div>
          <label className="font-medium">Reference Number</label>
          <input
            type="text"
            placeholder="Enter Reference Number"
            {...register("referenceNumber")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.referenceNumber && (
            <p className="text-red-500 text-sm">
              {errors.referenceNumber.message}
            </p>
          )}
        </div>

        {/* Code */}
        <div>
          <label className="font-medium">Code</label>
          <input
            type="text"
            placeholder="Enter Code"
            {...register("code")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.code && (
            <p className="text-red-500 text-sm">{errors.code.message}</p>
          )}
        </div>

        {/* Issue Date */}
        <div>
          <label className="font-medium">Issue Date</label>
          <input
            type="date"
            {...register("issueDate")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.issueDate && (
            <p className="text-red-500 text-sm">{errors.issueDate.message}</p>
          )}
        </div>

        {/* Center Name */}
        <div>
          <label className="font-medium">Center Name</label>
          <input
            type="text"
            placeholder="Enter Center Name"
            {...register("centerName")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.centerName && (
            <p className="text-red-500 text-sm">{errors.centerName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            {...register("email")}
            className="w-full border p-2 rounded mt-1"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div className="col-span-full flex justify-center mt-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-green-600 transition"
          >
            💾 Save Certificate
          </button>
        </div>
      </form>
    </div>
  );
}
