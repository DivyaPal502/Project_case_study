import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useStore } from './store/useStore'
import { ChatInterface } from './features/ChatInterface'
import { ComparisonView } from './features/ComparisonView'
import { MessageSquare, BarChart2, Home, Sparkles, User, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

const queryClient = new QueryClient()

function MainLayout() {
  const { activeView, setActiveView, comparisonList } = useStore()

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 z-[100] transition-all duration-300">
        <div className="max-w-[1400px] mx-auto pl-4 md:pl-6 pr-4 md:pr-12">
          <div className="flex justify-between h-16 items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveView('chat')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-blue-600 text-white p-2 rounded-lg shadow-lg shadow-blue-200">
                  <Home size={18} strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-slate-900 leading-none">Agent <span className="text-blue-600">Mira</span></span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-0.5">Real Estate AI</span>
              </div>
            </motion.div>

            <div className="hidden md:flex items-center space-x-1 bg-slate-100/50 p-1 rounded-xl border border-slate-200/60">
              <button
                onClick={() => setActiveView('chat')}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all duration-300 ${activeView === 'chat'
                  ? 'bg-white text-blue-600 shadow-sm translate-y-0'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                  }`}
              >
                <MessageSquare size={16} />
                Search
              </button>
              <button
                onClick={() => setActiveView('compare')}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition-all duration-300 ${activeView === 'compare'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                  }`}
              >
                <BarChart2 size={16} />
                Compare
                {comparisonList.length > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 outline outline-2 outline-white text-[9px] font-black text-white shadow-sm"
                  >
                    {comparisonList.length}
                  </motion.span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all">
                <Settings size={20} />
              </button>
              <div className="h-5 w-[1px] bg-slate-200"></div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-slate-200 hover:bg-blue-600 hover:shadow-blue-300 transition-all"
              >
                <User size={18} />
                <span>Signin</span>
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-20 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, x: activeView === 'chat' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: activeView === 'chat' ? 20 : -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeView === 'chat' ? <ChatInterface /> : <ComparisonView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-4 px-6 py-3 bg-slate-900/90 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-black text-white/70 uppercase tracking-widest whitespace-nowrap">ML Nodes Online</span>
        </div>
        <div className="h-4 w-[1px] bg-white/10"></div>
        <span className="text-[10px] font-bold text-white/50 whitespace-nowrap">v2.4.0 Stable</span>
      </footer>
    </div>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainLayout />
    </QueryClientProvider>
  )
}

export default App

