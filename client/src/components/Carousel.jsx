import { useState } from "react";

export default function Carousel({allfeatures, btnstitles}) {
    const [current, setCurrent] = useState(0)
    const prev = ()=>setCurrent((current - 1 + allfeatures.length) % allfeatures.length)
    const next = ()=>setCurrent((current + 1) % allfeatures.length)
    return (
        <section className="w-full flex flex-col items-center mt-10 ">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-neutral-800">Features</h1>
                <p className="text-[1.1rem] mt-3 text-neutral-600">Capture and organize tasks instantly</p>
            </div>
            <div className="mt-8">
                <button className="px-5 py-3 mx-2 bg-neutral-100 rounded-md" onClick={()=> setCurrent(1)}>Principal</button>
                <button className="px-5 py-3 mx-2 bg-neutral-100 rounded-md" onClick={()=> setCurrent(1)}>Work</button>
                <button className="px-5 py-3 mx-2 bg-neutral-100 rounded-md" onClick={()=> setCurrent(1)}>Accessibility</button>
                <button className="px-5 py-3 mx-2 bg-neutral-100 rounded-md" onClick={()=> setCurrent(1)}>Support</button>
            </div>
            {allfeatures[current]}
        </section>
    )
}