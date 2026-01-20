import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import Title from './components/Title'
import SearchSection from './components/SearchSection'
import Footer from './components/Footer'
import ContentSection from './components/ContentSection'

function App() {

  return (
    <div className='main'>
      <Title />
      <div className='nav-content'>
        <div>
          <SearchSection />
          <NavBar />
        </div>
        
        <ContentSection />
      </div>
      
      <Footer />
    </div>
  )
}

export default App
