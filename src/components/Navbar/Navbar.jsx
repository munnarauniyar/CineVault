import { NavLink } from "react-router-dom";
import './Navbar.css'

function Navbar() {

    return (

        <nav>
            <img className="logo" src="/CineVaultlogo(1).png" alt="cinevault logo" />
            <NavLink to="/">Home</NavLink>
            <NavLink to="/favorites">Favorites</NavLink>
            <NavLink to="/search">Search</NavLink>
            <NavLink to="/upcoming">Upcoming</NavLink>

        </nav>
    )
}

export default Navbar;