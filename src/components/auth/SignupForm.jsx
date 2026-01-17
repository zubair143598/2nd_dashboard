"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { signupSchema } from "../../types/signup";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSnackbar } from "../../hooks/useSnackbar";

export default function SignupForm() {

    const showSnackbar  = useSnackbar();
    const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

 const onSubmit = async (data) => {
  try {
    const res = await axios.post("/api/signup", data);
    showSnackbar(res.data.message, "success");
    router.push("/login"); // ✅ redirect after signup
  } catch (err) {
    showSnackbar(err.response?.data?.message || "Signup failed", "error");
  }
};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto space-y-4 p-6 bg-white rounded-xl shadow"
    >
      <h2 className="text-2xl font-bold text-center">Admin Signup</h2>

      <input
        {...register("name")}
        placeholder="Full Name"
        className="w-full border p-2 rounded"
      />
      {errors.name && (
        <p className="text-red-500 text-sm">{errors.name.message}</p>
      )}

      <input
        {...register("email")}
        placeholder="Email"
        className="w-full border p-2 rounded"
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}

      <input
        {...register("instituteName")}
        placeholder="Institute Name"
        className="w-full border p-2 rounded"
      />
      {errors.instituteName && (
        <p className="text-red-500 text-sm">
          {errors.instituteName.message}
        </p>
      )}

      <input
        type="password"
        {...register("password")}
        placeholder="Password"
        className="w-full border p-2 rounded"
      />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
      >
        {isSubmitting ? "Creating account..." : "Signup"}
      </button>

      <div>
        <p>Click <Link href="/login" className="text-blue-500 hover:underline">here</Link> to login</p>
      </div>
    </form>
  );
}
