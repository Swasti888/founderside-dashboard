import React from 'react'
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react'

const Home = () => {
  const stats = [
    { label: 'Active Documents', value: '12', icon: FileText, color: 'text-blue-600' },
    { label: 'Pending Review', value: '3', icon: Clock, color: 'text-yellow-600' },
    { label: 'Completed This Month', value: '8', icon: CheckCircle, color: 'text-green-600' },
    { label: 'Templates Available', value: '9', icon: FileText, color: 'text-purple-600' }
  ]

  const recentActivity = [
    { action: 'Generated Mutual NDA draft', time: '2 hours ago', type: 'success' },
    { action: 'Employment Agreement signed', time: '1 day ago', type: 'success' },
    { action: 'SAFE template requested from counsel', time: '2 days ago', type: 'pending' },
    { action: 'Convertible Note analysis completed', time: '3 days ago', type: 'success' }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your legal documents.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full btn-primary text-left">
              Generate New Document
            </button>
            <button className="w-full btn-secondary text-left">
              Upload Document for Analysis
            </button>
            <button className="w-full btn-secondary text-left">
              Message My Legal Counsel
            </button>
            <button className="w-full btn-secondary text-left">
              Browse Template Library
            </button>
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
          <AlertCircle className="w-5 h-5 text-gray-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Employment Agreement Review</p>
              <p className="text-sm text-gray-600">Due in 2 days</p>
            </div>
            <span className="px-2 py-1 bg-yellow-200 text-yellow-800 text-xs font-medium rounded-full">
              High Priority
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">SAFE Template Request</p>
              <p className="text-sm text-gray-600">Due in 5 days</p>
            </div>
            <span className="px-2 py-1 bg-blue-200 text-blue-800 text-xs font-medium rounded-full">
              Medium Priority
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
