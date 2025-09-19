import ProtectedRoute from "../../../components/ProtectedRoute"

export default function GamePage() {
  return (
    <ProtectedRoute>
        <div className="p-6 text-black min-h-screen bg-gray-100">
          <h1 className="text-3xl font-bold">Game Title</h1>
          <p className="mt-4">Game description goes here.</p>
        </div>
    </ProtectedRoute>
  )
}
