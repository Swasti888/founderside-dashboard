import React, { useState } from 'react'
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Star,
  Building2,
  User,
  Send,
  Paperclip,
  Bell,
  Settings,
  Download
} from 'lucide-react'

const MyLegalCounsel = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [messageText, setMessageText] = useState('')
  const [isOnline, setIsOnline] = useState(true)

  const counselProfile = {
    name: 'Sarah Johnson',
    title: 'Senior Partner',
    firm: 'Johnson & Associates LLP',
    email: 'sarah.johnson@johnsonlaw.com',
    phone: '+1 (555) 123-4567',
    specialties: ['Corporate Law', 'Contract Negotiation', 'M&A'],
    experience: '15 years',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    firmLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop'
  }

  const announcements = [
    {
      id: 1,
      title: 'New Template Available',
      message: 'I\'ve added a new SAFE agreement template to your library. It includes the latest market terms.',
      date: '2024-01-15',
      type: 'template',
      read: false
    },
    {
      id: 2,
      title: 'Document Review Complete',
      message: 'Your employment agreement has been reviewed and is ready for execution. Please review the changes.',
      date: '2024-01-14',
      type: 'review',
      read: false
    },
    {
      id: 3,
      title: 'Upcoming Deadline',
      message: 'Reminder: Your convertible note agreement expires in 5 days. Would you like me to prepare a renewal?',
      date: '2024-01-13',
      type: 'deadline',
      read: true
    },
    {
      id: 4,
      title: 'Legal Update',
      message: 'New regulations affecting employment contracts will take effect next month. I\'ll update your templates accordingly.',
      date: '2024-01-12',
      type: 'update',
      read: true
    }
  ]

  const recentMessages = [
    {
      id: 1,
      sender: 'Sarah Johnson',
      message: 'I\'ve reviewed your SAFE agreement. The terms look good, but I recommend adding a valuation cap.',
      timestamp: '2 hours ago',
      isCounsel: true
    },
    {
      id: 2,
      sender: 'You',
      message: 'Thanks for the review. What valuation cap would you suggest?',
      timestamp: '1 hour ago',
      isCounsel: false
    },
    {
      id: 3,
      sender: 'Sarah Johnson',
      message: 'Based on your current metrics, I\'d recommend $5M. This aligns with industry standards for your stage.',
      timestamp: '30 minutes ago',
      isCounsel: true
    }
  ]

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case 'template':
        return <FileText className="w-4 h-4 text-blue-600" />
      case 'review':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'deadline':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />
      case 'update':
        return <Bell className="w-4 h-4 text-purple-600" />
      default:
        return <Bell className="w-4 h-4 text-gray-600" />
    }
  }

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // In a real app, this would send the message
      setMessageText('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Legal Counsel</h1>
        <p className="text-gray-600 mt-2">Connect with your legal team and manage communications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Counsel Profile */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <img
                  src={counselProfile.avatar}
                  alt={counselProfile.name}
                  className="w-20 h-20 rounded-full mx-auto mb-3"
                />
                <div className={`absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-white ${
                  isOnline ? 'bg-green-500' : 'bg-gray-400'
                }`} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">{counselProfile.name}</h2>
              <p className="text-gray-600">{counselProfile.title}</p>
              <div className="flex items-center justify-center space-x-1 mt-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium text-gray-900">{counselProfile.rating}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Building2 className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{counselProfile.firm}</p>
                  <p className="text-sm text-gray-600">{counselProfile.experience} experience</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">{counselProfile.email}</span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">{counselProfile.phone}</span>
              </div>

              <div>
                <h3 className="font-medium text-gray-900 mb-2">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {counselProfile.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <button className="w-full btn-primary flex items-center justify-center space-x-2">
                <MessageCircle className="w-4 h-4" />
                <span>Message My Counsel</span>
              </button>
              <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Request Template</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'profile'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Announcements
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'messages'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Messages
                </button>
                <button
                  onClick={() => setActiveTab('documents')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'documents'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Shared Documents
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'profile' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Announcements</h3>
                    <button className="text-sm text-blue-600 hover:text-blue-700">Mark all as read</button>
                  </div>
                  <div className="space-y-3">
                    {announcements.map((announcement) => (
                      <div
                        key={announcement.id}
                        className={`p-4 border rounded-lg ${
                          !announcement.read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          {getAnnouncementIcon(announcement.type)}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-gray-900">{announcement.title}</h4>
                              <span className="text-sm text-gray-500">{announcement.date}</span>
                            </div>
                            <p className="text-gray-700 mt-1">{announcement.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Messages</h3>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {recentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isCounsel ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.isCounsel
                              ? 'bg-gray-100 text-gray-900'
                              : 'bg-blue-600 text-white'
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                          <p className={`text-xs mt-1 ${
                            message.isCounsel ? 'text-gray-500' : 'text-blue-100'
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <button
                        onClick={handleSendMessage}
                        className="btn-primary flex items-center space-x-1"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Documents Shared by Counsel</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <div>
                          <h4 className="font-medium text-gray-900">Updated SAFE Template</h4>
                          <p className="text-sm text-gray-600">Shared 2 hours ago</p>
                        </div>
                      </div>
                      <button className="btn-secondary text-sm px-3 py-1">Download</button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-gray-500" />
                        <div>
                          <h4 className="font-medium text-gray-900">Employment Agreement Review</h4>
                          <p className="text-sm text-gray-600">Shared 1 day ago</p>
                        </div>
                      </div>
                      <button className="btn-secondary text-sm px-3 py-1">Download</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="btn-secondary text-left flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Schedule Meeting</span>
              </button>
              <button className="btn-secondary text-left flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Request Document Review</span>
              </button>
              <button className="btn-secondary text-left flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Download Firm Resources</span>
              </button>
              <button className="btn-secondary text-left flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Communication Preferences</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyLegalCounsel
