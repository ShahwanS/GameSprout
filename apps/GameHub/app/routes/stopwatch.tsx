import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Timer, Play, Pause, Square, RotateCcw } from "lucide-react"

export const loader = () => {
  return null;
}

const Stopwatch = () => {
  const [elapsedStopWatch, setElapsedStopwatch] = useState(0);
  const [elapsedStopCountdown, setElapsedCountdown] = useState(0);
  const [stateStopwatch, setStateStopwatch] = useState<"initial" | "running" | "paused">("initial")
  const [stateCountdown, setStateCountdown] = useState<"initial" | "running" | "paused">("initial")
  const [showTimeUpNotification, setShowTimeUpNotification] = useState(false)
  const [activeTab, setActiveTab] = useState<"stopwatch" | "countdown">("stopwatch")
  const stopwatchIntervalRef = useRef<NodeJS.Timeout>()
  const countdownIntervalRef = useRef<NodeJS.Timeout>()
  const countdownRef = useRef<number | undefined>()

  function handleStart() {
    if (stopwatchIntervalRef.current) {
      clearInterval(stopwatchIntervalRef.current)
    }
    
    stopwatchIntervalRef.current = setInterval(() => {
      setElapsedStopwatch(prev => prev + 1)
    }, 1000)
    setStateStopwatch("running")
  }

  function clear() {
    if(stopwatchIntervalRef.current){
      clearInterval(stopwatchIntervalRef.current)
      stopwatchIntervalRef.current = undefined
    }
  }

  function handlePause() {
    clear()
    setStateStopwatch("paused")
  }

  function handleRestart() {
    clear()
    setStateStopwatch("initial")
    setElapsedStopwatch(0)
  }


  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }


  function startCountdown(){
    if (!countdownRef.current || countdownRef.current <= 0) return;
    
    setStateCountdown("running")
    setElapsedCountdown(countdownRef.current)
    setShowTimeUpNotification(false)
    
    countdownIntervalRef.current = setInterval(() => {
      setElapsedCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current)
          setStateCountdown("initial")
          setShowTimeUpNotification(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  function handleCountdownPause() {
    if(countdownIntervalRef.current){
      clearInterval(countdownIntervalRef.current)
      countdownIntervalRef.current = undefined
    }
    setStateCountdown("paused")
  }

  function handleCountdownResume() {
    if (elapsedStopCountdown <= 0) return;
    
    setStateCountdown("running")
    setShowTimeUpNotification(false)
    countdownIntervalRef.current = setInterval(() => {
      setElapsedCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current)
          setStateCountdown("initial")
          setShowTimeUpNotification(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  function handleCountdownRestart() {
    if(countdownIntervalRef.current){
      clearInterval(countdownIntervalRef.current)
      countdownIntervalRef.current = undefined
    }
    setStateCountdown("initial")
    setElapsedCountdown(0)
    setShowTimeUpNotification(false)
  }

  useEffect(() => {
    return () => {
      if (stopwatchIntervalRef.current) {
        clearInterval(stopwatchIntervalRef.current)
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current)
      }
    }
  }, [])

  // Floating animation elements
  const floatingElements = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: i * 0.5,
    duration: 6 + Math.random() * 4,
    size: 20 + Math.random() * 40,
  }))

  return (
    <div className="min-h-screen bg-[radial-gradient(120%_120%_at_10%_-10%,#1f283a_0%,#0b1220_55%,#0a0f1a_100%)] overflow-hidden relative">
      {/* Ambient background blobs */}
      <motion.div
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1], 
          opacity: [0.3, 0.6, 0.3],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2], 
          opacity: [0.5, 0.3, 0.5],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating clock elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className="absolute opacity-20"
            style={{ 
              left: element.left, 
              top: element.top,
              width: element.size,
              height: element.size
            }}
            animate={{ 
              y: [0, -30, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.4, 0.1] 
            }}
            transition={{ 
              duration: element.duration, 
              repeat: Infinity, 
              delay: element.delay, 
              ease: "easeInOut" 
            }}
          >
            <Clock className="w-full h-full text-white/20" />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6">
        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent mb-4">
            Work Timer
          </h1>
          <p className="text-lg text-white/70">Professional stopwatch and countdown timer</p>
        </motion.div>

        {/* Tab container */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          {/* Tab buttons */}
          <div className="flex border-b border-white/10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab("stopwatch")}
              className={`flex-1 p-6 text-center font-bold transition-all ${
                activeTab === "stopwatch"
                  ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white border-b-2 border-blue-400"
                  : "text-white/60 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Stopwatch</span>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab("countdown")}
              className={`flex-1 p-6 text-center font-bold transition-all ${
                activeTab === "countdown"
                  ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border-b-2 border-purple-400"
                  : "text-white/60 hover:text-white/80 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Timer className="w-5 h-5" />
                <span>Countdown</span>
              </div>
            </motion.button>
          </div>

          {/* Tab content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {/* Stopwatch tab */}
              {activeTab === "stopwatch" && (
                <motion.div
                  key="stopwatch-tab"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Time display */}
                  <motion.div 
                    className="text-6xl sm:text-7xl font-mono text-center mb-8 relative"
                    animate={{
                      textShadow: stateStopwatch === "running" 
                        ? ["0 0 20px rgba(59, 130, 246, 0.5)", "0 0 40px rgba(59, 130, 246, 0.8)", "0 0 20px rgba(59, 130, 246, 0.5)"]
                        : "0 0 10px rgba(59, 130, 246, 0.3)"
                    }}
                    transition={{ duration: 2, repeat: stateStopwatch === "running" ? Infinity : 0 }}
                  >
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {formatTime(elapsedStopWatch)}
                    </span>
                  </motion.div>
                  
                  {/* Stopwatch controls */}
                  <div className="flex gap-4 justify-center">
                    <AnimatePresence mode="wait">
                      {stateStopwatch === "initial" && (
                        <motion.button
                          key="start"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleStart}
                          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                        >
                          <Play className="w-5 h-5" />
                          Start
                        </motion.button>
                      )}
                      
                      {stateStopwatch === "running" && (
                        <motion.button
                          key="pause"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handlePause}
                          className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                        >
                          <Pause className="w-5 h-5" />
                          Pause
                        </motion.button>
                      )}
                      
                      {stateStopwatch === "paused" && (
                        <>
                          <motion.button
                            key="resume"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleStart}
                            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                          >
                            <Play className="w-5 h-5" />
                            Resume
                          </motion.button>
                          <motion.button
                            key="reset"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleRestart}
                            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                          >
                            <RotateCcw className="w-5 h-5" />
                            Reset
                          </motion.button>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* Countdown tab */}
              {activeTab === "countdown" && (
                <motion.div
                  key="countdown-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Input section */}
                  <div className="mb-6">
                    <motion.input 
                      whileFocus={{ scale: 1.02 }}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        countdownRef.current = Number(e.target.value)
                      }} 
                      type="number" 
                      min="0" 
                      className="w-full text-2xl font-mono text-center p-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all backdrop-blur-sm"
                      placeholder="Enter seconds"
                    />
                  </div>
                  
                  {/* Time display */}
                  <motion.div 
                    className="text-6xl sm:text-7xl font-mono text-center mb-8"
                    animate={{
                      textShadow: stateCountdown === "running" 
                        ? ["0 0 20px rgba(168, 85, 247, 0.5)", "0 0 40px rgba(168, 85, 247, 0.8)", "0 0 20px rgba(168, 85, 247, 0.5)"]
                        : "0 0 10px rgba(168, 85, 247, 0.3)"
                    }}
                    transition={{ duration: 2, repeat: stateCountdown === "running" ? Infinity : 0 }}
                  >
                    <span className={`bg-gradient-to-r ${
                      elapsedStopCountdown <= 10 && stateCountdown === "running"
                        ? "from-red-400 to-red-600"
                        : "from-purple-400 to-pink-400"
                    } bg-clip-text text-transparent`}>
                      {formatTime(elapsedStopCountdown)}
                    </span>
                  </motion.div>
                  
                  {/* Countdown controls */}
                  <div className="flex gap-4 justify-center">
                    <AnimatePresence mode="wait">
                      {stateCountdown === "initial" && (
                        <motion.button
                          key="countdown-start"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={startCountdown}
                          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                        >
                          <Play className="w-5 h-5" />
                          Start
                        </motion.button>
                      )}
                      
                      {stateCountdown === "running" && (
                        <motion.button
                          key="countdown-pause"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleCountdownPause}
                          className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                        >
                          <Pause className="w-5 h-5" />
                          Pause
                        </motion.button>
                      )}
                      
                      {stateCountdown === "paused" && (
                        <>
                          <motion.button
                            key="countdown-resume"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCountdownResume}
                            className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                          >
                            <Play className="w-5 h-5" />
                            Resume
                          </motion.button>
                          <motion.button
                            key="countdown-reset"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCountdownRestart}
                            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                          >
                            <RotateCcw className="w-5 h-5" />
                            Reset
                          </motion.button>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Countdown finished notification */}
      <AnimatePresence>
        {showTimeUpNotification && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              setShowTimeUpNotification(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 cursor-pointer"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 20px 60px -10px rgba(0,0,0,0.6)",
                  "0 25px 80px -15px rgba(239, 68, 68, 0.4)",
                  "0 20px 60px -10px rgba(0,0,0,0.6)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl p-8 text-center text-white shadow-2xl border border-red-400/20 cursor-default"
            >
              <Timer className="w-16 h-16 mx-auto mb-4 animate-bounce" />
              <h3 className="text-3xl font-bold mb-2">Time's Up!</h3>
              <p className="text-xl opacity-90 mb-4">Your countdown has finished</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowTimeUpNotification(false);
                }}
                className="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-xl transition-all border border-white/30"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Stopwatch