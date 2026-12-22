import LinkItem from "../../../components/LinkItem";
import { useUser } from "../../../context";
export default function NavBar() {
    const {user} = useUser()
    const isLogged = localStorage.getItem("token")
    return (
        <nav className="flex items-center">
            <a className="px-3 py-1" href="#">Home</a>
            <a className="px-3 py-1" href="#">About</a>
            <a className="px-3 py-1" href="#">Features</a>
            <LinkItem to="/login" title="Log in" variant={user? "hidden" : "primary"} size="px-3 py-1"/>
            {user? <LinkItem to="/dashboard" title="Dashboard" variant="mark" size="px-3 py-1"/> : <LinkItem to="/register" title="Create Account" variant="mark" size="px-3 py-1"/>}
        </nav>
    );
}