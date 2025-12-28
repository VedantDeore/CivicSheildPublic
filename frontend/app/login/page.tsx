// CivicShield - Login Demo
"use client"
import { Shield } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <div className="text-center">
        <Shield className="w-16 h-16 mx-auto text-cyan-500 mb-4" />
        <h1 className="text-2xl font-bold">Login</h1>
        <p className="text-gray-500 mt-2">⚠️ Firebase auth removed</p>
        <p className="text-sm text-gray-600 mt-4">Contact vedantdeore45@gmail.com</p>
      </div>
    </div>
  )
}
