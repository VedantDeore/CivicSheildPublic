// CivicShield - Incidents List Demo
// Contact vedantdeore45@gmail.com for complete code

"use client"

import { AlertTriangle } from "lucide-react"

export default function IncidentsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <AlertTriangle className="text-cyan-500" />
        Live Incidents
      </h1>
      
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-900 p-4 rounded-lg opacity-50">
            <p className="font-medium">Sample Incident #{i}</p>
            <p className="text-sm text-gray-500">Data removed in demo</p>
          </div>
        ))}
      </div>
      
      <p className="text-center text-gray-500 mt-8 text-sm">
        ⚠️ Demo - Contact vedantdeore45@gmail.com
      </p>
    </div>
  )
}
