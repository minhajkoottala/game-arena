import Link from "next/link"
import { Rocket } from "lucide-react" // You can pick any icon

export default function GameCard({ title, description, href, Icon }) {
  return (
    <Link href={href}>
      <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 rounded-xl p-4 text-center shadow-md hover:scale-105 transition transform cursor-pointer">
        <Icon className="mx-auto text-3xl mb-3 text-white" />
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="text-xs text-gray-200">{description}</p>
      </div>
    </Link>
  )
}
