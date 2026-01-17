"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { loginSchema } from "../../types/login";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSnackbar } from "../../hooks/useSnackbar";

export default function LoginForm() {

    const showSnackbar  = useSnackbar();
    const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
  try {
    const res = await axios.post("/api/login", data);
    showSnackbar(res.data.message, "success");
    router.push("/admin/studentList");
  } catch (err) {
    showSnackbar(err.response?.data?.message || "Login failed", "error");
  }
};

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto space-y-4 p-6 bg-white rounded-xl shadow"
    >
      <h2 className="text-2xl font-bold text-center">Admin Login</h2>

      <input
        {...register("email")}
        placeholder="Email"
        className="w-full border p-2 rounded"
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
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
        {isSubmitting ? "Logging in..." : "Login"}
      </button>

      <div>
        <p>Click <Link href="/signup" className="text-blue-500 hover:underline">here</Link> to sign up</p>
      </div>
    </form>
  );
}
