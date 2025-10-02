import React, { useState } from 'react'
import { 
  Plus, 
  Download, 
  Upload, 
  MessageCircle,
  Building2,
  Bot,
  FileText,
  Search,
  Filter
} from 'lucide-react'

const TemplateLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const templates = [
    {
      id: 1,
      name: 'Mutual NDA',
      description: 'Non-disclosure agreement for mutual confidentiality',
      source: 'law-firm',
      firmName: 'Smith & Associates',
      category: 'Confidentiality',
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      name: '1-Way NDA',
      description: 'One-way non-disclosure agreement',
      source: 'ai',
      category: 'Confidentiality',
      lastUpdated: '2024-01-10'
    },
    {
      id: 3,
      name: 'SAFE',
      description: 'Simple Agreement for Future Equity',
      source: 'law-firm',
      firmName: 'Tech Legal Partners',
      category: 'Investment',
      lastUpdated: '2024-01-12'
    },
    {
      id: 4,
      name: 'Convertible Note',
      description: 'Convertible promissory note agreement',
      source: 'ai',
      category: 'Investment',
      lastUpdated: '2024-01-08'
    },
    {
      id: 5,
      name: 'Option Agreement',
      description: 'Stock option grant agreement',
      source: 'law-firm',
      firmName: 'Corporate Legal Group',
      category: 'Employment',
      lastUpdated: '2024-01-14'
    },
    {
      id: 6,
      name: 'Independent Contractor Agreement',
      description: 'Contractor service agreement',
      source: 'ai',
      category: 'Employment',
      lastUpdated: '2024-01-11'
    },
    {
      id: 7,
      name: 'Employment Agreement',
      description: 'Standard employment contract',
      source: 'law-firm',
      firmName: 'HR Legal Solutions',
      category: 'Employment',
      lastUpdated: '2024-01-13'
    },
    {
      id: 8,
      name: 'Master Services Agreement',
      description: 'Comprehensive services contract',
      source: 'ai',
      category: 'Services',
      lastUpdated: '2024-01-09'
    },
    {
      id: 9,
      name: 'Referral Agreement',
      description: 'Business referral partnership agreement',
      source: 'law-firm',
      firmName: 'Partnership Legal',
      category: 'Partnership',
      lastUpdated: '2024-01-16'
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || template.source === filterType
    return matchesSearch && matchesFilter
  })

  const getSourceIcon = (source) => {
    if (source === 'law-firm') {
      return <Building2 className="w-5 h-5 text-blue-600" />
    } else {
      return <Bot className="w-5 h-5 text-gray-400" />
    }
  }

  const getSourceBadge = (template) => {
    if (template.source === 'law-firm') {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          <Building2 className="w-3 h-3 mr-1" />
          {template.firmName}
        </span>
      )
    } else {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
          <Bot className="w-3 h-3 mr-1" />
          AI Generated
        </span>
      )
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Template Library</h1>
          <p className="text-gray-600 mt-2">Browse and manage your legal document templates</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add New Template</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Sources</option>
            <option value="law-firm">Law Firm</option>
            <option value="ai">AI Generated</option>
          </select>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="template-box">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                {getSourceIcon(template.source)}
                <h3 className="font-semibold text-gray-900">{template.name}</h3>
              </div>
              {getSourceBadge(template)}
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{template.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Category: {template.category}</span>
                <span>Updated: {template.lastUpdated}</span>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <button className="w-full btn-primary text-sm">
                Generate Initial Draft
              </button>
              <div className="flex space-x-2">
                <button className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1">
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </button>
                <button className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1">
                  <MessageCircle className="w-3 h-3" />
                  <span>Request</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          <button className="btn-primary">Add New Template</button>
        </div>
      )}
    </div>
  )
}

export default TemplateLibrary
