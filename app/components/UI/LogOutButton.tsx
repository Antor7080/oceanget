"use client";

import { logoutAction } from "@/app/actions/auth";
import  Button  from "@/app/components/UI/Button";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction()
    router.push("/login");
  };

  return (
    <Button variant="destructive" className="w-full" onClick={handleLogout}>
      Logout
    </Button>
  );
}
