"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { 
  Bot, 
  Sparkles, 
  Clock, 
  Cpu, 
  ChevronDown, 
  ChevronUp,
  Search,
  Filter,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Loader2
} from "lucide-react"

export default function Page() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterModule, setFilterModule] = useState("all")
  const [refreshing, setRefreshing] = useState(false)

  const fetchLogs = async (showRefresh = false) => {
    if (showRefresh) setRefreshing(true)
    try {
      const res = await axios.get("/api/ai-logs")
      setLogs(res.data.logs)
    } catch (error) {
      console.error("Failed to fetch logs:", error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [])

  const modules = ["all", ...new Set(logs.map(log => log.module))]
  
  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.response.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesModule = filterModule === "all" || log.module === filterModule
    return matchesSearch && matchesModule
  })

  const getModuleIcon = (module) => {
    const icons = {
      'chat': <Bot className="w-4 h-4" />,
      'analysis': <Cpu className="w-4 h-4" />,
      'generation': <Sparkles className="w-4 h-4" />
    }
    return icons[module] || <Bot className="w-4 h-4" />
  }

  const getModuleColor = (module) => {
    const colors = {
      'chat': 'bg-blue-100 text-blue-700 border-blue-200',
      'analysis': 'bg-purple-100 text-purple-700 border-purple-200',
      'generation': 'bg-green-100 text-green-700 border-green-200'
    }
    return colors[module] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  const getStatusIcon = (index) => {
    const statuses = [<CheckCircle2 className="w-5 h-5 text-green-500" />, 
                     <AlertCircle className="w-5 h-5 text-yellow-500" />, 
                     <XCircle className="w-5 h-5 text-red-500" />]
    return statuses[index % 3]
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
          <p className="text-white/80 text-lg">Loading AI Activity...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-white/10 backdrop-blur-xl rounded-2xl mb-4">
            <Sparkles className="w-6 h-6 text-yellow-300 mr-2" />
            <span className="text-white/90 text-sm font-medium">AI Activity Monitor</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200 mb-4">
            Intelligence Dashboard
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Real-time monitoring of AI interactions and responses
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Total Interactions</p>
                <p className="text-3xl font-bold text-white">{logs.length}</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Bot className="w-6 h-6 text-purple-300" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Active Modules</p>
                <p className="text-3xl font-bold text-white">{modules.length - 1}</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <Cpu className="w-6 h-6 text-blue-300" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Success Rate</p>
                <p className="text-3xl font-bold text-white">98.5%</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-300" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Avg Response Time</p>
                <p className="text-3xl font-bold text-white">1.2s</p>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-xl">
                <Clock className="w-6 h-6 text-yellow-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 mb-8 border border-white/20">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <input
                type="text"
                placeholder="Search prompts and responses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              />
            </div>
            
            <div className="flex gap-2">
              <select
                value={filterModule}
                onChange={(e) => setFilterModule(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              >
                {modules.map(module => (
                  <option key={module} value={module} className="bg-gray-800">
                    {module === "all" ? "All Modules" : module}
                  </option>
                ))}
              </select>
              
              <button
                onClick={() => fetchLogs(true)}
                className="px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl text-white transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                disabled={refreshing}
              >
                <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Logs Grid */}
        {filteredLogs.length === 0 ? (
          <div className="text-center py-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
            <AlertCircle className="w-16 h-16 text-white/30 mx-auto mb-4" />
            <p className="text-white/60 text-lg">No logs found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredLogs.map((log, index) => (
              <div
                key={log.id}
                className="group bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-500 overflow-hidden"
              >
                {/* Card Header */}
                <div className="p-6 border-b border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getModuleColor(log.module)} bg-opacity-20`}>
                        {getModuleIcon(log.module)}
                      </div>
                      <div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getModuleColor(log.module)}`}>
                          {log.module}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(index)}
                      <button
                        onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                        className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                      >
                        {expandedId === log.id ? 
                          <ChevronUp className="w-5 h-5 text-white/60" /> : 
                          <ChevronDown className="w-5 h-5 text-white/60" />
                        }
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-white/40 text-xs gap-2">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-white/60 text-xs font-medium mb-2">PROMPT</p>
                    <p className="text-white/90 text-sm leading-relaxed line-clamp-2">
                      {log.prompt}
                    </p>
                  </div>

                  <div className={`transition-all duration-300 overflow-hidden ${
                    expandedId === log.id ? 'max-h-96' : 'max-h-24'
                  }`}>
                    <p className="text-white/60 text-xs font-medium mb-2">RESPONSE</p>
                    <pre className={`text-sm text-gray-300 whitespace-pre-wrap font-mono ${
                      expandedId !== log.id ? 'line-clamp-2' : ''
                    }`}>
                      {log.response}
                    </pre>
                  </div>

                  {expandedId !== log.id && log.response.length > 150 && (
                    <button
                      onClick={() => setExpandedId(log.id)}
                      className="mt-2 text-purple-300 hover:text-purple-200 text-xs font-medium transition-colors"
                    >
                      Read more →
                    </button>
                  )}
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 bg-black/20 border-t border-white/5">
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span>AI Generated</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}