import { AiFillStar } from "react-icons/ai";
import { AiFillTool } from "react-icons/ai";
import { AiFillTrophy } from "react-icons/ai";
import { AiFillCalendar } from "react-icons/ai";



export default function Feature({titles, texts}) {
    return (
        <section className="flex flex-col items-center">
            <div className="w-full flex gap-x-5 mt-5">
                <div className="w-[25%] h-[300px] border-solid border border-neutral-300 rounded-md">
                    <div className="h-[45%] bg-neutral-200 border-b flex justify-center items-center">
                        <AiFillStar className="bg-white p-4 shadow-xl shadow-neutral-300 rounded-3xl w-20 h-20 text-sky-900"/>
                    </div>
                    <div className="p-5">
                        <h1 className="font-semibold">{titles[0]}</h1>
                        <p className="text-neutral-600">{texts[0]}</p>
                    </div>
                </div>
                 <div className="w-[25%] h-[300px] border-solid border border-neutral-300 rounded-md">
                    <div className="h-[45%] bg-neutral-200 border-b flex justify-center items-center">
                        <AiFillTool className="bg-white shadow-xl shadow-neutral-300 p-4 rounded-3xl w-20 h-20 text-sky-900"/>
                    </div>
                    <div className="p-5">
                        <h1 className="font-semibold">{titles[1]}</h1>
                        <p className="text-neutral-600">{texts[1]}</p>
                    </div>
                </div>
                 <div className="w-[25%] h-[300px] border-solid border border-neutral-300 rounded-md">
                    <div className="h-[45%] bg-neutral-200 border-b flex justify-center items-center">
                        <AiFillTrophy className="bg-white p-4 shadow-xl shadow-neutral-300 rounded-3xl w-20 h-20 text-sky-900"/>
                    </div>
                    <div className="p-5">
                        <h1 className="font-semibold">{titles[2]}</h1>
                        <p className="text-neutral-600">{texts[2]}</p>
                    </div>
                </div>
                 <div className="w-[25%] h-[300px] border-solid border border-neutral-300 rounded-md">
                    <div className="h-[45%] bg-neutral-200 border-b flex justify-center items-center">
                        <AiFillCalendar className="bg-white p-4 shadow-xl shadow-neutral-300 rounded-3xl w-20 h-20 text-sky-900"/>
                    </div>
                    <div className="p-5">
                        <h1 className="font-semibold">{titles[3]}</h1>
                        <p className="text-neutral-600">{texts[3]}</p>
                    </div>
                </div>
                
            </div>
        </section>
    )
}