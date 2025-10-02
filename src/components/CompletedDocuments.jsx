import React, { useState } from 'react'
import { 
  Folder, 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Search,
  Filter,
  Calendar,
  User,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical
} from 'lucide-react'

const CompletedDocuments = () => {
  const [activeFolder, setActiveFolder] = useState('executed-docs')
  const [searchTerm, setSearchTerm] = useState('')
  const [viewMode, setViewMode] = useState('grid')

  const folders = [
    {
      id: 'executed-docs',
      name: 'Executed Docs',
      count: 24,
      description: 'Signed and executed legal documents',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 'drafts',
      name: 'Drafts',
      count: 8,
      description: 'Documents in progress',
      icon: Edit,
      color: 'text-yellow-600'
    },
    {
      id: 'minute-books',
      name: 'Minute Books',
      count: 12,
      description: 'Corporate governance documents',
      icon: Shield,
      color: 'text-blue-600',
      managedByCounsel: true
    }
  ]

  const documents = {
    'executed-docs': [
      {
        id: 1,
        name: 'Employment Agreement - John Smith.pdf',
        type: 'pdf',
        size: '2.4 MB',
        dateModified: '2024-01-15',
        status: 'executed',
        parties: ['John Smith', 'Acme Corp'],
        category: 'Employment'
      },
      {
        id: 2,
        name: 'Mutual NDA - TechCorp.pdf',
        type: 'pdf',
        size: '1.8 MB',
        dateModified: '2024-01-14',
        status: 'executed',
        parties: ['Acme Corp', 'TechCorp Inc'],
        category: 'Confidentiality'
      },
      {
        id: 3,
        name: 'SAFE Agreement - Investor.pdf',
        type: 'pdf',
        size: '3.2 MB',
        dateModified: '2024-01-12',
        status: 'executed',
        parties: ['Acme Corp', 'Investor LLC'],
        category: 'Investment'
      }
    ],
    'drafts': [
      {
        id: 4,
        name: 'Convertible Note - Draft v3.docx',
        type: 'docx',
        size: '1.2 MB',
        dateModified: '2024-01-16',
        status: 'draft',
        parties: ['Acme Corp', 'Investor LLC'],
        category: 'Investment'
      },
      {
        id: 5,
        name: 'MSA - Client Services.docx',
        type: 'docx',
        size: '2.1 MB',
        dateModified: '2024-01-15',
        status: 'draft',
        parties: ['Acme Corp', 'Client Services Inc'],
        category: 'Services'
      }
    ],
    'minute-books': [
      {
        id: 6,
        name: 'Board Resolution - Q4 2023.pdf',
        type: 'pdf',
        size: '1.5 MB',
        dateModified: '2024-01-10',
        status: 'executed',
        parties: ['Acme Corp Board'],
        category: 'Governance',
        managedByCounsel: true
      },
      {
        id: 7,
        name: 'Shareholder Agreement.pdf',
        type: 'pdf',
        size: '4.2 MB',
        dateModified: '2024-01-08',
        status: 'executed',
        parties: ['Acme Corp', 'Shareholders'],
        category: 'Governance',
        managedByCounsel: true
      }
    ]
  }

  const currentDocuments = documents[activeFolder] || []

  const getStatusIcon = (status) => {
    switch (status) {
      case 'executed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'draft':
        return <Edit className="w-4 h-4 text-yellow-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getFileIcon = (type) => {
    return <FileText className="w-5 h-5 text-gray-500" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Completed Documents</h1>
          <p className="text-gray-600 mt-2">Manage your legal document library</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Folder Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {folders.map((folder) => {
          const Icon = folder.icon
          return (
            <div
              key={folder.id}
              className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                activeFolder === folder.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setActiveFolder(folder.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <Icon className={`w-5 h-5 ${folder.color}`} />
                  <h3 className="font-semibold text-gray-900">{folder.name}</h3>
                </div>
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                  {folder.count}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{folder.description}</p>
              {folder.managedByCounsel && (
                <div className="flex items-center space-x-1">
                  <Shield className="w-3 h-3 text-blue-600" />
                  <span className="text-xs text-blue-600 font-medium">Managed by Counsel</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Search and Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>All Categories</option>
            <option>Employment</option>
            <option>Investment</option>
            <option>Confidentiality</option>
            <option>Services</option>
            <option>Governance</option>
          </select>
        </div>
      </div>

      {/* Documents Grid/List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {folders.find(f => f.id === activeFolder)?.name} ({currentDocuments.length})
            </h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400'}`}
              >
                <div className="w-4 h-4 flex flex-col space-y-0.5">
                  <div className="bg-current h-0.5 rounded"></div>
                  <div className="bg-current h-0.5 rounded"></div>
                  <div className="bg-current h-0.5 rounded"></div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentDocuments.map((doc) => (
                <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      {getFileIcon(doc.type)}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{doc.name}</h3>
                        <p className="text-sm text-gray-600">{doc.size}</p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{doc.category}</span>
                      <span>{doc.dateModified}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(doc.status)}
                      <span className="text-xs text-gray-600 capitalize">{doc.status}</span>
                    </div>
                    {doc.managedByCounsel && (
                      <div className="flex items-center space-x-1">
                        <Shield className="w-3 h-3 text-blue-600" />
                        <span className="text-xs text-blue-600 font-medium">Counsel Editor Rights</span>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>View</span>
                    </button>
                    <button className="flex-1 btn-secondary text-sm flex items-center justify-center space-x-1">
                      <Download className="w-3 h-3" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {currentDocuments.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    {getFileIcon(doc.type)}
                    <div>
                      <h3 className="font-medium text-gray-900">{doc.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{doc.size}</span>
                        <span>{doc.dateModified}</span>
                        <span>{doc.category}</span>
                        {doc.managedByCounsel && (
                          <span className="text-blue-600 font-medium">Counsel Managed</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(doc.status)}
                    <button className="btn-secondary text-sm px-3 py-1">View</button>
                    <button className="btn-secondary text-sm px-3 py-1">Download</button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {currentDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No documents found</h3>
          <p className="text-gray-600 mb-4">Upload documents to get started</p>
          <button className="btn-primary">Upload Document</button>
        </div>
      )}
    </div>
  )
}

export default CompletedDocuments
