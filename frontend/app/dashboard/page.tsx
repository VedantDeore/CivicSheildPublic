// CivicShield - Dashboard Demo
"use client"
import { User } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8 text-center">
      <User className="w-16 h-16 mx-auto text-gray-600 mb-4" />
      <h1 className="text-2xl font-bold">User Dashboard</h1>
      <p className="text-gray-500 mt-2">⚠️ Demo - Auth removed</p>
      <p className="text-sm text-gray-600 mt-4">vedantdeore45@gmail.com</p>
    </div>
  )
}
