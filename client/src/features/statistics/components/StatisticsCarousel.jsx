import { useState } from "react"

const style = {
    summary: "p-5 flex flex-col flex-1 gap-3 justify-between bg-primary text-white  rounded-lg shadow-[0px_0px_5px_rgba(0,0,0,0)] w-[100%]  shadow-shadow transition-opacity duration-700"
}

export default function Carousel({title, subtitle, contents, variant}) {
    const [current, setCurrent] = useState(0)
    return (
        <section className="flex-1 flex flex-col w-full  h-full relative   ">
            <div className="flex-1 flex flex-col w-full h-full relative ">
                {contents.map((content, i) => (
                    <div className={`absolute inset-0 ${style[variant]} ${current === i ? "opacity-100" : "opacity-0"}`}>
                        <div>
                            <h1 className="text-lg font-medium">{title}</h1>
                            <p className="text-sm font-light">{subtitle}</p>
                        </div>
                        
                        {content}
                        <div className="absolute left-[95%] top-7 translate-x-[-100%] flex gap-2">
                            {contents.map((_, i) => (
                                <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`w-[9px] h-[9px] rounded-full ${
                                    current === i ? "bg-white" : "bg-gray-400"
                                }`}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}