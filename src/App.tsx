import { Routes, Route } from 'react-router-dom'
import Navbar from './com/Navbar'
import Home from './pages/Home'
import Company from './pages/Company'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import './App.scss'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} /> 
        {/* github에 올릴때 home 눌렀을때 가도록 */}
        <Route path='/products' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/company' element={<Company />} />
      </Routes>
    </>
  )
}

export default App
