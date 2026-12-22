export default function TData({ type, title, align }) {
    const statusStyle = {
        Active: "bg-status_success text-green-700",
        Departed: "bg-status_danger text-red-700",
        Inactive: "bg-status_warning text-yellow-700"
    }
    const alignClass = {
        left: "text-left",
        center: "text-center",
        right: "text-right"
    }

    const isStatus = statusStyle[title]

    return (
        <td className={`${type == "id"&&" font-bold"} px-6 py-4 text-neutral_text text-sm ${alignClass[align]}`}>
            {isStatus ? (
                <span className={`inline-flex items-center justify-center px-2 py-1 rounded text-xs font-medium ${statusStyle[title]}`}>
                {title}
                </span>
            ) : (
                title
            )}
        </td>
    )
}