
"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("fitzoneCurrentUser");
    router.push("/login");
  }

  return (
    <button
      onClick={handleLogout}
      className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-bold transition"
    >
      LOGOUT
    </button>
  );
}
