import Link from "next/link";
import  Button  from "@/app/components/UI/Button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-50 flex flex-col items-center justify-center px-6">
      
      {/* Logo / Brand */}
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-bold text-indigo-800 mb-2">MyApp</h1>
        <p className="text-indigo-600 text-lg">Welcome to your dashboard app</p>
      </div>


      {/* Call to Action */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/login">
          <Button size="lg" variant="default">
            Login
          </Button>
        </Link>

    
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} MyApp. All rights reserved.
      </footer>
    </div>
  );
}
