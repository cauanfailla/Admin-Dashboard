import { useEmployee } from "../../context/EmployeeContext.jsx"
import { formatDate } from "../../../../utils/formatters.js"
import { formatCurrency } from "../../../../utils/formatters.js"
import { useMemo, useState } from "react"
import { CiSearch } from "react-icons/ci";
import { CiFilter } from "react-icons/ci";
import Table from "../../../../components/table/Table.jsx"
import TableActions from "./EmployeeTableActions.jsx"
import FilterEmployeeModal from "./FilterEmployeeModal.jsx";

export default function EmployeeTable() {
    const {employees} = useEmployee()
    const [filters, setFilters] = useState({
        status: "All",
        role: "All",
        search: ""
    })
    const [sort, setSort] = useState({
        key: null,
        direction: "asc"
    })
    const [selectedIds, setSelectedIds] = useState([])

    const [isOpen, setIsOpen] = useState(false)

    function handleSort(columKey) {
        setSort(prev => ({
            key: columKey,
            direction: prev.key === columKey && prev.direction === "asc" ? "desc" : "asc"
        }))
    }

    const theders = [
        {title: "ID", acessor: "id",  align: "left"},
        {title: "Name", acessor: "name",  align: "left"},
        {title: "Role", acessor: "role",  align: "left"},
        {title: "Status", acessor: "status",  align: "left"},
        {title: "Hire Date", acessor: "hire_date",  align: "left"},
        {title: "Salary", acessor: "salary",  align: "left"},
        {title: "", acessor: "actions",  align: "right", cell: (row)=><TableActions  id={row.id} id_employee={row.id_employee} name={row.name} status={row.status}/>}
    ]
    const tableData = useMemo(()=>{
        if (!employees) return []
        return employees.map((e, i)=>({
            id: i+1, id_employee: e.id, name: e.first_name + " " + e.last_name, role: e.position, status: e.status, hire_date: e.hire_date, salary: e.salary, actions: ""
        }))
    }, [employees]) 

    const filteredData = useMemo(()=> {
        return tableData.filter(emp =>{
            if (filters.status !== "All" && emp.status !== filters.status) return false
            if (filters.role !== "All" && emp.role !== filters.role) return false
            if (filters.search && !emp.name.toLowerCase().includes(filters.search.toLowerCase())) return false
            return true
        })
    }, [tableData, filters])

    const sortedData = useMemo(()=>{
        if(!sort.key) return filteredData

        return [...filteredData].sort((a, b) => {
            if (a[sort.key] < b[sort.key]) return sort.direction === "asc" ? -1 : 1
            if (a[sort.key] > b[sort.key]) return sort.direction === "asc" ? 1 : -1
            return 0
        })
    }, [filteredData, sort])
    
    return (
        <>
            <section className="flex justify-between gap-2 mb-5">
                <div className="flex items-center w-full relative">
                    <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl"/>
                    <input type="text" className="bg-contrast_card text-sm  pl-3 py-2 px-2 w-full rounded-lg "
                    placeholder="Search employee"
                    onChange={e =>
                        setFilters(f => ({ ...f, search: e.target.value }))
                    }/>
                </div>
                <button onClick={()=>setIsOpen(true)} className="flex gap-1 items-center  bg-contrast_card text-sm rounded-lg px-3  hover:border-gray-400 select-none  text-neutral_text">
                    <CiFilter className="text-text"/>
                    Filter
                </button>
            </section>
            <Table tdatas={sortedData.map(emp => ({
            ...emp, 
            hire_date: formatDate(emp.hire_date),
            salary: formatCurrency(emp.salary)
            }))} 
            theders={theders} onSort={handleSort} sort={sort}/>
            {isOpen&&<FilterEmployeeModal setIsOpen={setIsOpen} filter={filters} setFilters={setFilters} setSelectedIds={setSelectedIds} selectedIds={selectedIds}/>}
        </>
    )  
} 