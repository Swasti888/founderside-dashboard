import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import Home from './components/Home'
import TemplateLibrary from './components/TemplateLibrary'
import LegalQueries from './components/LegalQueries'
import CompletedDocuments from './components/CompletedDocuments'
import MyLegalCounsel from './components/MyLegalCounsel'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home />
      case 'template-library':
        return <TemplateLibrary />
      case 'legal-queries':
        return <LegalQueries />
      case 'completed-documents':
        return <CompletedDocuments />
      case 'my-legal-counsel':
        return <MyLegalCounsel />
      default:
        return <Home />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <MobileNav 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isOpen={mobileMenuOpen}
        setIsOpen={setMobileMenuOpen}
      />
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-6 lg:p-8">
          {renderActiveSection()}
        </div>
      </main>
    </div>
  )
}

export default App
