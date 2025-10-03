import { Link } from "react-router-dom";
import CallBtn from "../CallBtn";
export default function NavBar() {
    return (
        <nav className="flex items-center">
            <a className="px-3 py-1" href="#">Home</a>
            <a className="px-3 py-1" href="#">About</a>
            <a className="px-3 py-1" href="#">Features</a>
            <Link to="/login" className="px-3 py-1 border-l">Log in</Link>
            <CallBtn text="Create Account" px="px-3" py="py-1"/>
        </nav>
    );
}