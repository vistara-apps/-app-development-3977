import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ResumeProvider } from './contexts/ResumeContext'
import HomePage from './pages/HomePage'
import ResumeBuilder from './pages/ResumeBuilder'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <AuthProvider>
      <ResumeProvider>
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/builder" element={<ResumeBuilder />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </ResumeProvider>
    </AuthProvider>
  )
}

export default App