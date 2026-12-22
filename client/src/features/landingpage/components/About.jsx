export default function About() {
    return (
        <section className="mt-[100px] px-[158px]">
            <div className="my-5">
                <div className="flex gap-x-48">
                    <div>
                        <h1>Speed up</h1>
                        <h1 className="text-4xl mt-5 font-bold text-neutral-800">Log entries instantly</h1>
                        <p className="mt-10 text-[1.2rem] text-neutral-600">Lorem ipsum dolor sit amet consectetur it. Non repellendus iure asperiores facere veniam id odit incidunt iure Non repellendus, quisquam faci dolor sit amet</p>
                    </div>
                    <img className="w-[43%] h-[450px] rounded-2xl" src="/images/imgTech3.jpg" alt="tech"/>
                </div>
                <div className="flex gap-x-44 mt-20">
                    <div>
                        <h1>Advanced usage</h1>
                        <h1 className="text-4xl mt-5 text-neutral-800 font-bold">No delays. Just data</h1>
                        <p className="mt-10 text-[1.2rem] text-neutral-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Non repellendus, quisquam facilis veniam id odit iure asperiores facere incidunt. dolor sit amet consectetur adipisicing </p>
                    </div>
                    <img className="w-[43%] h-[450px] rounded-2xl" src="/images/imgTech5.jpg" alt="tech"/>
                </div>
                
            </div>
        </section>
    )
}