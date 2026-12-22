import { Link } from "react-router-dom"
export default function ListHeader() {
    return (
        <>
            <h1 className="text-lg font-semibold">List</h1>
            <Link className="bg-primary  rounded-md cursor-pointer text-white hover:bg-contrast_primary select-none px-4 py-2 text-sm" to="manage/create">Add a new Employee</Link>
        </>
    )
}