// components/Header.tsx
"use client";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <header className="bg-dark-900 text-white p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold">Connectverse_2d</h1>
      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-md"
      >
        Logout
      </button>
    </header>
  );
}
