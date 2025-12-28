// CivicShield - Chatbot Demo
// Contact vedantdeore45@gmail.com for complete code

"use client"

import { Shield, Bot } from "lucide-react"

// ⚠️ DEMO VERSION - AI integration removed
// Contact authors for full implementation

export default function ChatbotPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto text-center">
        <Bot className="w-16 h-16 mx-auto text-cyan-500 mb-4" />
        <h1 className="text-3xl font-bold mb-4">AI Chatbot</h1>
        <p className="text-gray-400 mb-8">Powered by Groq Llama 3.3</p>
        
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-6">
          <p className="text-yellow-400">⚠️ Demo Version</p>
          <p className="text-sm text-gray-400 mt-2">
            AI integration removed. Contact authors for full access.
          </p>
          <p className="text-sm mt-4">📧 vedantdeore45@gmail.com</p>
        </div>
      </div>
    </div>
  )
}

// Missing: Groq API integration, Firebase context, message history
