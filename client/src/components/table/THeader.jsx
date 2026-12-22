import { FaLongArrowAltDown } from "react-icons/fa";
import { FaLongArrowAltUp } from "react-icons/fa";

const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
}

export default function THeader({ title, onClick, acessor, sort, align }) {
    return (
        <th onClick={() => onClick?.(acessor)} className={`px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap ${alignClass[align]}`}>
            {title}
        </th>
    )
}