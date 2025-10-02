import React, { useState } from 'react'
import { 
  Upload, 
  FileText, 
  Search, 
  Bot, 
  Database,
  Settings,
  Play,
  Download,
  MessageCircle,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const LegalQueries = () => {
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  const [queryType, setQueryType] = useState('knowledge-base')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [queryText, setQueryText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const models = [
    { id: 'gpt-4', name: 'GPT-4', description: 'Most capable model for complex legal analysis' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: 'Fast and efficient for general queries' },
    { id: 'claude-3', name: 'Claude 3', description: 'Excellent for document analysis and reasoning' },
    { id: 'legal-bert', name: 'Legal-BERT', description: 'Specialized legal language model' }
  ]

  const templatePrompts = [
    'Analyze this contract for potential risks and liabilities',
    'Identify key terms and obligations in this agreement',
    'Compare this document with standard industry practices',
    'Extract important dates, deadlines, and milestones',
    'Summarize the main provisions and their implications',
    'Check for compliance with relevant regulations'
  ]

  const recentQueries = [
    { query: 'Analyze employment agreement risks', model: 'GPT-4', date: '2024-01-15', status: 'completed' },
    { query: 'Compare NDA terms with industry standard', model: 'Claude 3', date: '2024-01-14', status: 'completed' },
    { query: 'Extract key dates from SAFE agreement', model: 'GPT-3.5', date: '2024-01-13', status: 'completed' }
  ]

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Legal Queries / Analysis</h1>
        <p className="text-gray-600 mt-2">Query your knowledge base or analyze uploaded documents with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Analysis Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Model Selection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select AI Model</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {models.map((model) => (
                <div
                  key={model.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedModel === model.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedModel(model.id)}
                >
                  <div className="flex items-center space-x-3">
                    <Bot className="w-5 h-5 text-blue-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">{model.name}</h3>
                      <p className="text-sm text-gray-600">{model.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Query Type Selection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Query Type</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  queryType === 'knowledge-base'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setQueryType('knowledge-base')}
              >
                <div className="flex items-center space-x-3">
                  <Database className="w-5 h-5 text-green-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Knowledge Base</h3>
                    <p className="text-sm text-gray-600">Query completed documents</p>
                  </div>
                </div>
              </div>
              <div
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  queryType === 'document-analysis'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setQueryType('document-analysis')}
              >
                <div className="flex items-center space-x-3">
                  <FileText className="w-5 h-5 text-purple-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Document Analysis</h3>
                    <p className="text-sm text-gray-600">Upload and analyze documents</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Query Input */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {queryType === 'knowledge-base' ? 'Query Knowledge Base' : 'Document Analysis'}
            </h2>
            
            {queryType === 'document-analysis' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Document
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <span className="text-blue-600 hover:text-blue-700">Click to upload</span> or drag and drop
                  </label>
                  {uploadedFile && (
                    <p className="text-sm text-gray-600 mt-2">
                      Selected: {uploadedFile.name}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Query
              </label>
              <textarea
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Enter your legal question or analysis request..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {templatePrompts.slice(0, 3).map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setQueryText(prompt)}
                    className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAnalyze}
                disabled={!queryText || isAnalyzing}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Analyze</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Queries */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Queries</h2>
            <div className="space-y-3">
              {recentQueries.map((query, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{query.query}</span>
                    {query.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                    )}
                  </div>
                  <div className="text-xs text-gray-600">
                    <span>{query.model}</span> • <span>{query.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export Analysis</span>
              </button>
              <button className="w-full btn-secondary text-left flex items-center space-x-2">
                <MessageCircle className="w-4 h-4" />
                <span>Share with Counsel</span>
              </button>
              <button className="w-full btn-secondary text-left flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Analysis Settings</span>
              </button>
            </div>
          </div>

          {/* Template Prompts */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Template Prompts</h2>
            <div className="space-y-2">
              {templatePrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setQueryText(prompt)}
                  className="w-full text-left p-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LegalQueries
