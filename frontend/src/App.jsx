import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Tractor, Wheat, Droplets, Thermometer, Battery, Map, Play, Pause, Settings, AlertCircle, CheckCircle, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8003'

function App() {
  const [robotStatus, setRobotStatus] = useState('idle')
  const [robotData, setRobotData] = useState(null)
  const [fieldData, setFieldData] = useState([])
  const [harvestStats, setHarvestStats] = useState(null)

  useEffect(() => {
    fetchRobotData()
    fetchFieldData()
    fetchHarvestStats()
    const interval = setInterval(fetchRobotData, 2000)
    return () => clearInterval(interval)
  }, [])

  const fetchRobotData = async () => {
    try {
      const response = await axios.get(`${API_URL}/robot`)
      setRobotData(response.data)
    } catch (error) {
      console.error('Failed to fetch robot data:', error)
    }
  }

  const fetchFieldData = async () => {
    try {
      const response = await axios.get(`${API_URL}/field`)
      setFieldData(response.data)
    } catch (error) {
      console.error('Failed to fetch field data:', error)
    }
  }

  const fetchHarvestStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/stats`)
      setHarvestStats(response.data)
    } catch (error) {
      console.error('Failed to fetch harvest stats:', error)
    }
  }

  const toggleRobot = async () => {
    try {
      const action = robotStatus === 'idle' ? 'start' : 'stop'
      await axios.post(`${API_URL}/robot/control`, { action })
      setRobotStatus(robotStatus === 'idle' ? 'active' : 'idle')
    } catch (error) {
      console.error('Robot control failed:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-amber-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Tractor className="w-8 h-8 text-amber-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              SmartHarvest
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${robotStatus === 'active' ? 'bg-green-500/10 border border-green-500/20' : 'bg-gray-500/10 border border-gray-500/20'}`}>
              <Activity className={`w-4 h-4 ${robotStatus === 'active' ? 'text-green-400' : 'text-gray-400'}`} />
              <span className={robotStatus === 'active' ? 'text-green-400' : 'text-gray-400'}>{robotStatus}</span>
            </div>
            <Settings className="w-6 h-6 text-gray-400 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Wheat className="w-5 h-5 text-amber-400" />
              <span className="text-gray-400 text-sm">Harvested Today</span>
            </div>
            <p className="text-3xl font-bold text-amber-400">{harvestStats?.harvested_today || 0} kg</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Map className="w-5 h-5 text-orange-400" />
              <span className="text-gray-400 text-sm">Area Covered</span>
            </div>
            <p className="text-3xl font-bold text-orange-400">{harvestStats?.area_covered || 0} ha</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-yellow-400" />
              <span className="text-gray-400 text-sm">Pick Accuracy</span>
            </div>
            <p className="text-3xl font-bold text-yellow-400">{harvestStats?.accuracy || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-lime-500/10 to-lime-500/5 border border-lime-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Battery className="w-5 h-5 text-lime-400" />
              <span className="text-gray-400 text-sm">Battery</span>
            </div>
            <p className="text-3xl font-bold text-lime-400">{robotData?.battery || 0}%</p>
          </div>
        </motion.div>

        {/* Robot Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-amber-400">Robot Control Center</h2>
            <button
              onClick={toggleRobot}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                robotStatus === 'active'
                  ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                  : 'bg-amber-500/20 border border-amber-500/40 text-amber-400'
              }`}
            >
              {robotStatus === 'active' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {robotStatus === 'active' ? 'Stop Robot' : 'Start Robot'}
            </button>
          </div>

          {robotData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Droplets className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-400 text-sm">Soil Moisture</span>
                </div>
                <p className="text-2xl font-bold text-white">{robotData.soil_moisture}%</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Thermometer className="w-5 h-5 text-red-400" />
                  <span className="text-gray-400 text-sm">Temperature</span>
                </div>
                <p className="text-2xl font-bold text-white">{robotData.temperature}°C</p>
              </div>
              <div className="bg-[#0a0a0f]/50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Activity className="w-5 h-5 text-green-400" />
                  <span className="text-gray-400 text-sm">Speed</span>
                </div>
                <p className="text-2xl font-bold text-white">{robotData.speed} m/s</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Field Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-amber-400">Field Analysis</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={fieldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="section" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #f59e0b' }}
                itemStyle={{ color: '#e0e0e0' }}
              />
              <Area type="monotone" dataKey="ripeness" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} name="Ripeness %" />
              <Area type="monotone" dataKey="yield" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Yield kg/ha" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-amber-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-amber-400">System Alerts</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <div className="flex-1">
                <p className="font-semibold">Low Battery Warning</p>
                <p className="text-sm text-gray-400">Robot battery at 25%. Return to charging station recommended.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div className="flex-1">
                <p className="font-semibold">Harvest Complete - Section A</p>
                <p className="text-sm text-gray-400">Section A harvested successfully. 450kg collected.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
              <AlertCircle className="w-5 h-5 text-blue-400" />
              <div className="flex-1">
                <p className="font-semibold">Irrigation Needed - Section C</p>
                <p className="text-sm text-gray-400">Soil moisture below threshold. Automated irrigation scheduled.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
