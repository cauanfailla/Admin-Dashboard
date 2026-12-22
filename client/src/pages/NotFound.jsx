import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="absolute top-0 left-0 z-20 w-[100vw] h-[100vh] flex flex-col items-center justify-center bg-gray-50 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">Page Not Found</h1>
        <p className="text-gray-600 mb-6">The page you're looking for doesn't exist or has been moved.</p>
        <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
            Go to Login
        </Link>
    </div>
  );
}