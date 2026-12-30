import { NavLink } from "react-router";
import logo from "../assets/LOGO_Corail.svg";

function Header() {
    return (
        <header className="header">
            <img src={logo} alt="Kasa" />
            <nav className="header__nav">
                <NavLink to="/">Accueil</NavLink>
                <NavLink to="/a-propos">A propos</NavLink>
            </nav>
        </header>
    )
}
export default Header