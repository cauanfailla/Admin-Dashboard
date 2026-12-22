import THeader from "./THeader"
import TData from "./TData"
export default function Table({tdatas, theders, onSort, sort}) {
    return (
        <section className="rounded-lg overflow-auto border-border">
            <table className="w-[100%] ">
                <thead className="  border-white/10 ">
                    <tr className="border-b text-neutral_text">
                        {theders.map((th)=>(
                            <THeader sort={sort} align={th.align} onClick={onSort} title={th.title} acessor={th.acessor}/>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-card">
                    {tdatas?.map((data, dataIndex)=>(
                        <tr key={dataIndex} className="border-t border-border">
                            {theders.map((th)=>(
                                <TData type={th.acessor} align={th.align} title={
                                    typeof th.cell == "function"
                                    ?th.cell(data)
                                    :data[th.acessor]
                                }/>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            {tdatas.length == 0 &&<div className="text-center p-2 text-sm text-neutral_text">No results found</div>}
        </section>
    )
}