
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Cart from './pages/Cart'

function App() {

  return (
    <div className='text-rose-400'>
      <BrowserRouter>
        <Link to = "/cardProduct">CardProduct</Link>

       
       
       
       
       
       
       
       
       
       
       
       
       
        <Routes>
          <Route path = "/cardProduct" element = {<Cart />} />
        </Routes>
      </BrowserRouter>
    
    </div>
  )
}

export default App
//https://www.youtube.com/watch?v=I-L5FCjLeK0