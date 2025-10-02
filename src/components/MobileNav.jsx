import React, { useState } from 'react'
import { 
  Home as HomeIcon, 
  FileText, 
  Search, 
  FolderOpen, 
  Users,
  Scale,
  Menu,
  X
} from 'lucide-react'

const MobileNav = ({ activeSection, setActiveSection, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'template-library', label: 'Template Library', icon: FileText },
    { id: 'legal-queries', label: 'Legal Queries / Analysis', icon: Search },
    { id: 'completed-documents', label: 'Completed Documents', icon: FolderOpen },
    { id: 'my-legal-counsel', label: 'My Legal Counsel', icon: Users }
  ]

  return (
    <>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Scale className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">FoundersSide</h1>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setIsOpen(false)}>
          <div className="bg-white w-64 h-full shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">FoundersSide</h1>
              </div>
            </div>

            <nav className="py-4">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.id}
                    className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveSection(item.id)
                      setIsOpen(false)
                    }}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                )
              })}
            </nav>

            <div className="p-4 border-t border-gray-200">
              <div className="text-xs text-gray-500 text-center">
                © 2024 FoundersSide Demo
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default MobileNav
