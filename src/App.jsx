import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from '../src/Components/Main_Landing_pages/Home'
// import { Route } from 'lucide-react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About_us from './Components/Main_Landing_pages/About_us'
import Stores from './Components/Main_Landing_pages/Stores'
import Contact_us from './Components/Main_Landing_pages/Contact_us'
import Booking from './Components/Main_Landing_pages/Booking'
import Store_cate from './Components/Main_Landing_pages/Store_cate'




function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about_us' element={<About_us/>}/>
        <Route path='/stores' element={<Stores/>}/>
        <Route path='/contact'element={<Contact_us/>}/>
        <Route path='/booking'element={<Booking/>}/>
        <Route path='/store_category'element={<Store_cate/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
