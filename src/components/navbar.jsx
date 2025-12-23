import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Cart from '../pages/Cart';
const Navbar = () => {
    return (
        <BrowserRouter>
            <div className='fixed top-0 bg-[rgba(0,0,0,0.20)] w-full left-0 items-center justify-around flex h-10'>
                <Link to = "/">Card</Link>
                <Link to = "/cardProduct">CardProduct</Link>    
            </div>
        
            <Routes>
            <Route path = "/cardProduct" element = {<Cart />} />
            </Routes>
      </BrowserRouter>
    )
}

export default Navbar;