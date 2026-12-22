import { useState } from "react";
import ManagementHeader from "../../components/dashboard/management/ManagementHeader"
import AssistanceFaqs from "../../features/assistance/components/AssistanceFaqs"
import SendHelpModal from "../../features/assistance/components/SendHelpModal"
import Button from "../../components/Button";
import Card from "../../components/dashboard/Card";

export default function HelpPage() {
    const [isContactOpen, setIsContactOpen] = useState(false)
    return (
       <>
            <section className="flex flex-col flex-1">
                <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Support"}]} title="Support"/>
                <Card className="max-h-[700px] p-5">
                    <AssistanceFaqs/>
                    <div className="flex items-center gap-5 text-[0.9rem] ">
                        <p>Still need help?</p>
                        <Button onClick={()=>setIsContactOpen(true)} variant="primary" className="text-base" size="md" >Contact Us</Button>
                    </div>
                </Card>
                {isContactOpen&& <SendHelpModal setIsContactOpen={setIsContactOpen}/>}
            </section>
       </>
    )
}