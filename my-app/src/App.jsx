import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from "./pages/Home/Home"
import NotHome from "./pages/NotHome/NotHome"
import {Routes, Route} from "react-router-dom"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/home" element={<Home />}/>
      <Route path="/nothome" element={<NotHome />}/>
    </Routes>
    </>
  )
}

export default App
