import React from 'react'
import { 
  Home as HomeIcon, 
  FileText, 
  Search, 
  FolderOpen, 
  Users,
  Scale
} from 'lucide-react'

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'template-library', label: 'Template Library', icon: FileText },
    { id: 'legal-queries', label: 'Legal Queries / Analysis', icon: Search },
    { id: 'completed-documents', label: 'Completed Documents', icon: FolderOpen },
    { id: 'my-legal-counsel', label: 'My Legal Counsel', icon: Users }
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col hidden lg:flex">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Scale className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">FoundersSide</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.id}
              className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <Icon className="w-5 h-5 mr-3" />
              <span className="font-medium">{item.label}</span>
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          © 2024 FoundersSide Demo
        </div>
      </div>
    </div>
  )
}

export default Sidebar
