import Image from "next/image";
import { redirect } from "next/navigation";
import { LogoutButton } from "../components/UI/LogOutButton";
import { getAuthToken } from "../lib/cookies";
import { Fetch } from "../lib/fetcher";

export default async function Dashboard() {
  const token = getAuthToken();
  if (!token) {
    redirect("/login");
  }

  const userRes = await Fetch("https://reqres.in/api/users/2");
  const { data: user } = userRes;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Welcome, {user.first_name}!
        </h1>

        <Image
          src={user?.avatar}
          width={120}
          height={120}
          className="rounded-full mx-auto mb-4 border-4 border-indigo-500"
          alt="User Avatar"
        />

        <h3 className="text-xl font-semibold text-gray-700 mb-1">
          {user.first_name} {user.last_name}
        </h3>
        <p className="text-gray-500 mb-6">{user.email}</p>

        <div className="flex justify-center gap-4">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
