"use client"

import { useState } from "react"
import axios from "axios"
import { Sparkles, Zap, Box, FileText, Cpu, ArrowRight } from "lucide-react"

export default function Page() {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const analyzeProduct = async () => {
    if (!name.trim() || !description.trim()) return
    
    setLoading(true)
    try {
      const res = await axios.post("/api/product-analyze", {
        name,
        description
      })
      setResult(res.data.result)
    } catch (error) {
      setResult("Analysis failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const setExample = (exampleName, exampleDescription) => {
    setName(exampleName)
    setDescription(exampleDescription)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Header section */}
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-purple-100 shadow-sm rounded-full px-4 py-1.5">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">AI-Powered Analysis</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-700 bg-clip-text text-transparent pb-2">
            Product Insight Engine
          </h1>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Unleash the power of AI to analyze your product's potential, market fit, and unique value proposition
          </p>
        </div>

        {/* Main card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 p-6 sm:p-8 md:p-10">
          <div className="space-y-6">
            {/* Product Name */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 ml-1">
                <Box className="w-4 h-4 text-purple-600" />
                PRODUCT NAME
              </label>
              <div className="relative group">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 text-gray-700 bg-white/80 border-2 border-gray-200/80 rounded-2xl 
                           focus:border-purple-400 focus:ring-4 focus:ring-purple-100 outline-none transition-all
                           placeholder:text-gray-400 text-lg"
                  placeholder="e.g., EcoClean Smart Bottle"
                />
                {name && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  </div>
                )}
              </div>
            </div>

            {/* Product Description */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 ml-1">
                <FileText className="w-4 h-4 text-purple-600" />
                PRODUCT DESCRIPTION
              </label>
              <div className="relative group">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="w-full px-6 py-4 text-gray-700 bg-white/80 border-2 border-gray-200/80 rounded-2xl 
                           focus:border-purple-400 focus:ring-4 focus:ring-purple-100 outline-none transition-all
                           placeholder:text-gray-400 resize-none"
                  placeholder="Describe your product's features, target audience, and unique selling points..."
                />
                <div className="absolute bottom-3 right-4 text-xs text-gray-400 bg-white/50 px-2 py-1 rounded-full">
                  {description.length} / 1000
                </div>
              </div>
            </div>

            {/* Analyze button */}
            <button
              onClick={analyzeProduct}
              disabled={!name.trim() || !description.trim() || loading}
              className="relative w-full group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-300" />
              <div className="relative flex items-center justify-center gap-3 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white 
                            font-semibold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 
                            transition-all duration-200 text-lg">
                {loading ? (
                  <>
                    <Cpu className="w-5 h-5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>Generate AI Analysis</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Results section */}
          {result && (
            <div className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1 bg-gradient-to-b from-purple-600 to-indigo-600 rounded-full" />
                <h2 className="text-xl font-semibold text-gray-800">Analysis Results</h2>
                <div className="ml-auto flex items-center gap-1 text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  AI Generated
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur opacity-30" />
                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-gray-100">
                  <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                    {result}
                  </pre>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-4 justify-end">
                <button 
                  onClick={() => setResult("")}
                  className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2 rounded-full hover:bg-gray-100 transition"
                >
                  Clear
                </button>
                <button 
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full transition flex items-center gap-2"
                >
                  Copy to clipboard
                </button>
              </div>
            </div>
          )}

          {/* Example prompts */}
          {!result && (
            <div className="mt-8 pt-6 border-t border-gray-200/60">
              <p className="text-xs text-gray-500 mb-3">TRY AN EXAMPLE</p>
              <div className="flex flex-wrap gap-2">
                {[
                  {
                    name: "EcoClean Smart Bottle",
                    description: "A self-cleaning water bottle with UV sterilization, temperature control that keeps drinks cold for 24h or hot for 12h, and a smart cap that tracks hydration. Connects to fitness apps. Perfect for health-conscious professionals and athletes."
                  },
                  {
                    name: "BambooLift Laptop Stand",
                    description: "Eco-friendly, collapsible laptop stand made from sustainable bamboo. Ergonomic design with 7 height adjustments, built-in cable management, and non-slip silicone. Supports up to 15kg. Ideal for digital nomads and remote workers."
                  },
                  {
                    name: "LinguaFlow AI",
                    description: "AI-powered language learning app that uses real-time conversation practice with virtual avatars. Features speech recognition, personalized learning paths, and 50+ languages. Gamified experience with progress tracking and social features."
                  }
                ].map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => setExample(example.name, example.description)}
                    className="text-sm bg-gray-100/80 hover:bg-purple-100 text-gray-600 hover:text-purple-700 
                             px-4 py-2 rounded-full transition-all border border-gray-200/50"
                  >
                    {example.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Powered by advanced AI • Real-time analysis • Product insights
        </p>
      </div>
    </div>
  )
}