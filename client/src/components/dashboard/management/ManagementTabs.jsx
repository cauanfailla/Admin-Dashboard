import { useState } from "react"
import Card from "../Card"

export default function ManagementTabs({tabs, variant}) {
    const [tab, setTab] = useState(tabs[0].key)
    const style = {
        y: {
            container: "flex flex-col flex-1 rounded-lg  ",
            btnsContainer: "overflow-auto flex text-sm border-b-[1px] border-border",
            btn: {
                base: "px-6 py-[10px] cursor-pointer",
                active: "bg-light_primary border-b-[3px] font-medium text-palette-main-800 border-palette-main-800",
                neutral: "duration-100 text-neutral_text hover:bg-contrast_card "
            },
            tabContainer: "flex flex-col flex-1 w-[100%] px-6 pt-4 rounded-lg  text-[0.8rem] relative",
        },
        x: {
            container: "flex flex-1 rounded-lg ",
            btnsContainer: "text-sm p-5 w-[200px] h-full border-r-[1px] border-border",
            btn: {
                base: "flex items-center gap-3 rounded-md py-1 px-2 cursor-pointer text-neutral-700 w-[100%]",
                active: "bg-light_primary  font-medium text-palette-main-800 border-palette-main-800",
                neutral: "duration-100 text-neutral_text  hover:bg-contrast_card"
            },
            tabContainer: "flex-1 relative",
        }
    }
    return (
        <div className="flex flex-1 max-h-[700px] rounded-lg  bg-card">
            <div className={`${style[variant].container}`}>
                <div className={`${style[variant].btnsContainer}`}>
                    {tabs.map((t)=>(
                        <button key={t.key} onClick={()=>setTab(t.key)} className={`${style[variant].btn.base} ${tab == t.key?style[variant].btn.active:style[variant].btn.neutral}`}>
                            {t.icon&&<t.icon className="text-[1.2rem]"/>}
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className={`${style[variant].tabContainer}`}>
                    {tabs.map((t)=>(
                        tab == t.key && <t.section/>
                    ))}     
                </div>
            </div>    
        </div>
    )
}