"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddStudentSchema } from "../../types/addSchema";

const EditStudent = ({ student, onClose, onUpdated }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(AddStudentSchema),
    defaultValues: {
      studentName: student.studentName,
      referenceNumber: student.referenceNumber,
      code: student.code,
      issueDate: student.issueDate?.slice(0, 10),
      centerName: student.centerName,
      email: student.email,
    },
  });

  const onSubmit = async (data) => {
    const res = await fetch(`/api/addStudent/${student._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      alert("Student Updated");
      onUpdated();
      onClose();
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Edit Student</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input {...register("studentName")} placeholder="Student Name" />
        <input {...register("referenceNumber")} placeholder="Reference Number" />
        <input {...register("code")} placeholder="Code" />
        <input type="date" {...register("issueDate")} />
        <input {...register("centerName")} placeholder="Center Name" />
        <input {...register("email")} placeholder="Email" />

        <div className="col-span-full flex gap-4">
          <button className="bg-green-500 text-white px-4 py-2 rounded">
            Update
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditStudent;
