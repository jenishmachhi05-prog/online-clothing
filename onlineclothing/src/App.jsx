import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Header from'./components/layouts/Header'
import Home from'./components/pages/Home'




function App() {
  const [count, setCount] = useState(0)

  
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about">element={<Home/>}</Route>
        <Route path="/blog">element={<Home/>}</Route>
        <Route path="/contact">element={<Home/>}</Route>

        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
