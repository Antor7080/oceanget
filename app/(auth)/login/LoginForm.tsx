"use client";

import { useState } from "react";
import Input from "@/app/components/UI/Input";
import Button from "@/app/components/UI/Button";
import { loginAction } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await loginAction({ email, password });

    setLoading(false);

    if (res.error) {
      alert(res.error);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 border rounded max-w-sm mx-auto"
    >
      <h2 className="text-xl font-semibold text-center">Login</h2>

      <Input name="email" type="email" placeholder="Email" required />
      <Input name="password" type="password" placeholder="Password" required />

      <Button type="submit" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
