import HeaderIcon from "./HeaderIcons";
import HeaderUser from "./HeaderUser";
import HeaderSearch from "./HeaderSearch";

export default function Header() {
    return (
        <>
            <section className="flex items-center">
                <HeaderSearch/>
            </section>
            <section className="flex sm:relative items-center gap-2">
                <HeaderIcon/>
                <HeaderUser/>
            </section>
        </>
    )
}