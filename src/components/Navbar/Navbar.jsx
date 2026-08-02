import { NavLink } from "react-router-dom";
import './Navbar.css'

function Navbar() {

    return (

        <nav className="NavBar">
            <img className="logo" src="/Cinevault.png" alt="cinevault logo" />
            <div className="navlinks">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/favorites">Favorites</NavLink>
                <NavLink to="/search">Search</NavLink>
                <NavLink to="/upcoming">Upcoming</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;