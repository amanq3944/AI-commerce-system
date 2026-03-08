"use client"

import { useState } from "react"
import axios from "axios"
import { 
  Sparkles, Loader2, DollarSign, Package, Users, 
  Rocket, Target, Zap, ArrowRight, Download, Copy,
  CheckCircle, BarChart3, TrendingUp, Calendar
} from "lucide-react"

export default function Page() {
  const [budget, setBudget] = useState("")
  const [products, setProducts] = useState("")
  const [audience, setAudience] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateProposal = async () => {
    if(!budget || !products || !audience) return

    setLoading(true)
    try {
      const res = await axios.post("/api/proposal-generator", {
        budget,
        products,
        audience
      })
      setResult(res.data.result)
    } catch (error) {
      console.log(error)
      setResult("Error generating proposal")
    }
    setLoading(false)
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const examples = [
    {
      budget: "25000",
      products: "Wireless Headphones, Power Bank",
      audience: "Tech enthusiasts, age 18-35",
      label: "Tech Gadgets"
    },
    {
      budget: "50000",
      products: "Yoga Mat, Dumbbells, Resistance Bands",
      audience: "Fitness beginners, home workout",
      label: "Fitness Gear"
    },
    {
      budget: "100000",
      products: "Organic Skincare Set",
      audience: "Women 25-45, eco-conscious",
      label: "Beauty Products"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900">
      {/* Animated background pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)',
        backgroundSize: '50px 50px'
      }} />

      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2">
            <Rocket className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-semibold text-emerald-300">AI-POWERED MARKETING</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-white via-emerald-200 to-teal-200 bg-clip-text text-transparent pb-2">
            Marketing Proposal Generator
          </h1>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Generate comprehensive marketing strategies tailored to your budget, products, and target audience in seconds
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              { icon: <Target className="w-4 h-4" />, label: "Smart targeting", color: "emerald" },
              { icon: <TrendingUp className="w-4 h-4" />, label: "ROI focused", color: "teal" },
              { icon: <Calendar className="w-4 h-4" />, label: "Campaign ready", color: "cyan" }
            ].map((stat, idx) => {
              // Define color classes directly without template strings
              let bgColorClass = "bg-emerald-500/20";
              let textColorClass = "text-emerald-400";
              
              if (stat.color === "teal") {
                bgColorClass = "bg-teal-500/20";
                textColorClass = "text-teal-400";
              } else if (stat.color === "cyan") {
                bgColorClass = "bg-cyan-500/20";
                textColorClass = "text-cyan-400";
              }
              
              return (
                <div key={idx} className="flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2">
                  <div className={`p-1.5 ${bgColorClass} rounded-lg ${textColorClass}`}>
                    {stat.icon}
                  </div>
                  <span className="text-sm text-gray-300">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main card */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {/* Input section */}
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                  <Zap className="w-5 h-5 text-emerald-400" />
                </div>
                <h2 className="text-xl font-semibold text-white">Campaign Details</h2>
              </div>

              {/* Budget input */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 ml-1">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  MARKETING BUDGET
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-500">₹</span>
                  </div>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full pl-8 pr-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white 
                             placeholder-gray-500 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 
                             transition-all outline-none"
                    placeholder="e.g., 50000"
                  />
                  {budget && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    </div>
                  )}
                </div>
              </div>

              {/* Products input */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 ml-1">
                  <Package className="w-4 h-4 text-emerald-400" />
                  PRODUCTS / SERVICES
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={products}
                    onChange={(e) => setProducts(e.target.value)}
                    className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white 
                             placeholder-gray-500 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 
                             transition-all outline-none"
                    placeholder="e.g., Laptop, Keyboard, Mouse"
                  />
                </div>
              </div>

              {/* Audience input */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 ml-1">
                  <Users className="w-4 h-4 text-emerald-400" />
                  TARGET AUDIENCE
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className="w-full px-4 py-4 bg-white/5 border-2 border-white/10 rounded-xl text-white 
                             placeholder-gray-500 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 
                             transition-all outline-none"
                    placeholder="e.g., Gamers, age 18-35"
                  />
                </div>
              </div>

              {/* Generate button */}
              <button
                onClick={generateProposal}
                disabled={!budget || !products || !audience || loading}
                className="relative w-full group disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition duration-300" />
                <div className="relative flex items-center justify-center gap-3 w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white 
                              font-semibold py-5 px-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 
                              transition-all duration-200 text-lg">
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Generating Strategy...</span>
                    </>
                  ) : (
                    <>
                      <Rocket className="w-5 h-5" />
                      <span>Generate Proposal</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>

              {/* Example prompts */}
              <div className="pt-6 mt-4 border-t border-white/10">
                <p className="text-xs text-gray-500 mb-3">TRY AN EXAMPLE</p>
                <div className="flex flex-wrap gap-2">
                  {examples.map((example, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setBudget(example.budget)
                        setProducts(example.products)
                        setAudience(example.audience)
                      }}
                      className="text-sm bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white 
                               px-4 py-2 rounded-xl transition-all border border-white/10"
                    >
                      {example.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output section */}
            <div className="p-8 bg-gradient-to-br from-white/5 to-white/[0.02]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <BarChart3 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">Generated Proposal</h2>
                </div>
                
                {result && (
                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors relative group"
                    >
                      {copied ? (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Copy className="w-5 h-5 text-gray-400 group-hover:text-white" />
                      )}
                    </button>
                    <button
                      onClick={() => {/* Add download functionality */}}
                      className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors group"
                    >
                      <Download className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </button>
                  </div>
                )}
              </div>

              {result ? (
                <div className="relative">
                  {/* Decorative gradient border */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur opacity-30" />
                  
                  <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10 max-h-[600px] overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(16, 185, 129, 0.3) rgba(255,255,255,0.05)' }}>
                    <pre className="whitespace-pre-wrap font-sans text-emerald-400 leading-relaxed">
                      {result}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-white/10 rounded-2xl">
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl flex items-center justify-center mb-4">
                    <Rocket className="w-8 h-8 text-emerald-400/50" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Ready to generate</h3>
                  <p className="text-gray-400 max-w-sm">
                    Fill in the campaign details and click generate to create your AI-powered marketing proposal
                  </p>
                  
                  {/* Preview of what's included */}
                  <div className="flex flex-wrap gap-3 mt-6">
                    {["Budget breakdown", "Channel strategy", "Timeline", "KPIs", "ROI forecast"].map((item, idx) => (
                      <span key={idx} className="text-xs bg-white/5 text-gray-400 px-3 py-1 rounded-full border border-white/10">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {[
            {
              icon: <Target className="w-6 h-6" />,
              title: "Smart Targeting",
              description: "AI analyzes your audience to create precise targeting strategies"
            },
            {
              icon: <TrendingUp className="w-6 h-6" />,
              title: "ROI Optimization",
              description: "Get budget allocation recommendations for maximum returns"
            },
            {
              icon: <Calendar className="w-6 h-6" />,
              title: "Campaign Timeline",
              description: "Detailed monthly breakdown of marketing activities"
            }
          ].map((feature, idx) => {
            // Use static color classes
            let gradientClass = "from-emerald-500/20 to-teal-500/20";
            
            return (
              <div key={idx} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className={`p-3 bg-gradient-to-br ${gradientClass} rounded-xl w-fit mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-12">
          Powered by advanced AI • Real-time marketing insights • Campaign-ready proposals
        </p>
      </div>
    </div>
  )
}