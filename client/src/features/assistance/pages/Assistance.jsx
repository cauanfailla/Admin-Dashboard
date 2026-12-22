import { useState } from "react";
import ManagementHeader from "../../../components/dashboard/management/ManagementHeader"
import AssistanceFaqs from "../components/AssistanceFaqs";
import SendHelpModal from "../components/SendHelpModal";

export default function Assistance() {
    const [isContactOpen, setIsContactOpen] = useState(false)
    return (
        <section className="flex flex-col flex-1">
           <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Support"}]} title="Support"/>
            <section className="flex flex-col flex-1 max-h-[700px] bg-white p-5 rounded-lg shadow-[0px_0px_3px_rgba(0,0,0,0)] shadow-neutral-400 ">
                <AssistanceFaqs/>
                <div className="flex items-center gap-5 text-[0.9rem] ">
                    <p>Still need help?</p>
                    <button onClick={()=>setIsContactOpen(true)} className="text-[0.9rem] font-medium bg-sky-600 text-white rounded-md py-1 px-5">Contact Us</button>
                </div>
            </section>
            {isContactOpen&& <SendHelpModal setIsContactOpen={setIsContactOpen}/>}
        </section>
    )
}