import  {StrictMode}  from 'react'

import './App.css'
import MainContent from './MainContent'
import Footer from './footer'
import Header from './Header'

function App() {

  return (
     <StrictMode>
          <Header/>
          <MainContent/>
          <Footer/>
      </StrictMode>
  )
}

export default App
