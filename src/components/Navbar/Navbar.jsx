import './Navbar.css';
import { assets } from '../../assets/assets';
import { useState } from 'react';

function Navbar() {

    const [menu, setMenu] = useState("home");

    return (
        <nav>
            <img src={assets.logo} alt="logo" className='logo' />
            <ul>
                <li onClick={()=>setMenu("home")} className={menu==='home'?'active':""}>Home</li>
                <li onClick={()=>setMenu("about")} className={menu==='about'?"active":""}>About</li>
                <li onClick={()=>setMenu("service")} className={menu==='service'?'active':""}>Service</li>
                <li onClick={()=>setMenu("contact")} className={menu==='contact'?'active':""}>Contact</li>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt="search-icon" className='search-icon'/>
                <div className='navbar-cart-icon'>
                    <img src={assets.basket_icon} alt="cart-icon" />
                    <div className="dot"></div>
                </div>
                <button>Sign In</button>
            </div>
        </nav>
    )
}
export default Navbar;