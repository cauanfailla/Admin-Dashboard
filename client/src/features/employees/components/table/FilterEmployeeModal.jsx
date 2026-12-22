import { IoIosClose } from "react-icons/io";
import { MdOutlineExpandMore } from "react-icons/md";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Checkbox } from '@headlessui/react'
import { useEffect, useState } from "react";
import { getPositions } from "../../../../services";
import { useUser } from "../../../../context";
import Modal from "../../../../components/Modal"

export default function FilterEmployeeModal({setIsOpen, setFilters, filter, selectedIds, setSelectedIds}) {
    const {accessToken} = useUser()
    const [positions, setPositions] = useState(null)
    console.log(positions)
    const STATUS_OPTIONS = ["Active", "Inactive", "Departed"]
    const countries = ["United States", "United Kingdom", "Mexico", "Canada"]
    
    useEffect(()=>{
        const fetchPositions = async ()=> {
            const data = await getPositions(accessToken)
            setPositions(data)
        }
        fetchPositions()
    }, [])
    const filter_selects = [
        {label: "Employee status", value: filter.status, onChange: (value) => setFilters(prev => ({...prev, status: value})), options: STATUS_OPTIONS},
        {label: "Employee roles", value: filter.role, onChange: (value) => setFilters(prev => ({...prev, role: value})), options: positions?.map((p)=> p.title)}
    ]
    function toggle(id) {
        setSelectedIds(prev =>
            prev.includes(id)
            ? prev.filter(x => x !== id)
            : [...prev, id]
        )
    }

    return (
        <Modal onClose={()=>setIsOpen(false)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-medium">Filter</h1>
                <IoIosClose onClick={()=>setIsOpen(false)} className="text-[2rem] cursor-pointer"/>
            </div>
            {filter_selects.map((f)=>(
                <div className="relative mt-3">
                    <p className="text-sm text-neutral_text mb-2">{f.label}</p>
                    {positions &&<Listbox value={f.value} onChange={(value)=>f.onChange(value)}>
                        <ListboxButton className=" relative w-full rounded-lg bg-contrast_card px-4 py-3 text-left text-sm text-text">
                            {f.value}
                            <MdOutlineExpandMore size={20} className="pointer-events-none absolute text-text right-3 top-1/2 -translate-y-1/2" />
                        </ListboxButton>
                        <ListboxOptions className="absolute z-10 overflow-auto h-44 mt-1 w-full rounded-lg bg-card border p-2 shadow-lg">
                            {["All", ...f.options]?.map((option) => (
                            <ListboxOption key={option} value={option}  className={({ active }) => `rounded-lg cursor-pointer px-4 py-2 text-sm ${active ? "bg-contrast_card text-text" : "text-text"}`}>
                                {option}
                            </ListboxOption>
                            ))}
                        </ListboxOptions>
                    </Listbox>}
                </div>
            ))}
           
            <div>
                <p className="text-sm text-neutral_text mt-4">Countries</p>
                {countries.map((c)=>(
                    <div className="flex justify-between w-full mt-4">
                        <label className="flex items-center justify-between w-full gap-2 cursor-pointer" >
                            <input type="checkbox" key={c} className="peer sr-only" checked={selectedIds.includes(c)} onChange={() => toggle(c)}/>
                            <span className="text-sm text-text">{c}</span>
                            <span
                                className=" w-5 h-5 rounded border border-border flex items-center justify-center bg-contrast_card peer-checked:bg-primary peer-checked:border-border [&>svg]:hidden peer-checked:[&>svg]:block transition">
                                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                    <path d="M5 13l4 4L19 7" />
                                </svg>
                            </span>
                        </label>
                    </div>
                ))}
            </div>
            <div className="w-full flex justify-end gap-3 text-sm mt-5">
                <button onClick={()=>{setFilters({status: "All", role: "All"}); setSelectedIds([])}} className="bg-contrast_card py-2 px-5 rounded-lg text-text font-medium">Reset</button>
                <button onClick={()=>setIsOpen(false)} className="bg-primary py-2 px-5 rounded-lg text-white font-medium">Apply</button>
            </div>
        </Modal>
    )
}