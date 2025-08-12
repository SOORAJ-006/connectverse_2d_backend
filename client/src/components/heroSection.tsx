// components/HeroSection.tsx
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-dark-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* Text Section */}
          <div>
            <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
              Welcome to <span className="text-blue-400">connectverse_2d</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300">
              Step into a unique 2D metaverse where you can connect, interact, 
              and collaborate in real-time. Create rooms, join friends, and 
              explore a world designed for meaningful digital interactions.
            </p>
            <p className="mt-4 text-gray-400">
              Whether you're here to hang out, work together, or meet new 
              people, <span className="font-semibold">connectverse_2d</span> 
              offers a seamless experience with voice, video, and 
              screen-sharing—powered by modern web tech.
            </p>
            
            {/* Call to Action */}
            <div className="mt-8">
              <Link
                href="/register"
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-lg font-medium rounded-md shadow transition"
              >
                Get Started
              </Link>
            </div>
          </div>
          
          {/* Image / Illustration */}
          <div className="mt-12 lg:mt-0 flex justify-center">
            <img
              src="/images/metaverse-illustration.svg"
              alt="Connectverse 2D illustration"
              className="w-full max-w-md"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
