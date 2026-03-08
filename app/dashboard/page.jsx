"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { 
  Sparkles, Box, BarChart3, Zap, ArrowRight, Cpu, 
  TrendingUp, Tag, Rocket, Users,
  ChevronRight, Activity, Award, Star, Bell
} from "lucide-react"

export default function Dashboard() {
  const [mounted, setMounted] = useState(false)
  const [progressWidths, setProgressWidths] = useState([])

  // Sample stats with plain JavaScript objects
  const stats = [
    { label: "Products analyzed", value: "2,847", icon: <Cpu className="w-4 h-4" />, trend: "+12.3%" },
    { label: "Categories generated", value: "189", icon: <Tag className="w-4 h-4" />, trend: "+5.7%" },
    { label: "Active campaigns", value: "24", icon: <TrendingUp className="w-4 h-4" />, trend: "+8.2%" },
    { label: "AI accuracy", value: "98.5%", icon: <Award className="w-4 h-4" />, trend: "+2.1%" },
  ]

  // Recent activities - plain JS array
  const recentActivities = [
    { action: "Product analysis", item: "EcoClean Bottle", time: "2 min ago", icon: <Box className="w-3 h-3" /> },
    { action: "Category generated", item: "Smart Home", time: "15 min ago", icon: <Tag className="w-3 h-3" /> },
    { action: "Campaign created", item: "Summer Sale", time: "1 hour ago", icon: <Rocket className="w-3 h-3" /> },
    { action: "Bulk analysis", item: "45 products", time: "3 hours ago", icon: <Cpu className="w-3 h-3" /> },
  ]

  // Quick actions - plain JS array
  const quickActions = [
    { label: "Quick Analysis", icon: <Zap className="w-4 h-4" />, color: "emerald" },
    { label: "Bulk Upload", icon: <Rocket className="w-4 h-4" />, color: "blue" },
    { label: "Export Report", icon: <BarChart3 className="w-4 h-4" />, color: "amber" },
  ]

  useEffect(() => {
    setMounted(true)
    // Generate random widths only on client side
    setProgressWidths(stats.map(() => Math.floor(Math.random() * 40 + 60)))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Animated background with improved pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)',
        backgroundSize: '50px 50px'
      }} />

      {/* Enhanced floating orbs with better colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main content */}
      <div className="relative min-h-screen backdrop-blur-sm">
        {/* Top navigation bar with improved gradient */}
        <div className="border-b border-white/10 bg-black/30 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-semibold text-lg">AI Commerce</span>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">BETA</span>
              </div>
              
              <div className="flex items-center gap-4">
                <button className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                </button>
                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                  <div className="text-right">
                    <div className="text-sm text-white">Aman Qureshi</div>
                    <div className="text-xs text-gray-400">Pro Account</div>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
                    AQ
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome section with enhanced gradient */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-purple-200 to-indigo-200 bg-clip-text text-transparent">
              Welcome back, Aman! 👋
            </h1>
            <p className="text-lg text-gray-300 mt-2">
              Your AI commerce suite is ready. Here's what's happening with your products today.
            </p>
          </div>

          {/* Stats grid - fixed hydration issue */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map(function(stat, idx) {
              return (
                <div
                  key={idx}
                  className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-purple-500/20 group-hover:via-purple-500/5 group-hover:to-indigo-500/20 transition-all duration-500" />
                  
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-xl">
                        {stat.icon}
                      </div>
                      <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                        {stat.trend}
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                    
                    {/* Progress bar - now safe for hydration */}
                    <div className="mt-4 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full transition-all duration-500"
                        style={{ width: (mounted ? progressWidths[idx] || 70 : 70) + '%' }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main cards - 2 columns */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick actions row with improved colors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {quickActions.map(function(action, idx) {
                  const colorClasses = {
                    emerald: "bg-emerald-500/20 text-emerald-400",
                    blue: "bg-blue-500/20 text-blue-400",
                    amber: "bg-amber-500/20 text-amber-400"
                  }
                  return (
                    <button
                      key={idx}
                      className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                    >
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/0 to-indigo-500/0 group-hover:from-purple-500/10 group-hover:to-indigo-500/10 transition-all duration-500" />
                      <div className="relative flex items-center gap-3">
                        <div className={"p-2 rounded-lg " + colorClasses[action.color]}>
                          {action.icon}
                        </div>
                        <span className="text-sm text-white">{action.label}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Main feature cards with enhanced gradients */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* AI Category Generator */}
                <Link href="/dashboard/generate-tags" className="group">
                  <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 
                                  hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-purple-500/50">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/0 via-transparent to-indigo-500/0 group-hover:from-purple-500/20 group-hover:to-indigo-500/20 transition-all duration-700" />
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-6">
                        <div className="p-4 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl">
                          <Sparkles className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className="flex items-center gap-1 text-xs text-purple-300 bg-purple-500/20 px-3 py-1 rounded-full">
                          <Activity className="w-3 h-3" />
                          <span>Active</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                        AI Category Generator
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">
                        Generate intelligent tags and categories
                      </p>

                      {/* Live preview with better colors */}
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-xs">
                          <div className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded-md border border-purple-500/30">Smart Home</div>
                          <div className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-md border border-blue-500/30">Eco-Friendly</div>
                          <div className="px-2 py-1 bg-emerald-500/20 text-emerald-300 rounded-md border border-emerald-500/30">Premium</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Last run: 2 min ago</span>
                        <div className="flex items-center text-purple-400 font-medium">
                          <span>Generate</span>
                          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Product Analyzer */}
                <Link href="/dashboard/product-analyzer" className="group">
                  <div className="relative h-full bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 
                                  hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:border-blue-500/50">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/0 via-transparent to-cyan-500/0 group-hover:from-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-700" />
                    
                    <div className="relative">
                      <div className="flex items-start justify-between mb-6">
                        <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl">
                          <Box className="w-8 h-8 text-blue-400" />
                        </div>
                        <div className="flex items-center gap-1 text-xs text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full">
                          <Users className="w-3 h-3" />
                          <span>324 today</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                        Product Analyzer
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">
                        Deep detection with market insights
                      </p>

                      {/* Analysis stats */}
                      <div className="grid grid-cols-2 gap-2 mb-6">
                        <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                          <div className="text-xs text-gray-400">Accuracy</div>
                          <div className="text-sm text-white font-semibold">98.5%</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                          <div className="text-xs text-gray-400">Products</div>
                          <div className="text-sm text-white font-semibold">1.2k</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">Queue: 12 items</span>
                        <div className="flex items-center text-blue-400 font-medium">
                          <span>Analyze</span>
                          <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Marketing Proposal */}
                <Link href="/dashboard/proposal-generator" className="group md:col-span-2">
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-6 
                                  hover:bg-white/10 transition-all duration-500 hover:border-emerald-500/50">
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/0 via-transparent to-teal-500/0 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 transition-all duration-700" />
                    
                    <div className="relative flex items-start gap-6">
                      <div className="p-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl">
                        <BarChart3 className="w-8 h-8 text-emerald-400" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                            Marketing Proposal Generator
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-emerald-300 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
                            <Star className="w-3 h-3" />
                            <span>Popular</span>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-400 mb-4">
                          Generate comprehensive AI marketing strategies with budget planning and ROI forecasts
                        </p>

                        {/* Campaign preview */}
                        <div className="flex flex-wrap gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                            <span className="text-xs text-gray-300">3 active campaigns</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Rocket className="w-3 h-3 text-gray-500" />
                            <span className="text-xs text-gray-300">82% success rate</span>
                          </div>
                        </div>
                      </div>

                      <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right sidebar with enhanced styling */}
            <div className="space-y-6">
              {/* Activity feed */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-400" />
                  Recent Activity
                </h3>
                
                <div className="space-y-4">
                  {recentActivities.map(function(activity, idx) {
                    return (
                      <div key={idx} className="flex items-start gap-3 group hover:bg-white/5 p-2 rounded-lg transition-colors">
                        <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-purple-400 transition-colors border border-white/5">
                          {activity.icon}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-white">{activity.action}</div>
                          <div className="text-xs text-gray-400">{activity.item}</div>
                        </div>
                        <div className="text-xs text-gray-500">{activity.time}</div>
                      </div>
                    )
                  })}
                </div>

                <button className="w-full mt-4 text-sm text-gray-400 hover:text-white text-center py-2 hover:bg-white/5 rounded-lg transition-colors border border-white/5">
                  View all activity
                </button>
              </div>

              {/* AI Insights card with improved gradient */}
              <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 backdrop-blur-xl rounded-2xl border border-purple-500/30 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Rocket className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">AI Insights</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-xs text-purple-300 mb-1">Trending category</div>
                    <div className="text-sm text-white">Sustainable products ↑124%</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <div className="text-xs text-blue-300 mb-1">Recommendation</div>
                    <div className="text-sm text-white">Boost electronics marketing</div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">API credits</span>
                    <span className="text-white font-semibold">2,847 / 5,000</span>
                  </div>
                  <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-3/5 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Quick tip with improved styling */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg">
                    <Zap className="w-4 h-4 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">Pro tip</h4>
                    <p className="text-xs text-gray-400">Use bulk analysis to process up to 100 products at once and save time!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}