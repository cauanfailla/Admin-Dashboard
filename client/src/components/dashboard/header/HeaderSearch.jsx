import { CiSearch } from "react-icons/ci";
import Input from "../../Input";

export default function HeaderSearch() {
    return (
        <div className="flex items-center relative">
            <CiSearch className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 text-xl"/>
            <Input type="search" placeholder="Search" variant="search"/>
        </div>
    )
}