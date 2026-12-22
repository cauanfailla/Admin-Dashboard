import { Link, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
export default function ManagementHeader({title, backTo, breadcrumbs}) {
    const navigate = useNavigate()
    return (
        <section className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-2">
                {backTo&&(
                    <IoMdArrowBack className="text-[1.1rem] cursor-pointer" onClick={()=>navigate(backTo)}/>
                )}
                <h1 className="font-semibold text-lg">{title}</h1>
            </div>
            <div className="text-sm">
                {breadcrumbs.length > 0 && (
                    <nav className="flex ">
                        {breadcrumbs.map((b, i) =>(
                            <div className="flex">
                                <Link to={b.href} className={`${i < breadcrumbs.length - 1 && "text-neutral-500"}`}>{b.label} </Link>
                                {i < breadcrumbs.length - 1 && <span className="px-[5px] text-neutral-500">/</span>}
                            </div> 
                        ))}
                    </nav>
                )}
            </div>
        </section>
    )
}