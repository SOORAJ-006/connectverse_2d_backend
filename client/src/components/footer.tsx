// components/Footer.tsx
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-gray-300 py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between">
        
        {/* Left - App Name */}
        <div className="mb-4 sm:mb-0 text-lg font-semibold">
          connectverse_2d
        </div>

        {/* Middle - Icons */}
        <div className="flex space-x-6">
          <Link
            href="https://github.com/SOORAJ-006"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaGithub size={24} />
          </Link>
          <Link
            href="https://linkedin.com/in/sooraj-lal-410a59295"
            target="_blank"
            className="hover:text-white transition"
          >
            <FaLinkedin size={24} />
          </Link>
        </div>

        {/* Right - Copyright */}
        <div className="mt-4 sm:mt-0 text-sm">
          © {new Date().getFullYear()} connectverse_2d. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
