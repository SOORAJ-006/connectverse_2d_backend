// app/dashboard/page.tsx
import Header from "@/components/header";
import RoomActions from "@/components/roomAction";
import Footer from "@/components/footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-950 text-white">
      <Header />
      <main className="flex-grow container mx-auto p-6 space-y-6">
        <section className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Welcome to My Project</h2>
          <p className="text-gray-300">
            This platform lets you create and join virtual rooms where you can
            collaborate in real-time. Start by creating your own room or joining
            an existing one.
          </p>
        </section>

        <RoomActions />
      </main>
      <Footer />
    </div>
  );
}
