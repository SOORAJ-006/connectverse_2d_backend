// components/NavBar.tsx
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-dark-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left side - App Name */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold tracking-wide hover:text-blue-400">
              connectverse_2d
            </Link>
          </div>

          {/* Right side - Auth Buttons */}
          <div className="flex space-x-4">
            <Link
              href="/register"
              className="px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 transition"
            >
              Register
            </Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-md border border-blue-500 hover:bg-blue-500 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
