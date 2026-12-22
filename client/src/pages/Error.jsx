import { useNavigate } from "react-router-dom";
import { FiAlertTriangle } from "react-icons/fi";

export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <main className="flex absolute z-20 top-0 left-0 w-[100vw] flex-col justify-center items-center h-[100vh] bg-gray-50 text-center">
        <h1 className="text-2xl font-semibold mb-2">Something went wrong</h1>
        <p className="text-gray-600 mb-6 max-w-sm">
            We’re having trouble loading your data right now. Please check your
            connection or try again later.
        </p>

        <div className="flex gap-3">
            <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
            Try Again
            </button>
        </div>
    </main>
  );
}