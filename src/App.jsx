import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Navbar from './components/Navbar'
import Features from './components/Features'
import Story from './components/Story'
import Contact from './components/Contact'
import Prologue from './components/Prologue'
import PrivacyPolicy from './components/PrivacyPolicy'
import { Route,Routes } from 'react-router-dom'
import Footer from './components/Footer'
import ErrorPage from './components/ErrorPage'
const Home=()=>{
   return(<>
      <Hero/>
      <About/>
      <Features/>
      <Story />
      <Contact />
   </>)

}
const App = () => {
  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/prologue' element={<Prologue/>}/>
        <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>
        <Route path='*' element={<ErrorPage/>}/>
      </Routes>
      <Footer/>
    </main>
  )
}

export default App
