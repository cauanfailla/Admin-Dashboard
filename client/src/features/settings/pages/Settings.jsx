import { useState } from "react";
import ManagementHeader from "../../../components/dashboard/management/ManagementHeader"
import { settingTabs } from "../config/settingsTabs";

export default function Settings() {
    const [tab, setTab] = useState(settingTabs[0].title)
    return (
        <section className="flex flex-col flex-1">
            <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Settings"}]} title="Settings"/>
            <section className="flex flex-col flex-1 max-h-[700px] bg-white  rounded-lg shadow-[0px_0px_3px_rgba(0,0,0,0)] shadow-neutral-400 ">
                <div className="flex flex-1 ">
                    <section className=" text-[0.8rem] p-5 w-[200px] border-r-[1px] border-neutral ">
                        {settingTabs.map((b)=>(
                            <div  onClick={()=>setTab(b.title)} className={`flex items-center gap-3 rounded-md py-1 px-2  ${tab == b.title?"bg-sky-100  font-medium text-sky-700 border-sky-600":"duration-100 text-neutral-600 hover:bg-neutral-50 hover:text-neutral-800"} cursor-pointer text-neutral-700 `}>
                                {<b.icon className="text-[1.2rem]"/>}
                                <p>{b.title}</p>
                            </div>
                        ))}
                    </section>
                    <section className="flex-1">
                        {settingTabs.map((t)=>(
                            tab == t.title && <t.section/>
                        ))}
                    </section>
                </div>  
            </section>
        </section>
    )
}