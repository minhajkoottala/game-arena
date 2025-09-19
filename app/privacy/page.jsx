import ProtectedRoute from "../../components/ProtectedRoute"

export default function Privacy() {
  return (
    <ProtectedRoute>
      <div className="p-6 text-black min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-4">This page is visible only to logged-in users.</p>
      </div>
    </ProtectedRoute>
  )
}
