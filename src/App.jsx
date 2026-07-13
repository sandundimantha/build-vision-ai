import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ProjectProvider } from './context/ProjectContext'
import LandingPage from './pages/LandingPage'
import MainWorkspace from './pages/MainWorkspace'

function App() {
  return (
    <ProjectProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/workspace" element={<MainWorkspace />} />
        </Routes>
      </BrowserRouter>
    </ProjectProvider>
  )
}


export default App


